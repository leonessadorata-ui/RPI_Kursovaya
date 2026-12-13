from fastapi import FastAPI, Response, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from iiko_service import fetch_iiko_menu
from cachetools import TTLCache
import httpx
from PIL import Image
from io import BytesIO

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173", "http://localhost:4173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Кэш на 1 ключ (меню), живет 300 секунд (5 минут)
menu_cache = TTLCache(maxsize=1, ttl=300)


@app.get("/api/menu")
async def get_menu():
    try:
        # Если меню есть в кэше, отдаем его мгновенно
        if "menu" in menu_cache:
            print("Отдаем меню из кэша (мгновенно)")
            return menu_cache["menu"]

        # Если в кэше нет, идем в iiko
        print("Кэш пуст. Запрашиваем iiko...")
        menu_data = await fetch_iiko_menu()

        # Сохраняем результат в кэш, чтобы следующий раз отдать быстро
        menu_cache["menu"] = menu_data

        return menu_data
    except Exception as e:
        return {"error": str(e)}


# ================= НОВЫЙ ЭНДПОИНТ ДЛЯ КАРТИНОК =================
@app.get("/api/image-proxy/")
async def image_proxy(url: str = Query(...), width: int = Query(400)):
    """
    Прокси для картинок. Скачивает оригинал из iiko, сжимает и отдает в WebP.
    """
    try:
        # 1. Скачиваем оригинальную картинку
        async with httpx.AsyncClient() as client:
            response = await client.get(url, timeout=10.0)
            response.raise_for_status()

        # 2. Открываем через Pillow
        img = Image.open(BytesIO(response.content))

        # 3. Меняем размер (сохраняем пропорции)
        if img.width > width:
            ratio = width / img.width
            new_height = int(img.height * ratio)
            img = img.resize((width, new_height), Image.Resampling.LANCZOS)

        # 4. Конвертируем и сжимаем в WebP
        if img.mode in ("RGBA", "P"):
            img = img.convert("RGB")

        output_buffer = BytesIO()
        img.save(output_buffer, format="WEBP", quality=75, optimize=True)
        output_buffer.seek(0)

        # 5. Отдаем клиенту с кэшированием на 24 часа
        return Response(
            content=output_buffer.getvalue(),
            media_type="image/webp",
            headers={"Cache-Control": "public, max-age=86400"}
        )

    except Exception as e:
        # Если картинка не скачалась, отдаем заглушку, чтобы фронт не ломался
        raise HTTPException(status_code=500, detail=str(e))