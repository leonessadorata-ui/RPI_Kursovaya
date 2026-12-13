import { useParams, Link } from "react-router-dom";
import { cities } from "../utils/locations";

export default function LocationPage() {
  const { addressId } = useParams();

  let decodedId = "";
  try {
    decodedId = decodeURIComponent(addressId || "").toLowerCase();
  } catch (e) {
    decodedId = (addressId || "").toLowerCase();
  }

  let foundAddress = null;
  let foundCity = null;

  for (const city of cities) {
    for (const addr of city.addresses) {
      const formattedAddr = addr.toLowerCase().replace(/\s+/g, '-');
      if (decodedId === formattedAddr || decodedId.includes(formattedAddr) || formattedAddr.includes(decodedId)) {
        foundAddress = addr;
        foundCity = city;
        break;
      }
    }
    if (foundAddress) break;
  }

  if (!foundAddress || !foundCity) {
    return (
      <div className="w-full bg-brand-cream min-h-screen py-16 px-6 md:px-12 flex flex-col items-center">
        <h1 className="text-4xl md:text-6xl font-black text-brand-brown mb-8 text-center">
          Выберите локацию
        </h1>
        <div className="w-full max-w-2xl bg-white/50 border border-brand-brown/20 p-8">
          <ul className="flex flex-col gap-4">
            {cities[0].addresses.map((addr, i) => (
              <li key={i}>
                <Link
                  to={`/locations/${addr.toLowerCase().replace(/\s+/g, '-')}`}
                  className="text-lg text-brand-brown hover:text-brand-burgundy font-semibold flex items-center gap-3"
                >
                  <span className="w-2 h-2 rounded-full bg-brand-brown"></span>
                  {addr}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <Link to="/" className="mt-8 text-brand-brown font-bold underline hover:text-brand-burgundy">
          ← На главную
        </Link>
      </div>
    );
  }

  return (
    <div className="w-full bg-brand-cream min-h-screen py-16 px-6 md:px-12">
      <Link to="/" className="inline-block mb-8 text-brand-brown hover:text-brand-burgundy font-bold border-b border-brand-brown pb-1">
        ← Назад ко всем адресам
      </Link>

      <div className="max-w-4xl mx-auto bg-white/50 border border-brand-brown/20 p-8 md:p-12 text-center">
        <h1 className="text-4xl md:text-6xl font-black text-brand-brown mb-4">{foundCity.name}</h1>
        <p className="text-2xl text-brand-brown/80 mb-8">{foundAddress}</p>

        <p className="text-lg text-brand-brown mb-8">
          <strong>Режим работы:</strong> Ежедневно с 08:00 до 22:00
        </p>

        <a
          href={`https://yandex.ru/maps/?text=${encodeURIComponent(foundCity.name + ', ' + foundAddress)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-brand-brown text-brand-cream px-8 py-4 font-bold uppercase tracking-wider hover:bg-brand-burgundy transition-colors"
        >
          Построить маршрут
        </a>
      </div>
    </div>
  );
}