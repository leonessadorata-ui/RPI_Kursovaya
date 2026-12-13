import { Link } from "react-router-dom";

export default function ProfilePage() {
  return (
    <div className="w-full bg-brand-cream min-h-screen py-16 px-6 md:px-12 flex flex-col items-center">

      <div className="w-full max-w-2xl">
        <h1 className="text-[50px] md:text-[80px] font-black text-brand-brown mb-8 leading-none">
          ЛИЧНЫЙ КАБИНЕТ
        </h1>

        <div className="bg-white/50 border border-brand-brown/20 p-8 md:p-12 shadow-sm text-center">

          <div className="mb-8">
            <p className="text-lg text-brand-brown/70 uppercase tracking-widest font-semibold mb-2">Ваш баланс</p>
            <p className="text-6xl md:text-8xl font-black text-brand-brown">
              250 <span className="text-2xl md:text-4xl">баллов</span>
            </p>
          </div>

          <div className="w-full h-px bg-brand-brown/20 mb-8"></div>

          <p className="text-brand-brown/80 mb-8 text-lg">
            Управление баллами и историей заказов доступно в приложении SWiP.
          </p>

          <a
            href="https://swip.one/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-brand-brown text-brand-cream px-8 py-4 font-bold text-lg uppercase tracking-wider hover:bg-brand-burgundy transition-colors mb-6"
          >
            Перейти в SWiP
          </a>

          <div>
            <Link to="/" className="text-brand-brown hover:text-brand-burgundy font-semibold underline">
              ← Вернуться на главную
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}