import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import dancers from "../assets/images/Dancer-01.webp";
import pattern from "../assets/icons/pattern.svg";
import logoText from "../assets/icons/Logo_text.svg";

import catDrinks from "../assets/images/Kofe.webp";
import catFood from "../assets/images/Eda.webp";
import catDesserts from "../assets/images/Desert.webp";

import { cities } from "../utils/locations";

export default function Home() {
  const [selectedCityId, setSelectedCityId] = useState(cities[0].id);
  const activeCity = cities.find(city => city.id === selectedCityId) || cities[0];

  // --- ЛОГИКА ДЛЯ ЛЕНИВОЙ ЗАГРУЗКИ КАРТЫ ---
  const mapRef = useRef(null);
  const [isMapVisible, setIsMapVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsMapVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px" }
    );

    if (mapRef.current) {
      observer.observe(mapRef.current);
    }

    return () => observer.disconnect();
  }, []);
  // -----------------------------------------

  return (
    <div className="w-full bg-brand-cream overflow-x-hidden">

      {/* ================= СЕКЦИЯ 1: ГЛАВНЫЙ ЭКРАН ================= */}
      <section className="relative w-full min-h-[calc(100vh-73px)] flex flex-col justify-between pt-6 md:pt-10 pb-4 md:pb-8">

        {/* Узор */}
        <div
          className="absolute top-0 right-0 w-[20vw] h-[20vw] max-w-[300px] max-h-[300px] bg-contain bg-no-repeat bg-right-top z-0 pointer-events-none"
          style={{ backgroundImage: `url(${pattern})` }}
        />

        {/* Текст заголовка */}
        <div className="relative z-40 w-full px-6 md:px-12 pointer-events-none">
          <h1 className="text-[40px] md:text-[60px] lg:text-[75px] font-black leading-[1.1] tracking-tight text-brand-brown">
            КОФЕ,<br />
            КОТОРЫЙ МЕНЯЕТ<br />
            РИТМ ГОРОДА
          </h1>
        </div>

        {/* Кнопка перехода на страницу меню */}
        <div className="relative lg:absolute lg:top-[40%] lg:right-[10%] z-40 flex justify-center w-full mt-[100px] lg:mt-0 mb-6 lg:mb-0">
          <Link
            to="/menu"
            className="inline-flex items-center gap-4 text-[18px] md:text-[20px] lg:text-[20px] font-bold uppercase tracking-widest border-b-2 border-brand-brown pb-2 hover:text-brand-burgundy hover:border-brand-burgundy transition-all pointer-events-auto whitespace-nowrap"
          >
            Смотреть меню
            <span className="text-2xl md:text-3xl lg:text-2xl leading-none font-light">→</span>
          </Link>
        </div>

        {/* Танцоры и Логотип */}
        <div className="relative w-full flex flex-col items-center lg:items-start justify-end mt-auto pointer-events-none">

          <div className="w-[130%] -ml-12 md:w-[90vw] md:-ml-10 lg:ml-0 lg:w-[75vw] max-w-[1000px] z-10 flex justify-start">
            <img
              src={dancers}
              alt="Татарский танец"
              className="w-full h-auto max-h-[45vh] md:max-h-[55vh] lg:max-h-[60vh] object-contain object-left-bottom"
            />
          </div>

          <div className="w-full flex justify-center z-40 mt-4 md:mt-6">
            <img
              src={logoText}
              alt="Ураган Сарай"
              className="w-[200px] md:w-[300px] lg:w-[380px] object-contain"
              style={{ filter: 'brightness(0) saturate(100%) invert(27%) sepia(16%) saturate(1111%) hue-rotate(345deg) brightness(94%) contrast(91%)' }}
            />
          </div>
        </div>

      </section>

      {/* ================= СЕКЦИЯ 2: МЕНЮ ================= */}
      <section id="menu" className="relative w-full py-16 md:py-24 px-6 md:px-12 bg-brand-cream border-t border-brand-brown/10">
        <div className="relative z-10 mb-8 md:mb-12">
          <h2 className="text-[60px] md:text-[120px] font-black leading-none text-brand-brown">
            МЕНЮ
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          <Link to="/menu?category=Напитки" className="group flex flex-col">
            <div className="w-full aspect-square overflow-hidden bg-brand-beige">
               <img src={catDrinks} alt="Напитки" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            </div>
            <div className="bg-brand-orange text-white text-center py-3 md:py-4 text-xl md:text-3xl font-bold uppercase tracking-widest">
              Напитки
            </div>
          </Link>

          <Link to="/menu?category=Блюда" className="group flex flex-col">
            <div className="w-full aspect-square overflow-hidden bg-brand-beige">
               <img src={catFood} alt="Еда" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            </div>
            <div className="bg-brand-green text-white text-center py-3 md:py-4 text-xl md:text-3xl font-bold uppercase tracking-widest">
              Еда
            </div>
          </Link>

          <Link to="/menu?category=Десерты" className="group flex flex-col">
            <div className="w-full aspect-square overflow-hidden bg-brand-beige">
               <img src={catDesserts} alt="Десерты" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            </div>
            <div className="bg-brand-burgundy text-white text-center py-3 md:py-4 text-xl md:text-3xl font-bold uppercase tracking-widest">
              Десерты
            </div>
          </Link>
        </div>

        <div className="flex justify-center mt-12 md:mt-16">
          <Link to="/menu" className="inline-flex items-center gap-4 text-[16px] md:text-[18px] font-bold uppercase tracking-widest border-b-2 border-brand-brown pb-2 hover:text-brand-burgundy hover:border-brand-burgundy transition-all">
            Смотреть все
            <span className="text-2xl leading-none font-light">→</span>
          </Link>
        </div>
      </section>

      {/* ================= СЕКЦИЯ 3: АДРЕСА ================= */}
      <section id="addresses" className="w-full py-16 md:py-24 px-6 md:px-12 bg-brand-cream border-t border-brand-brown/10">
        <div className="relative z-10 mb-8 md:mb-12">
          <h2 className="text-[60px] md:text-[120px] font-black leading-none text-brand-brown">
            АДРЕСА
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20">
          {/* Левая колонка: Список адресов */}
          <div className="flex flex-col gap-6 md:gap-8">
            <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-6 mb-2">
              <label htmlFor="city-select" className="text-lg md:text-2xl font-semibold text-brand-brown/70 uppercase">
                Город:
              </label>
              <div className="relative w-full md:w-auto">
                <select
                  id="city-select"
                  value={selectedCityId}
                  onChange={(e) => setSelectedCityId(e.target.value)}
                  className="w-full md:w-auto appearance-none bg-brand-brown text-brand-cream text-base md:text-xl font-bold uppercase tracking-wider px-6 py-3 pr-12 cursor-pointer outline-none hover:bg-brand-burgundy transition-colors"
                >
                  {cities.map(city => (
                    <option key={city.id} value={city.id}>
                      {city.name}
                    </option>
                  ))}
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-brand-cream">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                  </svg>
                </div>
              </div>
            </div>

            <h3 className="text-lg md:text-2xl font-bold text-brand-brown uppercase mb-2">
              Адреса в {activeCity.name}:
            </h3>

            <ul className="flex flex-col gap-3">
              {activeCity.addresses.map((address, i) => (
                <Link
                  key={i}
                  to={`/locations/${encodeURIComponent(address.toLowerCase().replace(/\s+/g, '-'))}`}
                  className="text-base md:text-xl text-brand-brown hover:text-brand-burgundy transition-colors cursor-pointer flex items-center gap-3 group"
                >
                  <span className="w-2 h-2 rounded-full bg-brand-brown group-hover:bg-brand-burgundy transition-colors flex-shrink-0"></span>
                  {address}
                </Link>
              ))}
            </ul>
          </div>

          {/* Правая колонка: Карта (ТЕПЕРЬ С ЛЕНИВОЙ ЗАГРУЗКОЙ) */}
          <div ref={mapRef} className="w-full h-[300px] md:h-[500px] lg:h-auto lg:min-h-[600px] bg-brand-beige relative shadow-lg">
            {isMapVisible ? (
              <iframe
                src={activeCity.mapSrc}
                width="100%"
                height="100%"
                frameBorder="0"
                allowFullScreen={true}
                className="absolute inset-0 w-full h-full grayscale-[20%] hover:grayscale-0 transition-all duration-500"
                title={`Карта кофеен Ураган Сарай - ${activeCity.name}`}
              ></iframe>
            ) : (
              <div className="absolute inset-0 flex items-center justify-center text-brand-brown/50 bg-brand-beige">
                <span className="animate-pulse">Загрузка карты...</span>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ================= СЕКЦИЯ 4: О НАС ================= */}
      <section id="about" className="w-full py-16 md:py-32 px-6 md:px-12 bg-brand-cream border-t border-brand-brown/10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-[50px] md:text-[100px] font-black leading-none text-brand-brown mb-8 md:mb-12">
            О НАС
          </h2>

          <div className="flex flex-col gap-4 md:gap-6 text-base md:text-xl text-brand-brown/90 leading-relaxed font-medium text-left md:text-center">
            <p>
              «Ураган Сарай» — это не просто кофейня. Это место, где ритм большого города замедляется,
              чтобы вы могли почувствовать вкус жизни. Мы черпаем вдохновение в богатой культуре Татарстана,
              соединяя традиции гостеприимства с современным ритмом и качественным кофе.
            </p>
            <p>
              Название «Ураган Сарай» отсылает нас к легендарной Сююмбике — символу силы, мудрости и
              неповторимого характера. Мы как этот ураган: стремительные, но оставляющие после себя
              тепло и яркие эмоции. Каждая чашка нашего кофе — это маленький праздник среди рабочего дня.
            </p>
            <p>
              Мы обжариваем зерна с любовью, готовим авторские рафы по уникальным рецептам и печем
              десерты, которые хочется пробовать снова и снова. Наши двери открыты для каждого:
              для тех, кто спешит на встречу, и для тех, кто ищет тихий уголок, чтобы почитать книгу.
            </p>
          </div>
        </div>
      </section>

    </div>
  );
}