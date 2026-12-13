import os
import httpx
import json
from dotenv import load_dotenv

load_dotenv()

API_KEY = os.getenv("IIKO_API_KEY")
APP_ID = os.getenv("IIKO_APP_ID")
CLIENT_SECRET = os.getenv("IIKO_CLIENT_SECRET")
ORG_ID = os.getenv("IIKO_ORG_ID")

AUTH_URL = "https://api-ru.iiko.services/api/v2/access_token"
MENU_LIST_URL = "https://api-ru.iiko.services/api/2/menu"


def main():
    with httpx.Client() as client:
        # Токен
        auth = client.post(AUTH_URL, json={
            "apiKey": API_KEY, "appId": APP_ID, "clientSecret": CLIENT_SECRET
        })
        token = auth.json()["token"]
        headers = {"Authorization": f"Bearer {token}"}

        # Список меню для вашей организации
        res = client.post(MENU_LIST_URL, headers=headers, json={"organizationIds": [ORG_ID]})
        data = res.json()

        # Выводим полный ответ, чтобы увидеть все поля
        print(json.dumps(data, indent=2, ensure_ascii=False))


if __name__ == "__main__":
    main()