from fastapi import FastAPI
from fastapi.params import Depends
from sqlalchemy.orm import Session
from app.db.session import get_db, engine
from sqlalchemy import text
from app.models import base
from app.api.routes import auth
base.Base.metadata.create_all(bind=engine)
app = FastAPI(
    title="Velox OMS API",
    version="1.0.0",
    description="High-Frequency Order Management System for Quantitative Finance",
)

@app.get("/")
def read_root():
    return {
        "system": "Velox OMS",
        "version": "1.0.0",
        "status": "active",
        "worker-node": "Node-1"
    }

@app.get("/health")
def get_health(db: Session = Depends(get_db)):
    try:
        db.execute(text("SELECT 1"))
        return {"database": "Connected",
                "status": "operational",
            }
    except Exception as e:
        return {"database": "Disconnected",
                "error": str(e),
            }

app.include_router(auth.router, prefix="/auth", tags=["Authentication"])