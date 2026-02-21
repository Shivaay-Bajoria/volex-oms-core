import requests
from app.core.config import settings
import logging

logger = logging.getLogger(__name__)

def verify_google_token(token: str) -> dict:
    try:
        response = requests.get(
            "https://www.googleapis.com/oauth2/v3/userinfo",
            headers={"Authorization": f"Bearer {token}"},
        )

        if response.status_code != 200:
            raise ValueError('Could not verify audience.')

        user_data = response.json()
        return {
            "email": user_data.get('email'),
            'full_name': user_data.get('name'),
            'picture_url': user_data.get('picture'),
            'provider': 'google'
        }

    except ValueError as e:
        logger.error(f"Token Verification Error: {e}")
        return None

