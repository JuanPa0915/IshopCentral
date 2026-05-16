import { useState } from 'react';
import { useCart } from '../Context';

export default function ProductDetail({ product, setPage, products, setSelectedProduct }) {
  const { addToCart } = useCart();
  const [selectedVariant, setSelectedVariant] = useState(product.variants ? product.variants[0] : 'Estándar');

  // Determine which image to show: if product.images exists and selectedVariant matches, use it; else fallback to product.image
  const displayImage = product.images && product.images[selectedVariant] ? product.images[selectedVariant] : product.image;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-12 space-y-14">
      <button
        onClick={() => setPage('home')}
        className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-sky-600 transition-colors"
      >
        <span className="h-7 w-7 rounded-full border border-slate-300 grid place-items-center">←</span>
        Volver al catálogo
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
        <div className="bg-white border border-slate-100 rounded-[1.8rem] p-5 md:p-7 shadow-premium">
          <div className="rounded-[1.4rem] overflow-hidden bg-slate-100/80 min-h-[320px] md:min-h-[420px]">
            <img src={displayImage} alt={product.name} className="h-full w-full object-cover" />
          </div>
        </div>

        <div className="space-y-7 bg-white/70 border border-slate-100 rounded-[1.8rem] p-6 md:p-8 shadow-premium">
          <div className="space-y-3">
            <span className="inline-flex rounded-full border border-sky-100 bg-sky-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-sky-700">
              Producto destacado
            </span>
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900">{product.name}</h1>
            <span className="text-3xl font-extrabold text-slate-900 block">${product.price}</span>
            <p className="text-slate-600 text-sm md:text-base leading-relaxed">{product.description}</p>
          </div>

          {product.variants && (
            <div className="space-y-3 pt-1">
              <h3 className="text-sm font-semibold text-slate-800">Selecciona un acabado</h3>
              <div className="flex flex-wrap gap-2">
                {product.variants.map((v) => (
                  <button
                    key={v}
                    onClick={() => setSelectedVariant(v)}
                    className={`px-4 py-2 rounded-full text-xs font-medium border transition-all ${
                      selectedVariant === v 
                        ? 'border-sky-600 bg-sky-50 text-sky-700 shadow-sm' 
                        : 'border-slate-200 text-slate-600 hover:border-slate-300'
                    }`}
                  >
                    {v}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="bg-slate-50 rounded-2xl p-5 border border-slate-100 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">Especificaciones clave</h4>
            <ul className="text-sm space-y-2 text-slate-600">
              {product.specs.map((spec, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-sky-500" />
                  <span>{spec}</span>
                </li>
              ))}
            </ul>
          </div>

          <button
            onClick={() => addToCart(product, selectedVariant)}
            className="w-full h-12 rounded-full bg-slate-900 text-white font-semibold text-sm hover:bg-slate-800 transition-colors"
          >
            Añadir a la bolsa de compra
          </button>
        </div>
      </div>

      <section className="border-t border-slate-200 pt-12">
        <h3 className="text-2xl font-extrabold text-slate-900 mb-6">También te podría interesar</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {products.filter(p => p.id !== product.id).slice(0, 3).map((item) => (
            <div
              key={item.id}
              onClick={() => { setSelectedProduct(item); setSelectedVariant(item.variants ? item.variants[0] : 'Estándar'); window.scrollTo(0,0); }}
              className="bg-white p-4 rounded-2xl border border-slate-100 shadow-premium cursor-pointer hover:-translate-y-1 transition-transform text-center"
            >
              <img src={item.image} alt={item.name} className="h-28 w-full rounded-xl mx-auto object-cover mb-3" />
              <h4 className="text-sm font-semibold text-slate-900 truncate">{item.name}</h4>
              <span className="text-sm font-bold text-sky-600 block mt-1">${item.price}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
