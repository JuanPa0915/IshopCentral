import { useState } from 'react';
import { useCart } from '../Context';

const WOMPI_PUBLIC_KEY_PROD = import.meta.env.VITE_WOMPI_PUBLIC_KEY_PROD;
const WOMPI_PUBLIC_KEY_TEST = import.meta.env.VITE_WOMPI_PUBLIC_KEY_TEST;

export default function Checkout() {
  const { cart, cartTotal } = useCart();
  const [email, setEmail] = useState('');

  if (cart.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="bg-white border border-slate-100 rounded-[2rem] p-10 text-center shadow-premium">
          <h2 className="text-3xl font-extrabold text-slate-900">Tu carrito está vacío</h2>
          <p className="mt-3 text-slate-500">Añade productos para continuar con tu compra segura.</p>
        </div>
      </div>
    );
  }

  const handleWompiCheckout = (e) => {
    e.preventDefault();

    if (!cartTotal || cartTotal <= 0) return;

    const amountInCents = Math.round(cartTotal * 100);
    const reference = `ishop-${Date.now()}`;
    const isLocal = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
    const wompiPublicKey = isLocal || import.meta.env.DEV ? WOMPI_PUBLIC_KEY_TEST : WOMPI_PUBLIC_KEY_PROD;

    if (!wompiPublicKey) {
      alert('Falta configurar la llave publica de Wompi en el archivo .env');
      return;
    }

    const params = new URLSearchParams({
      'public-key': wompiPublicKey,
      currency: 'COP',
      'amount-in-cents': String(amountInCents),
      reference
    });

    if (!isLocal) {
      const redirectUrl = `${window.location.origin}/#/checkout`;
      params.set('redirect-url', redirectUrl);
    }

    if (email) {
      params.set('customer-data:email', email);
    }

    window.location.href = `https://checkout.wompi.co/p/?${params.toString()}`;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-600">Checkout seguro</p>
        <h1 className="mt-2 text-4xl font-extrabold tracking-tight text-slate-900">Finaliza tu compra</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
        <div className="bg-white p-8 rounded-[1.8rem] border border-slate-100 shadow-premium space-y-6">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">Datos de despacho</h2>

          <form className="space-y-4" onSubmit={handleWompiCheckout}>
            <div className="grid grid-cols-2 gap-4">
              <input type="text" placeholder="Nombre" required className="h-12 border border-slate-200 text-sm rounded-xl px-4 w-full focus:outline-none focus:border-sky-500" />
              <input type="text" placeholder="Apellidos" required className="h-12 border border-slate-200 text-sm rounded-xl px-4 w-full focus:outline-none focus:border-sky-500" />
            </div>
            <input
              type="email"
              placeholder="Correo electrónico"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="h-12 border border-slate-200 text-sm rounded-xl px-4 w-full focus:outline-none focus:border-sky-500"
            />
            <input type="text" placeholder="Dirección completa" required className="h-12 border border-slate-200 text-sm rounded-xl px-4 w-full focus:outline-none focus:border-sky-500" />

            <h3 className="text-lg font-bold pt-4 text-slate-900">Método de pago</h3>
            <div className="border border-sky-500 bg-sky-50 p-4 rounded-xl flex items-center space-x-3 cursor-pointer">
              <input type="radio" defaultChecked className="text-sky-600" />
              <span className="text-sm font-medium text-slate-900">Tarjeta de crédito o débito (Wompi)</span>
            </div>

            <button type="submit" className="w-full h-12 bg-slate-900 text-white font-semibold rounded-full text-sm hover:bg-slate-800 transition-colors mt-6">
              Confirmar y pagar con Wompi (${cartTotal})
            </button>
          </form>
        </div>

        <div className="space-y-6 lg:sticky lg:top-24">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">Resumen de tu pedido</h2>
          <div className="bg-white border border-slate-100 rounded-[1.8rem] p-6 space-y-4 shadow-premium">
            {cart.map((item) => (
              <div key={`${item.id}-${item.variant}`} className="flex justify-between items-center text-sm text-slate-600">
                <span>{item.name} ({item.variant}) <strong className="text-slate-900 font-semibold">x{item.quantity}</strong></span>
                <span className="font-semibold text-slate-900">${item.price * item.quantity}</span>
              </div>
            ))}
            <div className="border-t border-slate-200 pt-4 flex justify-between font-bold text-lg text-slate-900">
              <span>Total final</span>
              <span>${cartTotal}</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
