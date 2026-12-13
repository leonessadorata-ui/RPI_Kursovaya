import { useEffect, useState } from "react";
import { useSearchParams, Link } from "react-router-dom"; // Добавили Link

export default function MenuPage() {
  const [searchParams] = useSearchParams();
  const categoryFromUrl = searchParams.get("category");

  const [menuData, setMenuData] = useState({ categories: [], products: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeCategory, setActiveCategory] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Отслеживаем прокрутку
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) setShowScrollTop(true);
      else setShowScrollTop(false);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/menu")
      .then((res) => res.json())
      .then((data) => {
        if (data.error) {
          setError(data.error);
        } else {
          setMenuData({
            categories: data.categories || [],
            products: data.products || []
          });

          if (data.categories && data.categories.length > 0) {
            let targetCategory = data.categories[0];

            if (categoryFromUrl) {
              const foundCat = data.categories.find(c =>
                c.name.toLowerCase().includes(categoryFromUrl.toLowerCase()) ||
                categoryFromUrl.toLowerCase().includes(c.name.toLowerCase())
              );
              if (foundCat) {
                targetCategory = foundCat;
              }
            }

            setActiveCategory(targetCategory.id);
          }
        }
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [categoryFromUrl]);

  // Логика поиска по всему меню
  const searchResults = (menuData.products || []).filter((product) => {
    if (!searchQuery) return false;
    const productName = product.name ? String(product.name).toLowerCase() : "";
    return productName.includes(searchQuery.toLowerCase());
  });

  useEffect(() => {
    if (searchQuery && searchResults.length > 0) {
      const firstResultCategoryId = searchResults[0].categoryId;
      if (firstResultCategoryId !== activeCategory) {
        setActiveCategory(firstResultCategoryId);
      }
    }
  }, [searchQuery, searchResults, activeCategory]);

  const productsToDisplay = searchQuery
    ? searchResults
    : (menuData.products || []).filter((product) => product.categoryId === activeCategory);

  // --- СКЕЛЕТОН ЗАГРУЗКИ ---
  if (loading) {
    return (
      <div className="w-full bg-brand-cream min-h-screen py-8 md:py-16 px-4 md:px-12">
        <div className="h-16 w-64 bg-brand-brown/10 animate-pulse mb-12"></div>
        <div className="flex gap-4 mb-12">
          {[1, 2, 3, 4].map((n) => (
            <div key={n} className="h-12 w-28 bg-brand-brown/10 animate-pulse"></div>
          ))}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
            <div key={n} className="flex flex-col gap-3">
              <div className="w-full aspect-square bg-brand-brown/10 animate-pulse"></div>
              <div className="h-6 w-3/4 bg-brand-brown/10 animate-pulse"></div>
              <div className="h-4 w-1/2 bg-brand-brown/10 animate-pulse"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // --- ОШИБКА ---
  if (error) {
    return (
      <div className="w-full bg-brand-cream min-h-[60vh] flex flex-col items-center justify-center px-6">
        <h1 className="text-4xl font-black text-brand-brown mb-4">Что-то пошло не так</h1>
        <p className="text-brand-brown/70 mb-8 text-center max-w-md">
          {error || "Не удалось загрузить меню. Пожалуйста, проверьте соединение."}
        </p>
        <button
          onClick={() => window.location.reload()}
          className="bg-brand-brown text-brand-cream px-8 py-3 font-bold uppercase tracking-wider hover:bg-brand-burgundy transition-colors"
        >
          Повторить запрос
        </button>
      </div>
    );
  }

  if (!menuData.categories || menuData.categories.length === 0) {
    return (
      <div className="text-center py-20">
        <h1 className="text-3xl font-bold text-brand-brown mb-4">Меню временно недоступно</h1>
        <p className="text-brand-brown/70">Пожалуйста, зайдите позже.</p>
      </div>
    );
  }

  return (
    <div className="w-full bg-brand-cream min-h-screen py-8 md:py-16 px-4 md:px-12 overflow-x-hidden relative">

      <div className="mb-8 md:mb-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <h1 className="text-[50px] md:text-[100px] font-black leading-none text-brand-brown">МЕНЮ</h1>
        <input
          type="text"
          placeholder="Поиск по меню..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full md:w-80 px-4 md:px-6 py-3 bg-transparent border-2 border-brand-brown text-brand-brown outline-none focus:bg-white/50 transition-colors placeholder:text-brand-brown/50 text-base"
        />
      </div>

      {!searchQuery && (
        <div className="grid grid-cols-2 md:flex md:flex-wrap gap-3 md:gap-4 mb-8 md:mb-12">
          {menuData.categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-3 md:px-6 py-3 text-sm md:text-lg font-bold uppercase border-2 border-brand-brown transition-colors
                ${activeCategory === cat.id ? "bg-brand-brown text-brand-cream" : "text-brand-brown hover:bg-brand-brown/10"}`}
            >
              {cat.name || "Без названия"}
            </button>
          ))}
        </div>
      )}

      {searchQuery && (
        <div className="mb-6 text-lg md:text-xl text-brand-brown font-bold">
          Результаты поиска: {productsToDisplay.length > 0 ? `найдено ${productsToDisplay.length}` : "ничего не найдено"}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
        {productsToDisplay.length > 0 ? (
          productsToDisplay.map((product, idx) => (
            // Обернули карточку в Link, ведущий на страницу товара
            <Link
              to={`/menu/${product.id}`}
              key={`${product.id}-${idx}`}
              className="bg-white/40 p-3 md:p-4 border border-brand-brown/10 flex flex-col group hover:shadow-md transition-shadow"
            >
              <div className="w-full aspect-square bg-brand-beige mb-3 md:mb-4 overflow-hidden">
                {product.image ? (
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-brand-brown/30">Нет фото</div>
                )}
              </div>

              <h3 className="text-lg md:text-xl font-bold text-brand-brown mb-2 min-h-[2.5rem] md:min-h-[3rem] leading-tight">
                {product.name}
              </h3>
              <p className="text-brand-brown/70 text-xs md:text-sm mb-3 md:mb-4 flex-grow line-clamp-3">
                {product.description}
              </p>

              <div className="mt-auto pt-3 md:pt-4 border-t border-brand-brown/20 flex flex-col gap-2">
                <span className="text-xl md:text-2xl font-black text-brand-brown">
                  {product.price ? String(product.price).replace('.0', '') : "0"} ₽
                </span>

                {product.nutrition && (product.nutrition.calories > 0 || product.nutrition.proteins > 0) && (
                  <div className="text-[10px] md:text-[11px] text-brand-brown/60 uppercase tracking-wider font-semibold flex flex-wrap gap-x-2">
                    <span>{Math.round(product.nutrition.calories)} ккал</span>
                    <span>•</span>
                    <span>Б: {product.nutrition.proteins}</span>
                    <span>•</span>
                    <span>Ж: {product.nutrition.fats}</span>
                    <span>•</span>
                    <span>У: {product.nutrition.carbs}</span>
                  </div>
                )}
              </div>
            </Link>
          ))
        ) : (
          <div className="col-span-full text-center py-12 text-lg md:text-xl text-brand-brown/50">
            {searchQuery ? "По вашему запросу ничего не найдено." : "В этой категории нет товаров."}
          </div>
        )}
      </div>

      {/* Кнопка наверх */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 md:bottom-12 md:right-12 z-50 bg-brand-brown text-brand-cream p-4 rounded-full shadow-xl hover:bg-brand-burgundy hover:-translate-y-1 transition-all duration-300"
          title="Наверх"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 10l7-7m0 0l7 7m-7-7v18"></path>
          </svg>
        </button>
      )}

    </div>
  );
}