import { useCart } from '../Context';

export default function Header({ setPage, products, setSelectedProduct }) {
  const { setIsCartOpen, cartCount } = useCart();
  const navItems = ['AirPods', 'AirPods Max', 'Cargadores'];

  const openProductDetailById = (productId) => {
    const product = products.find((item) => item.id === productId);
    if (!product) {
      setPage('home');
      return;
    }

    setSelectedProduct(product);
    setPage('detail');
    window.scrollTo(0, 0);
  };

  const handleTopNavClick = (item) => {
    if (item === 'AirPods') {
      openProductDetailById(1);
      return;
    }

    if (item === 'AirPods Max') {
      openProductDetailById(2);
      return;
    }

    if (item === 'Cargadores') {
      openProductDetailById(3);
      return;
    }

    setPage('home');
  };

  return (
    <header className="sticky top-0 z-40 border-b border-sky-100 bg-white/80 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        <button
          onClick={() => setPage('home')}
          className="flex items-center gap-3 cursor-pointer border-0 bg-transparent p-0"
        >
          <span className="h-10 w-10 rounded-xl bg-gradient-to-br from-sky-400 to-cyan-500 text-white grid place-items-center text-sm font-bold shadow-lg shadow-cyan-500/20">
            iS
          </span>
          <span className="text-xl font-extrabold tracking-tight text-slate-900">
            iShop <span className="text-sky-600">Central</span>
          </span>
        </button>

        <nav className="hidden md:flex items-center gap-2 p-1 rounded-full bg-slate-100/80 border border-slate-200/80">
          {navItems.map((item) => (
            <button
              key={item}
              onClick={() => handleTopNavClick(item)}
              className="px-4 py-2 rounded-full text-sm font-semibold text-slate-600 hover:bg-white hover:text-sky-600 transition-all"
            >
              {item}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setPage('home')}
            className="h-11 px-4 rounded-full border border-slate-200 bg-white/90 text-sm font-semibold text-slate-700 hover:text-sky-600 hover:border-sky-300 transition-colors"
          >
            Home
          </button>

          <div className="relative hidden sm:block">
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
              <path fillRule="evenodd" d="M9 3.5a5.5 5.5 0 1 0 3.473 9.765l3.63 3.631a.75.75 0 1 0 1.06-1.06l-3.63-3.631A5.5 5.5 0 0 0 9 3.5ZM5 9a4 4 0 1 1 8 0 4 4 0 0 1-8 0Z" clipRule="evenodd" />
            </svg>
            <input
              type="text"
              placeholder="Buscar productos..."
              className="h-11 w-64 rounded-full border border-slate-200 bg-white/90 pl-10 pr-4 text-sm text-slate-700 shadow-sm focus:outline-none focus:border-sky-500"
            />
          </div>

          <button
            onClick={() => setIsCartOpen(true)}
            className="relative h-11 w-11 rounded-full bg-slate-900 text-white grid place-items-center hover:bg-slate-800 transition-colors"
            aria-label="Abrir carrito"
          >
            <svg xmlns="http://w3.org" fill="none" viewBox="0 0 24 24" strokeWidth={1.7} stroke="currentColor" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007Z" />
            </svg>
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-sky-500 text-white text-[11px] font-bold rounded-full h-5 min-w-5 px-1 grid place-items-center">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
