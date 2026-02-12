from google.oauth2 import id_token
from google.auth.transport import requests
from app.core.config import Settings
import logging

logger = logging.getLogger(__name__)

def verify_google_token(token: str) -> dict:
    try:
        id_info = id_token.verify_oauth2_token(
            token,
            requests.Request(),
            Settings.GOOGLE_CLIENT_ID
        )

        if id_info['aud'] != Settings.GOOGLE_CLIENT_ID:
            raise ValueError('Could not verify audience.')

        return {
            "email": id_info.get('email'),
            'full_name': id_info.get('name'),
            'picture_url': id_info.get('picture'),
            'provider': 'google'
        }

    except ValueError as e:
        logger.error(f"Token Verification Error: {e}")
        return None

