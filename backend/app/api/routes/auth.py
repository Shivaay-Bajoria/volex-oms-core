from fastapi import Depends, HTTPException, status, APIRouter
from sqlalchemy.orm import Session
from app.models.user import User
from app.db.session import get_db
from app.schemas.auth import GoogleLoginRequest, Token
from app.services.auth_service import verify_google_token
from datetime import datetime, timedelta
from app.core.security import create_access_token
from app.core.config import Settings
import uuid

router = APIRouter()

@router.post("/google", response_model=Token)
def login_with_google(request: GoogleLoginRequest, db: Session = Depends(get_db)):
    #Checking if token is valid
    google_user = verify_google_token(request.credential)

    if not google_user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid or Expired Google Token",
        )

    user = db.query(User).filter(User.email == google_user["email"]).first()
    is_new_user = False

    if not user:
        is_new_user = True
        user = User(
            email=google_user["email"],
            full_name=google_user["full_name"],
            picture_url=google_user["picture_url"],
            provider=google_user["provider"],
        )
        db.add(user)
        db.commit()
        db.refresh(user)

    access_token_expires = timedelta(minutes=Settings.ACCESS_TOKEN_EXPIRE_MINUTES)
    access_token = create_access_token(
        data={"sub": str(user.id)},
        expires_delta=access_token_expires
    )

    return {
        "access_token": access_token,
        "token_type": "bearer",
        "user_id": str(user.id),
        "email": user.email,
        "full_name": user.full_name,
        "picture_url": user.picture_url,
        "provider": user.provider,
        "is_new_user": is_new_user
    }




