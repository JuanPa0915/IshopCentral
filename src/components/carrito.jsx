import { useCart } from '../Context';

export default function CartDrawer({ setPage }) {
  const { cart, isCartOpen, setIsCartOpen, updateQuantity, removeFromCart, cartTotal } = useCart();

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div
        className="absolute inset-0 bg-slate-950/40 backdrop-blur-sm transition-opacity"
        onClick={() => setIsCartOpen(false)}
      />

      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col animate-slide-in border-l border-slate-100">
          <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between">
            <h2 className="text-lg font-extrabold text-slate-900">Bolsa de compras</h2>
            <button onClick={() => setIsCartOpen(false)} className="text-slate-400 hover:text-slate-700 text-xl">✕</button>
          </div>

          <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
            {cart.length === 0 ? (
              <div className="text-center py-20 text-slate-400 text-sm">Tu bolsa está vacía.</div>
            ) : (
              cart.map((item) => (
                <div key={`${item.id}-${item.variant}`} className="flex items-center space-x-4 pb-4 border-b border-slate-100">
                  <img src={item.image} alt={item.name} className="w-16 h-16 object-cover bg-slate-100 rounded-xl" />
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-semibold text-slate-900 truncate">{item.name}</h4>
                    <p className="text-xs text-sky-600 font-medium">Acabado: {item.variant}</p>
                    <span className="text-sm font-bold text-slate-900 block mt-1">${item.price * item.quantity}</span>
                  </div>

                  <div className="flex flex-col items-center space-y-2">
                    <div className="flex items-center border border-slate-200 rounded-full overflow-hidden bg-slate-50">
                      <button onClick={() => updateQuantity(item.id, item.variant, -1)} className="px-2 py-1 text-xs hover:bg-slate-100">-</button>
                      <span className="px-2 text-xs font-semibold">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, item.variant, 1)} className="px-2 py-1 text-xs hover:bg-slate-100">+</button>
                    </div>
                    <button onClick={() => removeFromCart(item.id, item.variant)} className="text-[10px] text-red-500 hover:underline">Eliminar</button>
                  </div>
                </div>
              ))
            )}
          </div>

          {cart.length > 0 && (
            <div className="border-t border-slate-100 px-6 py-6 bg-slate-50 space-y-4">
              <div className="flex justify-between text-base font-bold text-slate-900">
                <span>Subtotal estimado</span>
                <span>${cartTotal}</span>
              </div>
              <p className="text-xs text-slate-500">Costos de envío calculados al finalizar la compra.</p>
              <button
                onClick={() => { setIsCartOpen(false); setPage('checkout'); }}
                className="w-full h-11 rounded-full bg-slate-900 text-white font-semibold text-sm hover:bg-slate-800 transition-colors text-center block"
              >
                Procesar Pago
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
