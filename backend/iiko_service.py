import os
import httpx
from dotenv import load_dotenv
from settings import ALLOWED_CATEGORIES, RENAME_MAP

load_dotenv()

API_KEY = os.getenv("IIKO_API_KEY")
APP_ID = os.getenv("IIKO_APP_ID")
CLIENT_SECRET = os.getenv("IIKO_CLIENT_SECRET")
ORG_ID = os.getenv("IIKO_ORG_ID")
MENU_ID = os.getenv("IIKO_MENU_ID")

AUTH_URL = "https://api-ru.iiko.services/api/v2/access_token"


async def get_iiko_token():
    async with httpx.AsyncClient() as client:
        response = await client.post(AUTH_URL, json={
            "apiKey": API_KEY,
            "appId": APP_ID,
            "clientSecret": CLIENT_SECRET
        })
        response.raise_for_status()
        return response.json()["token"]


async def fetch_iiko_menu():
    token = await get_iiko_token()
    URL = "https://api-ru.iiko.services/api/2/menu/by_id"

    async with httpx.AsyncClient() as client:
        response = await client.post(
            URL,
            headers={"Authorization": f"Bearer {token}"},
            json={
                "externalMenuId": MENU_ID,
                "organizationIds": [ORG_ID]
            }
        )
        response.raise_for_status()
        data = response.json()
        return parse_iiko_menu(data)


def parse_iiko_menu(data):
    categories = []
    products = []

    def extract_items(group, parent_category_id, category_name):
        for item in group.get("items", []):
            price = 0
            image = ""
            weight = 0

            # Поиск цены, картинки и веса
            if item.get("itemSizes") and len(item["itemSizes"]) > 0:
                for size in item["itemSizes"]:
                    if not image:
                        image = size.get("buttonImageUrl") or item.get("buttonImageUrl") or ""

                    if price == 0 and size.get("prices") and len(size["prices"]) > 0:
                        p = size["prices"][0].get("price")
                        if p is not None and p > 0:
                            price = p

                    if not weight and size.get("portionWeightGrams"):
                        weight = size.get("portionWeightGrams")

            if price == 0:
                if item.get("prices") and len(item["prices"]) > 0:
                    p = item["prices"][0].get("price")
                    if p is not None:
                        price = p
                elif item.get("price") is not None:
                    price = item.get("price")

            if not weight and item.get("portionWeightGrams"):
                weight = item.get("portionWeightGrams")

            # Название
            name = item.get("webName") or item.get("name", "")
            name = str(name).strip()
            if name.startswith("-"):
                name = name[1:].strip()

            # --- ДОБАВЛЯЕМ ГРАММОВКУ ТОЛЬКО ДЛЯ БЛЮД И ДЕСЕРТОВ ---
            # Проверяем, содержит ли название категории слова "Блюда" или "Десерт"
            is_food_or_dessert = "Блюд" in category_name or "Десерт" in category_name

            if is_food_or_dessert and weight and weight > 0:
                name = f"{name} {int(weight)} г."

            # КБЖУ
            nutrition = {"calories": 0, "proteins": 0, "fats": 0, "carbs": 0}
            nutr_data = None
            if item.get("itemSizes") and len(item["itemSizes"]) > 0:
                nutr_data = item["itemSizes"][0].get("nutritionPerHundredGrams")
            if not nutr_data:
                nutr_data = item.get("nutritionPerHundredGrams")
            if nutr_data:
                nutrition = {
                    "calories": nutr_data.get("energy") or 0,
                    "proteins": nutr_data.get("proteins") or 0,
                    "fats": nutr_data.get("fats") or 0,
                    "carbs": nutr_data.get("carbs") or 0
                }

            if name:
                products.append({
                    "id": item.get("itemId") or item.get("id"),
                    "categoryId": parent_category_id,
                    "name": name,
                    "price": price,
                    "description": item.get("description") or "",
                    "image": image or "",
                    "nutrition": nutrition,
                })

        # Рекурсия
        for sub_group in group.get("itemGroups", []):
            extract_items(sub_group, parent_category_id, category_name)

    if "itemCategories" in data:
        print("Парсим внешнее меню (формат v2)")

        for group in data.get("itemCategories", []):
            group_name = group.get("name", "").strip()

            if group_name.upper() in [c.upper() for c in ALLOWED_CATEGORIES]:
                display_name = RENAME_MAP.get(group_name, group_name)
                categories.append({
                    "id": group.get("id"),
                    "name": display_name
                })

                # Передаем название категории в функцию, чтобы знать, добавлять вес или нет
                extract_items(group, group.get("id"), group_name)
    else:
        print("Неизвестный формат ответа! Ключи:", data.keys())

    print(f"--- ИТОГО КАТЕГОРИЙ: {len(categories)} ---")
    print(f"--- ИТОГО ТОВАРОВ: {len(products)} ---")
    return {"categories": categories, "products": products}