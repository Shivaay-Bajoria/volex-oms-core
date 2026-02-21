import os
from dotenv import load_dotenv

load_dotenv()

class settings:
    #Project Info
    PROJECT_NAME: str = 'Velox OMS'
    DATABASE_URL: str = os.getenv('DATABASE_URL')
    SECRET_KEY: str = os.getenv('SECRET_KEY')
    GOOGLE_CLIENT_ID: str = os.getenv('GOOGLE_CLIENT_ID')
    ACCESS_TOKEN_EXPIRE_MINUTES: int = os.getenv('ACCESS_TOKEN_EXPIRE_MINUTES')
    ALGORITHM: str = os.getenv('ALGORITHM')