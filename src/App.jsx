import { useState } from 'react';
import airpodsMaxAzul from './assets/airpods-max-azul.jpg';
import airpodsMaxGris from './assets/airpods-max-gris-espacial-300x300.jpg.webp';
import airpodsMaxRosa from './assets/airpods-max-rojo.jpg';
import airpodsMaxPlata from './assets/Apple-Airpods-Max-Headphones-Silver.avif';
import airpods3Gen from './assets/audifonos-blancos-apple-airpods-3a-generacion-194252818381.webp';
import cargadorUsbC from './assets/4837581b-d706-42bc-ad8c-81ddf07a75e2.webp';
import iphoneCaseSilicona from './assets/1-1.jpg';
import protectorVidrio from './assets/VIDRIO-TEMPLADO.webp';
import airtagCuero from './assets/images (6).jpg';
import { CartProvider } from './Context';
import Header from './components/header';
import Home from './pages/home';
import ProductDetail from './pages/ProductDetail';
import Checkout from './pages/checkout';
import CartDrawer from './components/carrito';

// Mock Data de productos con imágenes ilustrativas de marcador de posición (placeholder)
const MOCK_PRODUCTS = [
  {
    id: 1,
    name: "AirPods (3.ª generación)",
    price: 179,
    description: "Audio espacial personalizado que sigue los movimientos de tu cabeza. Mayor autonomía de batería y resistencia al agua.",
    image: airpods3Gen,
    category: "Audio",
    specs: ["Hasta 6 horas de reproducción", "Resistencia al sudor IPX4", "Estuche de carga Lightning o MagSafe"]
  },
  {
    id: 2,
    name: "AirPods Max",
    price: 549,
    description: "Un balance perfecto entre un sonido de alta fidelidad impecable y la magia de los AirPods.",
    image: airpodsMaxGris,
    category: "Premium",
    variants: ["Gris Espacial", "Plata", "Azul Cielo", "Rosa"],
    images: {
      "Gris Espacial": airpodsMaxGris,
      "Plata": airpodsMaxPlata,
      "Azul Cielo": airpodsMaxAzul,
      "Rosa": airpodsMaxRosa
    },
    specs: ["Transductor dinámico diseñado por Apple", "Cancelación Activa de Ruido", "Modo Ambiente de alta fidelidad"]
  },
  {
    id: 3,
    name: "Cargador Rápido de Pared USB‑C de 20 W",
    price: 19,
    description: "Ofrece una carga eficiente y rápida en casa, en la oficina o en cualquier lugar.",
    image: cargadorUsbC,
    category: "Accesorio",
    specs: ["Puerto de salida USB-C", "Carga óptima para iPhone y AirPods", "Diseño compacto y portable"]
  },
  {
    id: 4,
    name: "Fundas para iPhone con MagSafe",
    price: 49,
    description: "Fundas premium compatibles con MagSafe, disponibles en acabado transparente, cuero y silicona líquida.",
    image: iphoneCaseSilicona,
    category: "Cases",
    variants: ["Transparente", "Cuero", "Silicona líquida"],
    specs: ["Compatibles con MagSafe", "Absorción de impactos en bordes", "Ajuste preciso para últimos modelos"]
  },
  {
    id: 5,
    name: "Protector de Pantalla iPhone",
    price: 29,
    description: "Protección avanzada en vidrio templado o cerámica para los modelos más recientes de iPhone.",
    image: protectorVidrio,
    category: "Protección",
    variants: ["Vidrio templado"],
    specs: ["Cobertura de borde a borde", "Resistencia anti-rayas 9H", "Tratamiento oleofóbico"]
  },
  {
    id: 6,
    name: "AirTag + Llavero",
    price: 39,
    description: "Dispositivo de rastreo Apple con llavero de cuero o silicona para llaves, mochilas o maletas.",
    image: airtagCuero,
    category: "Localización",
    variants: ["Cuero", "Silicona"],
    specs: ["Búsqueda precisa con app Buscar", "Resistente al agua IP67", "Batería reemplazable hasta 1 año"]
  }
];

export default function App() {
  const [page, setPage] = useState('home'); // Navegación simple: 'home' | 'detail' | 'checkout'
  const [selectedProduct, setSelectedProduct] = useState(MOCK_PRODUCTS[0]);

  return (
    <CartProvider>
      <div className="min-h-screen flex flex-col justify-between relative">
        <div className="absolute inset-x-0 top-0 h-80 bg-[radial-gradient(circle_at_top,_rgba(14,165,233,0.2),_transparent_65%)] pointer-events-none" />
        <div className="relative z-10">
          <Header setPage={setPage} products={MOCK_PRODUCTS} setSelectedProduct={setSelectedProduct} />

          <main className="pt-4 md:pt-8">
            {page === 'home' && (
              <Home products={MOCK_PRODUCTS} setSelectedProduct={setSelectedProduct} setPage={setPage} />
            )}
            {page === 'detail' && (
              <ProductDetail product={selectedProduct} setPage={setPage} products={MOCK_PRODUCTS} setSelectedProduct={setSelectedProduct} />
            )}
            {page === 'checkout' && <Checkout />}
          </main>
        </div>

        {/* Footer */}
        <footer className="mt-20 border-t border-sky-100/70 bg-white/70 backdrop-blur-md py-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm font-semibold text-slate-900">iShop Central</p>
              <p className="text-xs text-slate-500 mt-1">Tecnología seleccionada para alto rendimiento.</p>
            </div>
            <div className="flex items-center gap-5 text-sm text-slate-500">
              <a href="#" className="hover:text-sky-600 transition-colors">Privacidad</a>
              <a href="#" className="hover:text-sky-600 transition-colors">Términos</a>
              <a href="#" className="hover:text-sky-600 transition-colors">Soporte</a>
            </div>
            <p className="text-xs text-slate-400">© {new Date().getFullYear()} Todos los derechos reservados.</p>
          </div>
        </footer>

        {/* Componente Carrito Lateral */}
        <CartDrawer setPage={setPage} />
      </div>
    </CartProvider>
  );
}

