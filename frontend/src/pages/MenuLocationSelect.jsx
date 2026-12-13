import { Link } from "react-router-dom";
import { cities } from "../utils/locations"; // Берем точки из вашего файла

// Для меню нам нужны только точки Казани (по ID из iiko)
const iikoLocations = [
  { id: "52f64893-0f96-49df-8036-9d0d69ef38ba", name: "Абсалямова 44Б" },
  { id: "6b05e695-9e70-4818-b024-ac316e211280", name: "Кайт Подлужная" },
  { id: "c9f5139f-8bad-48dd-9318-014435e4446e", name: "Вишневского" },
];

export default function MenuLocationSelect() {
  return (
    <div className="w-full bg-brand-cream min-h-screen py-16 px-6 md:px-12">
      <h1 className="text-[60px] md:text-[100px] font-black leading-none text-brand-brown mb-12">
        ВЫБЕРИТЕ ТОЧКУ
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {iikoLocations.map((loc) => (
          <Link
            key={loc.id}
            to={`/menu/${loc.id}`}
            className="bg-brand-beige p-8 text-center text-2xl font-bold text-brand-brown uppercase tracking-wider hover:bg-brand-brown hover:text-brand-cream transition-colors"
          >
            {loc.name}
          </Link>
        ))}
      </div>
    </div>
  );
}