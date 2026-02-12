from pydantic import BaseModel
from typing import Optional

class GoogleLoginRequest(BaseModel):
    credential: str

class Token(BaseModel):
    access_token: str
    token_type: str
    #Showcasing the user
    user_id: str
    email: str
    full_name: Optional[str] = None
    picture_url: Optional[str] = None
    is_new_user: bool