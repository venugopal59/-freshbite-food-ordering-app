import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import {
  MapPin,
  CreditCard,
  Smartphone,
  Banknote,
  CheckCircle,
  Plus,
  Clock,
  Sparkles,
  Loader2,
  ShieldCheck,
} from 'lucide-react';

export const Checkout = () => {
  const { cartItems, grandTotal, activeRestaurant, clearCart, showToast } = useCart();
  const { addOrder } = useAuth();
  const navigate = useNavigate();

  const [selectedAddress, setSelectedAddress] = useState('home');
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [deliverySlot, setDeliverySlot] = useState('ASAP (25-30 mins)');
  const [deliveryNote, setDeliveryNote] = useState('');
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  const [showAddAddressForm, setShowAddAddressForm] = useState(false);

  const [newAddress, setNewAddress] = useState({
    tag: 'Office',
    street: '',
    city: '',
    zip: '',
    phone: '',
  });

  const [savedAddressesList, setSavedAddressesList] = useState([
    {
      id: 'home',
      tag: 'Home',
      address: '42 Artisan Way, Downtown Food Court, Apt 4B',
      phone: '+1 (555) 019-2834',
    },
    {
      id: 'work',
      tag: 'Work',
      address: '100 Innovation Tower, 8th Floor, Tech Hub',
      phone: '+1 (555) 012-9988',
    },
  ]);

  const handleAddNewAddress = (e) => {
    e.preventDefault();
    if (!newAddress.street || !newAddress.city) {
      showToast('Please enter street and city', 'error');
      return;
    }

    const created = {
      id: `addr-${Date.now()}`,
      tag: newAddress.tag,
      address: `${newAddress.street}, ${newAddress.city} ${newAddress.zip}`,
      phone: newAddress.phone || '+1 (555) 123-4567',
    };

    setSavedAddressesList([...savedAddressesList, created]);
    setSelectedAddress(created.id);
    setShowAddAddressForm(false);
    showToast('New address saved!', 'success');
  };

  const handlePlaceOrder = () => {
    if (cartItems.length === 0) {
      showToast('Your cart is empty', 'error');
      return;
    }

    // Trigger simulated Payment Gateway processing modal
    setIsProcessingPayment(true);

    setTimeout(() => {
      const orderId = `FB-${Math.floor(100000 + Math.random() * 900000)}`;
      const selectedAddrObj = savedAddressesList.find((a) => a.id === selectedAddress)?.address || 'Default Address';

      const orderData = {
        id: orderId,
        orderId,
        items: cartItems,
        restaurantName: activeRestaurant?.name || 'FreshBite Kitchen',
        restaurant: activeRestaurant,
        totalPaid: grandTotal,
        deliveryAddress: selectedAddrObj,
        address: selectedAddrObj,
        paymentMethod,
        deliverySlot,
        status: 'Preparing Food',
        date: new Date().toISOString(),
      };

      // Save order into AuthContext (persistent in localStorage)
      addOrder(orderData);
      sessionStorage.setItem('freshbite_last_order', JSON.stringify(orderData));
      
      setIsProcessingPayment(false);
      clearCart();
      showToast('Payment Successful! Order Placed 🎉', 'success');
      navigate(`/order-success/${orderId}`);
    }, 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Title */}
      <div className="border-b border-slate-100 dark:border-slate-800 pb-4">
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">Checkout</h1>
        <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mt-1">
          Review address, choose delivery time, and process payment
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        
        {/* Left Column: Address, Delivery Slot & Payment */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* STEP 1: DELIVERY ADDRESS */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-100 dark:border-slate-800 shadow-xs space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <h3 className="text-base font-bold text-slate-800 dark:text-white flex items-center gap-2">
                <MapPin className="w-5 h-5 text-orange-500" /> 1. Delivery Address
              </h3>
              
              <button
                onClick={() => setShowAddAddressForm(!showAddAddressForm)}
                className="text-xs font-bold text-orange-600 hover:text-orange-700 flex items-center gap-1"
              >
                <Plus className="w-4 h-4" /> Add New
              </button>
            </div>

            {/* Saved Addresses List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {savedAddressesList.map((addr) => (
                <div
                  key={addr.id}
                  onClick={() => setSelectedAddress(addr.id)}
                  className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                    selectedAddress === addr.id
                      ? 'border-orange-500 bg-orange-50/40 dark:bg-orange-950/20 ring-2 ring-orange-500/20'
                      : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="px-2.5 py-0.5 rounded-lg bg-slate-900 text-white text-[10px] font-extrabold uppercase">
                      {addr.tag}
                    </span>
                    {selectedAddress === addr.id && (
                      <CheckCircle className="w-4 h-4 text-orange-600 fill-orange-600" />
                    )}
                  </div>
                  <p className="text-xs text-slate-700 dark:text-slate-300 font-medium leading-relaxed mt-2">{addr.address}</p>
                  <p className="text-[11px] text-slate-400 font-semibold mt-1">Phone: {addr.phone}</p>
                </div>
              ))}
            </div>

            {/* Add Address Form Modal */}
            {showAddAddressForm && (
              <form onSubmit={handleAddNewAddress} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 space-y-3 mt-4 animate-slide-down">
                <h4 className="text-xs font-bold text-slate-800 dark:text-white">Add New Address</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    placeholder="Street / Building Name"
                    value={newAddress.street}
                    onChange={(e) => setNewAddress({ ...newAddress, street: e.target.value })}
                    className="w-full px-3 py-2 bg-white dark:bg-slate-900 rounded-xl text-xs border border-slate-200 dark:border-slate-700"
                  />
                  <input
                    type="text"
                    placeholder="City"
                    value={newAddress.city}
                    onChange={(e) => setNewAddress({ ...newAddress, city: e.target.value })}
                    className="w-full px-3 py-2 bg-white dark:bg-slate-900 rounded-xl text-xs border border-slate-200 dark:border-slate-700"
                  />
                  <input
                    type="text"
                    placeholder="Zip Code"
                    value={newAddress.zip}
                    onChange={(e) => setNewAddress({ ...newAddress, zip: e.target.value })}
                    className="w-full px-3 py-2 bg-white dark:bg-slate-900 rounded-xl text-xs border border-slate-200 dark:border-slate-700"
                  />
                  <input
                    type="text"
                    placeholder="Phone Number"
                    value={newAddress.phone}
                    onChange={(e) => setNewAddress({ ...newAddress, phone: e.target.value })}
                    className="w-full px-3 py-2 bg-white dark:bg-slate-900 rounded-xl text-xs border border-slate-200 dark:border-slate-700"
                  />
                </div>
                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowAddAddressForm(false)}
                    className="px-3 py-1.5 rounded-xl text-xs font-bold text-slate-500 hover:bg-slate-200"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-1.5 rounded-xl bg-orange-600 text-white font-bold text-xs shadow-md"
                  >
                    Save Address
                  </button>
                </div>
              </form>
            )}

            {/* STEP 2: DELIVERY TIME SELECTION */}
            <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2">
              <label className="block text-xs font-bold text-slate-800 dark:text-white flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-orange-500" /> Select Delivery Time Slot
              </label>
              <select
                value={deliverySlot}
                onChange={(e) => setDeliverySlot(e.target.value)}
                className="w-full px-3 py-2.5 bg-slate-50 dark:bg-slate-800 rounded-xl text-xs font-bold text-slate-800 dark:text-white border border-slate-200 dark:border-slate-700 focus:outline-none focus:border-orange-400"
              >
                <option value="ASAP (25-30 mins)">⚡ Express ASAP Delivery (25 - 30 mins)</option>
                <option value="Today, 7:00 PM - 7:30 PM">🕒 Today, 7:00 PM - 7:30 PM</option>
                <option value="Today, 8:00 PM - 8:30 PM">🕒 Today, 8:00 PM - 8:30 PM</option>
                <option value="Tomorrow, 12:30 PM - 1:00 PM">🕒 Tomorrow Lunch, 12:30 PM - 1:00 PM</option>
              </select>
            </div>

            {/* Delivery Instructions */}
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Delivery Instructions (Optional)</label>
              <input
                type="text"
                placeholder="e.g. Leave package at door, Don't ring bell"
                value={deliveryNote}
                onChange={(e) => setDeliveryNote(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 rounded-xl text-xs border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white focus:outline-none"
              />
            </div>

          </div>

          {/* STEP 3: PAYMENT METHOD GATEWAY SIMULATION */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-100 dark:border-slate-800 shadow-xs space-y-4">
            <h3 className="text-base font-bold text-slate-800 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-3 flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-orange-500" /> 3. Payment Method Simulation
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <button
                type="button"
                onClick={() => setPaymentMethod('card')}
                className={`p-4 rounded-2xl border text-left flex flex-col justify-between h-28 transition-all ${
                  paymentMethod === 'card'
                    ? 'border-orange-500 bg-orange-50/40 dark:bg-orange-950/20 ring-2 ring-orange-500/20'
                    : 'border-slate-200 dark:border-slate-700 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between">
                  <CreditCard className="w-6 h-6 text-orange-600" />
                  {paymentMethod === 'card' && <CheckCircle className="w-4 h-4 text-orange-600" />}
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-800 dark:text-white">Credit / Debit Card</div>
                  <div className="text-[10px] text-slate-400">Visa, Mastercard, Amex</div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('upi')}
                className={`p-4 rounded-2xl border text-left flex flex-col justify-between h-28 transition-all ${
                  paymentMethod === 'upi'
                    ? 'border-orange-500 bg-orange-50/40 dark:bg-orange-950/20 ring-2 ring-orange-500/20'
                    : 'border-slate-200 dark:border-slate-700 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between">
                  <Smartphone className="w-6 h-6 text-emerald-600" />
                  {paymentMethod === 'upi' && <CheckCircle className="w-4 h-4 text-orange-600" />}
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-800 dark:text-white">UPI / GPay / PhonePe</div>
                  <div className="text-[10px] text-slate-400">Instant Mobile Pay</div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('cod')}
                className={`p-4 rounded-2xl border text-left flex flex-col justify-between h-28 transition-all ${
                  paymentMethod === 'cod'
                    ? 'border-orange-500 bg-orange-50/40 dark:bg-orange-950/20 ring-2 ring-orange-500/20'
                    : 'border-slate-200 dark:border-slate-700 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between">
                  <Banknote className="w-6 h-6 text-amber-600" />
                  {paymentMethod === 'cod' && <CheckCircle className="w-4 h-4 text-orange-600" />}
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-800 dark:text-white">Cash on Delivery</div>
                  <div className="text-[10px] text-slate-400">Pay upon delivery</div>
                </div>
              </button>
            </div>

            {/* Card Inputs preview if card is selected */}
            {paymentMethod === 'card' && (
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 space-y-3 animate-slide-down">
                <h4 className="text-xs font-bold text-slate-700 dark:text-slate-200">Enter Simulated Card Information</h4>
                <input
                  type="text"
                  placeholder="Card Number (4532 •••• •••• 8921)"
                  className="w-full px-3 py-2 bg-white dark:bg-slate-900 rounded-xl text-xs border border-slate-200 dark:border-slate-700"
                />
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="text"
                    placeholder="MM / YY"
                    className="w-full px-3 py-2 bg-white dark:bg-slate-900 rounded-xl text-xs border border-slate-200 dark:border-slate-700"
                  />
                  <input
                    type="password"
                    placeholder="CVV"
                    className="w-full px-3 py-2 bg-white dark:bg-slate-900 rounded-xl text-xs border border-slate-200 dark:border-slate-700"
                  />
                </div>
              </div>
            )}

          </div>

        </div>

        {/* Right Column: Order Summary Sidebar */}
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-100 dark:border-slate-800 shadow-xs space-y-4">
            <h4 className="text-base font-bold text-slate-800 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-3">Order Summary</h4>

            <div className="space-y-3 max-h-56 overflow-y-auto pr-1">
              {cartItems.map((item) => (
                <div key={item.id} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-800 dark:text-white">{item.quantity}x</span>
                    <span className="text-slate-600 dark:text-slate-300 line-clamp-1">{item.name}</span>
                  </div>
                  <span className="font-bold text-slate-900 dark:text-white">${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>

            <div className="border-t border-slate-100 dark:border-slate-800 pt-3 space-y-2 text-xs font-medium text-slate-600 dark:text-slate-400">
              <div className="flex justify-between">
                <span>Selected Time Slot</span>
                <span className="font-bold text-slate-800 dark:text-white">{deliverySlot}</span>
              </div>
              <div className="flex justify-between">
                <span>Total Amount Payable</span>
                <span className="text-lg font-extrabold text-orange-600 dark:text-orange-400">${grandTotal.toFixed(2)}</span>
              </div>
            </div>

            {/* Place Order CTA */}
            <button
              onClick={handlePlaceOrder}
              disabled={isProcessingPayment}
              className="w-full py-4 rounded-2xl bg-orange-600 hover:bg-orange-700 text-white font-extrabold text-sm shadow-xl shadow-orange-600/30 transition-all transform active:scale-95 flex items-center justify-center gap-2 disabled:opacity-50"
            >
              <Sparkles className="w-4 h-4 fill-white" />
              <span>{isProcessingPayment ? 'Processing Payment...' : `Place Order ($${grandTotal.toFixed(2)})`}</span>
            </button>

            <div className="flex items-center justify-center gap-1.5 text-[10px] text-slate-400 text-center font-medium">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" /> 100% Encrypted & Safe Payment Gateway
            </div>

          </div>
        </div>

      </div>

      {/* Simulated Payment Gateway Modal */}
      {isProcessingPayment && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs animate-fade-in">
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 max-w-sm w-full text-center space-y-4 shadow-2xl border border-slate-100 dark:border-slate-800">
            <Loader2 className="w-12 h-12 text-orange-600 animate-spin mx-auto" />
            <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">Connecting to Payment Gateway...</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">Verifying security token and processing transaction for ${grandTotal.toFixed(2)}</p>
          </div>
        </div>
      )}

    </div>
  );
};

export default Checkout;
