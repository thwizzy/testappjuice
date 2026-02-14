
import React, { useState } from 'react';
// Re-importing Link from react-router-dom
import { Link } from 'react-router-dom';
import { Trash2, Plus, Minus, Sparkles, MapPin, Smartphone, Hash, ShoppingCart, ArrowRight, UserRound } from 'lucide-react';
import { CartItem, HOSTELS } from '../types';
import { formatUGX } from '../utils/currency';

interface CartPageProps {
  cart: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
}

const CartPage: React.FC<CartPageProps> = ({ cart, onUpdateQuantity, onRemoveItem }) => {
  const [recipientName, setRecipientName] = useState('');
  const [hostel, setHostel] = useState('');
  const [room, setRoom] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [confirmedOrderId, setConfirmedOrderId] = useState('');
  const [orderSent, setOrderSent] = useState(false);

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const deliveryFee = 0; // Free student delivery
  const total = subtotal + deliveryFee;

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    const sanitizedPhone = phone.replace(/[^\d]/g, '');
    if (!recipientName || !hostel || !room || !sanitizedPhone) {
        alert("Please fill in all delivery details!");
        return;
    }
    
    const orderId = `ZB-${Date.now().toString().slice(-8)}`;
    const itemSummary = cart.map((item) => `${item.quantity}x ${item.name}`).join(', ');

    setSubmitting(true);
    setSubmitError(null);

    try {
      const response = await fetch('/api/email/order-confirmation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          orderId,
          recipientName: recipientName.trim(),
          recipientPhone: sanitizedPhone,
          hostel,
          room,
          notes: notes.trim(),
          itemSummary,
          items: cart.map((item) => ({
            name: item.name,
            quantity: item.quantity,
            lineTotalUGX: formatUGX(item.price * item.quantity),
          })),
          totalUGX: formatUGX(total),
        }),
      });

      const result = await response.json().catch(() => ({}));
      if (!response.ok || !result?.ok) {
        throw new Error(result?.error || result?.details || 'Failed to send order email.');
      }

      setConfirmedOrderId(orderId);
      setOrderSent(true);
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : 'Failed to send order email.');
    } finally {
      setSubmitting(false);
    }
  };

  if (orderSent) {
    return (
      <div className="max-w-xl mx-auto px-4 py-32 text-center space-y-8 animate-fade-up">
        <div className="w-24 h-24 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
            <Sparkles className="w-12 h-12" />
        </div>
        <div className="space-y-4">
            <h1 className="text-4xl font-serif italic font-bold">Order Received!</h1>
            <p className="text-stone-600 text-lg">
                Thanks, <strong>{recipientName}</strong>. I&apos;m pressing your juice now and will be at <strong>{hostel}</strong> (Room {room}) shortly.
            </p>
            <p className="text-sm text-emerald-700 font-medium">
                Order notification email sent to your store inbox (Order ID: <strong>{confirmedOrderId}</strong>).
            </p>
            <div className="p-6 bg-stone-100 rounded-2xl border border-stone-200 inline-block text-left w-full max-w-sm">
                <p className="text-sm font-bold text-stone-500 uppercase tracking-wider mb-2">Payment Instruction</p>
                <p className="text-stone-800 font-medium">Please have <strong>{formatUGX(total)}</strong> ready in cash or via mobile transfer when I arrive.</p>
            </div>
        </div>
        <Link to="/" className="inline-block text-emerald-700 font-bold hover:underline">
          Go back to home
        </Link>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-32 text-center space-y-6">
        <h1 className="text-4xl font-serif italic font-bold">Your Bag is Empty</h1>
        <p className="text-stone-500 max-w-md mx-auto">Need study fuel? Add some fresh cold-pressed juice to your cart!</p>
        <Link to="/shop" className="inline-block py-4 px-8 bg-emerald-800 text-white font-bold rounded-full hover:bg-emerald-900 transition-colors shadow-lg">
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-3 py-8 sm:px-4 sm:py-12 animate-fade-up">
      <h1 className="text-3xl sm:text-4xl font-serif italic font-bold mb-8 sm:mb-12">Hostel Order</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 sm:gap-12">
        <div className="lg:col-span-2 space-y-8">
          {/* Cart Items */}
          <div className="space-y-4">
            <h2 className="text-lg font-bold flex items-center gap-2">
                <ShoppingCart className="w-5 h-5 text-emerald-600" /> Selected Items
            </h2>
            <div className="space-y-4">
              {cart.map((item) => (
                <div key={item.id} className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 p-4 bg-white rounded-2xl border border-stone-100 shadow-sm">
                  <img src={item.image} alt={item.name} className="w-full h-40 sm:w-20 sm:h-20 object-cover rounded-xl" />
                  <div className="flex-grow w-full">
                    <div className="flex justify-between items-start">
                      <h3 className="text-base font-bold">{item.name}</h3>
                      <button onClick={() => onRemoveItem(item.id)} className="text-stone-400 hover:text-red-500">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="flex justify-between items-center mt-4">
                      <div className="flex items-center space-x-3 bg-stone-50 px-3 py-1 rounded-full border border-stone-100">
                        <button onClick={() => onUpdateQuantity(item.id, -1)} className="p-1 hover:text-emerald-600"><Minus className="w-3 h-3" /></button>
                        <span className="text-sm font-bold w-4 text-center">{item.quantity}</span>
                        <button onClick={() => onUpdateQuantity(item.id, 1)} className="p-1 hover:text-emerald-600"><Plus className="w-3 h-3" /></button>
                      </div>
                      <span className="font-bold text-stone-900">{formatUGX(item.price * item.quantity)}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Delivery Details Form */}
          <div className="bg-white p-5 sm:p-8 rounded-3xl border border-stone-200 shadow-sm space-y-6">
            <h2 className="text-lg font-bold flex items-center gap-2">
                <MapPin className="w-5 h-5 text-emerald-600" /> Delivery Address
            </h2>
            <form id="checkout-form" onSubmit={handleCheckout} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <label className="text-xs font-bold text-stone-500 uppercase tracking-wider">Recipient Name</label>
                    <div className="relative">
                        <UserRound className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
                        <input
                            required
                            type="text"
                            placeholder="Who should receive this order?"
                            value={recipientName}
                            onChange={(e) => setRecipientName(e.target.value)}
                            className="w-full pl-10 pr-4 p-3 bg-stone-50 border border-stone-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none"
                        />
                    </div>
                </div>
                <div className="space-y-2">
                    <label className="text-xs font-bold text-stone-500 uppercase tracking-wider">Select Hostel</label>
                    <select 
                        required
                        value={hostel}
                        onChange={(e) => setHostel(e.target.value)}
                        className="w-full p-3 bg-stone-50 border border-stone-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none"
                    >
                        <option value="">Choose Hostel...</option>
                        {HOSTELS.map(h => <option key={h} value={h}>{h}</option>)}
                    </select>
                </div>
                <div className="space-y-2">
                    <label className="text-xs font-bold text-stone-500 uppercase tracking-wider">Room Number</label>
                    <div className="relative">
                        <Hash className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
                        <input 
                            required
                            type="text"
                            placeholder="e.g. 402B"
                            value={room}
                            onChange={(e) => setRoom(e.target.value)}
                            className="w-full pl-10 pr-4 p-3 bg-stone-50 border border-stone-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none"
                        />
                    </div>
                </div>
                <div className="space-y-2">
                    <label className="text-xs font-bold text-stone-500 uppercase tracking-wider">Phone Number</label>
                    <div className="relative">
                        <Smartphone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
                        <input 
                            required
                            type="tel"
                            placeholder="e.g. 2567XXXXXXXX"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            className="w-full pl-10 pr-4 p-3 bg-stone-50 border border-stone-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none"
                        />
                    </div>
                </div>
                <div className="space-y-2 md:col-span-2">
                    <label className="text-xs font-bold text-stone-500 uppercase tracking-wider">Delivery Notes</label>
                    <input 
                        type="text"
                        placeholder="Leave at reception, etc."
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        className="w-full p-3 bg-stone-50 border border-stone-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none"
                    />
                </div>
            </form>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-stone-900 text-white p-6 sm:p-8 rounded-3xl border border-stone-800 shadow-xl">
            <h2 className="text-xl font-bold mb-6">Total Cost</h2>
            <div className="space-y-4 text-sm mb-8">
              <div className="flex justify-between">
                <span className="text-stone-400">Order Subtotal</span>
                <span className="font-bold">{formatUGX(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-stone-400">Hostel Delivery</span>
                <span className="font-bold text-emerald-400">FREE</span>
              </div>
              <div className="pt-4 border-t border-stone-800 flex justify-between text-xl font-bold">
                <span>Total</span>
                <span>{formatUGX(total)}</span>
              </div>
            </div>
            
            <button 
                form="checkout-form"
                type="submit"
                disabled={submitting}
                className="w-full py-4 bg-emerald-600 text-white rounded-xl font-bold hover:bg-emerald-500 transition-colors flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {submitting ? 'Confirming & Sending Email...' : 'Confirm Hostel Order'}
              <ArrowRight className="w-5 h-5" />
            </button>
            {submitError && (
              <p className="mt-3 text-sm text-rose-300">{submitError}</p>
            )}
            
            <div className="mt-6 flex flex-col items-center gap-2 text-[10px] text-stone-400">
                <p>Payment due on delivery</p>
                <div className="flex gap-2 opacity-50 grayscale brightness-200">
                   <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="Paypal" className="h-3" />
                   <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" className="h-3" />
                </div>
            </div>
          </div>

          <div className="p-6 bg-amber-50 rounded-2xl border border-amber-100 flex items-start gap-4">
            <div className="p-2 bg-white rounded-lg shadow-sm">
              <Sparkles className="w-5 h-5 text-amber-600" />
            </div>
            <div>
              <p className="text-xs font-bold text-amber-800 uppercase mb-1">Weekly Saver</p>
              <p className="text-[11px] text-amber-700 leading-tight">Order a 5-day bundle to save 15% and guarantee your study fuel all week!</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
