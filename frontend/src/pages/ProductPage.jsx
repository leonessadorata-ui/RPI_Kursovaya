import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

export default function ProductPage() {
  const { productId } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/menu")
      .then((res) => res.json())
      .then((data) => {
        const found = data.products?.find(p => String(p.id) === String(productId));
        setProduct(found);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [productId]);

  if (loading) return <div className="text-center py-20 text-xl font-bold text-brand-brown">Загрузка...</div>;
  if (!product) return (
    <div className="text-center py-20">
      <h1 className="text-3xl font-bold text-brand-brown mb-4">Товар не найден</h1>
      <Link to="/menu" className="text-brand-burgundy underline">← Вернуться в меню</Link>
    </div>
  );

  return (
    <div className="w-full bg-brand-cream min-h-screen py-16 px-6 md:px-12">
      <Link to="/menu" className="inline-block mb-8 text-brand-brown hover:text-brand-burgundy font-bold border-b border-brand-brown pb-1">
        ← Назад в меню
      </Link>

      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="w-full aspect-square bg-brand-beige overflow-hidden">
          {product.image ? (
            <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-brand-brown/30">Нет фото</div>
          )}
        </div>

        <div className="flex flex-col justify-center">
          <h1 className="text-4xl md:text-5xl font-black text-brand-brown mb-4 leading-tight">{product.name}</h1>
          <p className="text-2xl font-bold text-brand-brown mb-8">{product.price} ₽</p>

          <p className="text-brand-brown/80 text-lg mb-8 leading-relaxed">
            {product.description || "Описание отсутствует."}
          </p>

          {product.nutrition && (
            <div className="bg-white/50 border border-brand-brown/20 p-6 mb-8">
              <h3 className="font-bold text-brand-brown uppercase tracking-wider mb-4">Пищевая ценность (на 100 г)</h3>
              <div className="grid grid-cols-4 gap-4 text-center">
                <div><p className="text-xl font-black">{Math.round(product.nutrition.calories)}</p><p className="text-xs text-brand-brown/60">ккал</p></div>
                <div><p className="text-xl font-black">{product.nutrition.proteins}</p><p className="text-xs text-brand-brown/60">Белки</p></div>
                <div><p className="text-xl font-black">{product.nutrition.fats}</p><p className="text-xs text-brand-brown/60">Жиры</p></div>
                <div><p className="text-xl font-black">{product.nutrition.carbs}</p><p className="text-xs text-brand-brown/60">Углеводы</p></div>
              </div>
            </div>
          )}

          <a
            href="https://swip.one/"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-brand-brown text-brand-cream text-center px-8 py-4 font-bold uppercase tracking-wider hover:bg-brand-burgundy transition-colors"
          >
            Заказать в SWiP
          </a>
        </div>
      </div>
    </div>
  );
}