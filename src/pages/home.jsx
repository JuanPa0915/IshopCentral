import { useCart } from '../Context';

export default function Home({ products, setSelectedProduct, setPage }) {
  const { addToCart } = useCart();

  return (
    <div className="space-y-20 pb-20">
      <section className="relative overflow-hidden rounded-[2rem] mx-4 sm:mx-6 lg:mx-8 bg-slate-950 shadow-[0_30px_100px_rgba(2,12,27,0.55)]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_16%_24%,rgba(56,189,248,0.35),transparent_40%),radial-gradient(circle_at_85%_10%,rgba(34,211,238,0.2),transparent_38%),linear-gradient(140deg,#030712_0%,#0f2442_45%,#0f3d67_100%)]" />
        <div className="relative z-10 max-w-7xl mx-auto grid items-center gap-10 px-6 py-14 md:grid-cols-2 md:px-12 md:py-16">
          <div className="space-y-7 text-center md:text-left">
            <span className="inline-flex items-center rounded-full border border-sky-300/25 bg-sky-400/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-sky-200">
              Nuevo lanzamiento
            </span>
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-[1.05] text-white">
              AirPods Max.
              <br />
              <span className="text-gradient-premium">Sonido en estado puro.</span>
            </h1>
            <p className="max-w-xl text-slate-200/85 text-base md:text-lg leading-relaxed">
              El ajuste perfecto para una experiencia auditiva sin precedentes. Cancelación activa de ruido de nivel superior y batería de larga duración.
            </p>
            <div className="pt-2 flex flex-col sm:flex-row justify-center md:justify-start gap-3">
              <button
                onClick={() => { setSelectedProduct(products[1]); setPage('detail'); }}
                className="h-12 px-8 rounded-full bg-white text-slate-900 font-semibold text-sm hover:-translate-y-0.5 transition-transform"
              >
                Comprar ahora
              </button>
              <button
                onClick={() => setPage('home')}
                className="h-12 px-8 rounded-full border border-white/25 text-white font-semibold text-sm hover:bg-white/10 transition-colors"
              >
                Ver catálogo
              </button>
            </div>
            <div className="grid grid-cols-3 gap-4 pt-4 text-left">
              <div>
                <p className="text-xl font-bold text-white">24h</p>
                <p className="text-xs text-slate-300">Despacho en RM</p>
              </div>
              <div>
                <p className="text-xl font-bold text-white">12m</p>
                <p className="text-xs text-slate-300">Garantía oficial</p>
              </div>
              <div>
                <p className="text-xl font-bold text-white">4.9/5</p>
                <p className="text-xs text-slate-300">Valoración clientes</p>
              </div>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-xl">
            <div className="absolute -inset-3 rounded-[2rem] bg-cyan-400/20 blur-2xl" />
            <img
              src={products[1].image}
              alt="AirPods Max"
              className="relative w-full h-[340px] md:h-[420px] object-cover rounded-[1.6rem] border border-white/10"
            />
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 mb-10 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-600">Selección curada</p>
            <h2 className="mt-2 text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900">Tecnología que se siente premium desde el primer uso</h2>
          </div>
          <p className="text-sm text-slate-500">Diseño, rendimiento y carga ultrarrápida en cada producto.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <article key={product.id} className="bg-white/95 rounded-[1.6rem] p-5 shadow-premium shadow-premium-hover flex flex-col justify-between border border-slate-100">
              <div
                className="cursor-pointer group"
                onClick={() => { setSelectedProduct(product); setPage('detail'); }}
              >
                <div className="mb-4 flex items-center justify-between">
                  <span className="text-[11px] uppercase tracking-[0.16em] font-semibold text-sky-700 bg-sky-50 border border-sky-100 rounded-full px-3 py-1">
                    {product.category || 'Producto'}
                  </span>
                  <span className="text-xs text-slate-400">SKU-0{product.id}</span>
                </div>
                <div className="bg-slate-100/70 rounded-2xl p-5 mb-5 flex justify-center items-center h-56 overflow-hidden">
                  <img src={product.image} alt={product.name} className="h-full w-full object-cover rounded-xl group-hover:scale-105 transition-transform duration-500" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 leading-tight">{product.name}</h3>
                <p className="text-slate-500 text-sm mt-2 line-clamp-2">{product.description}</p>
              </div>

              <div className="mt-6 flex items-center justify-between pt-5 border-t border-slate-100">
                <span className="text-2xl font-extrabold text-slate-900">${product.price}</span>
                <button
                  onClick={() => addToCart(product)}
                  className="h-10 px-4 rounded-full bg-slate-900 text-white font-semibold text-xs hover:bg-slate-800 transition-colors"
                >
                  Añadir al carrito
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-[1.8rem] border border-sky-100 bg-white/85 p-6 md:p-10 shadow-premium">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 text-left">
            <div className="space-y-2">
              <p className="text-sm font-bold text-slate-900">Envío express</p>
              <p className="text-sm text-slate-500">Recibe tus productos en un lapso de 24 a 48 horas asegurado.</p>
            </div>
            <div className="space-y-2 md:border-x md:border-slate-200 md:px-6">
              <p className="text-sm font-bold text-slate-900">Garantía oficial</p>
              <p className="text-sm text-slate-500">1 año de cobertura directa del fabricante y soporte dedicado.</p>
            </div>
            <div className="space-y-2">
              <p className="text-sm font-bold text-slate-900">Soporte premium</p>
              <p className="text-sm text-slate-500">Asistencia personalizada vía chat y llamada los 7 días de la semana.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
