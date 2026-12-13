import os
import httpx
from dotenv import load_dotenv

load_dotenv()

API_KEY = os.getenv("IIKO_API_KEY")
APP_ID = os.getenv("IIKO_APP_ID")
CLIENT_SECRET = os.getenv("IIKO_CLIENT_SECRET")

AUTH_URL = "https://api-ru.iiko.services/api/v2/access_token"
MENU_LIST_URL = "https://api-ru.iiko.services/api/2/menu"


def main():
    with httpx.Client() as client:
        # 1. Получаем токен
        auth = client.post(AUTH_URL, json={
            "apiKey": API_KEY,
            "appId": APP_ID,
            "clientSecret": CLIENT_SECRET
        })
        token = auth.json()["token"]
        headers = {"Authorization": f"Bearer {token}"}

        # 2. Получаем список организаций
        orgs = client.post("https://api-ru.iiko.services/api/1/organizations", headers=headers, json={}).json()[
            "organizations"]

        # Берем первую организацию (Абсалямова)
        org_id = orgs[0]["id"]
        print(f"Проверяем организацию: {orgs[0]['name']} (ID: {org_id})")

        # 3. Получаем список ВНЕШНИХ меню для этой организации
        menu_res = client.post(MENU_LIST_URL, headers=headers, json={"organizationId": org_id})
        menus = menu_res.json().get("externalMenus", [])

        print("\n=== СПИСОК ВНЕШНИХ МЕНЮ ===")
        for m in menus:
            print(f"Название: {m.get('name')} | ID: {m.get('id')}")

        print("\nСкопируйте нужный ID и вставьте его в .env (IIKO_MENU_ID)")


if __name__ == "__main__":
    main()