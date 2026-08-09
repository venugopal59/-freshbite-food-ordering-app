import React, { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { CheckCircle2, Clock, MapPin, Bike } from 'lucide-react';

export const OrderSuccess = () => {
  const { orderId } = useParams();
  const [orderInfo, setOrderInfo] = useState(null);
  const [currentStep, setCurrentStep] = useState(1);

  useEffect(() => {
    try {
      const saved = sessionStorage.getItem('freshbite_last_order');
      if (saved) {
        setOrderInfo(JSON.parse(saved));
      }
    } catch (e) {
      console.error(e);
    }

    const timer = setTimeout(() => {
      setCurrentStep(2);
    }, 8000);

    return () => clearTimeout(timer);
  }, []);

  const displayId = orderId || orderInfo?.orderId || 'FB-884920';
  const totalPaid = orderInfo?.totalPaid
    ? typeof orderInfo.totalPaid === 'number'
      ? `$${orderInfo.totalPaid.toFixed(2)}`
      : `$${orderInfo.totalPaid}`
    : '$24.50';

  return (
    <div className="max-w-3xl mx-auto px-4 py-12 space-y-8">
      
      {/* SUCCESS CONFIRMATION HERO */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-100 dark:border-slate-800 shadow-xl text-center space-y-4 relative overflow-hidden">
        
        {/* Background Ambient Glow */}
        <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-72 h-72 bg-orange-400/10 rounded-full blur-3xl pointer-events-none" />

        <div className="w-20 h-20 rounded-full bg-emerald-100 dark:bg-emerald-950/40 text-emerald-600 flex items-center justify-center mx-auto shadow-inner animate-bounce-slow">
          <CheckCircle2 className="w-12 h-12" />
        </div>

        <div className="space-y-1">
          <span className="px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 text-xs font-bold uppercase tracking-wider border border-emerald-200 dark:border-emerald-800">
            Order Confirmed
          </span>
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight pt-2">
            Thank You For Your Order!
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
            Order ID: <span className="font-mono font-bold text-slate-800 dark:text-white">{displayId}</span>
          </p>
        </div>

        {/* Estimated Delivery Time */}
        <div className="p-4 rounded-2xl bg-orange-50/80 dark:bg-orange-950/30 border border-orange-200/80 dark:border-orange-800/40 max-w-sm mx-auto flex items-center justify-center gap-3 text-orange-900 dark:text-orange-300">
          <Clock className="w-5 h-5 text-orange-600 dark:text-orange-400 animate-pulse" />
          <div className="text-left">
            <div className="text-[10px] uppercase font-bold text-orange-600 dark:text-orange-400 tracking-wider">Estimated Delivery</div>
            <div className="text-base font-extrabold">{orderInfo?.deliverySlot || '25 - 30 Minutes'}</div>
          </div>
        </div>

      </div>

      {/* LIVE ORDER TRACKING STATUS TIMELINE */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-100 dark:border-slate-800 shadow-xs space-y-6">
        <h3 className="text-base font-bold text-slate-800 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-3 flex items-center gap-2">
          <Bike className="w-5 h-5 text-orange-500" /> Live Order Tracking
        </h3>

        <div className="relative pl-6 space-y-8 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200 dark:before:bg-slate-700">
          
          {/* Step 1 */}
          <div className="relative flex items-start gap-4">
            <div className="absolute -left-6 top-0.5 w-5 h-5 rounded-full bg-emerald-600 text-white flex items-center justify-center text-xs font-bold shadow-md">
              ✓
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-800 dark:text-white">Order Placed</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400">We have received your order and sent it to the kitchen.</p>
            </div>
          </div>

          {/* Step 2 */}
          <div className="relative flex items-start gap-4">
            <div
              className={`absolute -left-6 top-0.5 w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold shadow-md ${
                currentStep >= 1 ? 'bg-orange-600 text-white animate-pulse' : 'bg-slate-300 dark:bg-slate-700 text-slate-600'
              }`}
            >
              2
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-800 dark:text-white">Preparing Your Food</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400">The chef is preparing your dishes with fresh ingredients.</p>
            </div>
          </div>

          {/* Step 3 */}
          <div className="relative flex items-start gap-4">
            <div
              className={`absolute -left-6 top-0.5 w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold shadow-md ${
                currentStep >= 2 ? 'bg-orange-600 text-white' : 'bg-slate-200 dark:bg-slate-800 text-slate-400'
              }`}
            >
              3
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-800 dark:text-white">Out for Delivery</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400">Driver is picking up your package and heading your way.</p>
            </div>
          </div>

        </div>
      </div>

      {/* ORDER SUMMARY BREAKDOWN */}
      {orderInfo && (
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-100 dark:border-slate-800 shadow-xs space-y-4">
          <h3 className="text-base font-bold text-slate-800 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-3">Order Details</h3>
          
          <div className="space-y-3 text-xs text-slate-600 dark:text-slate-300">
            <div className="flex justify-between">
              <span className="font-medium text-slate-500 dark:text-slate-400">Restaurant:</span>
              <span className="font-bold text-slate-800 dark:text-white">{orderInfo.restaurantName || orderInfo.restaurant?.name || 'FreshBite Kitchen'}</span>
            </div>

            <div className="flex justify-between">
              <span className="font-medium text-slate-500 dark:text-slate-400">Delivery Address:</span>
              <span className="font-bold text-slate-800 dark:text-white text-right max-w-xs">{orderInfo.address}</span>
            </div>

            <div className="flex justify-between border-t border-slate-100 dark:border-slate-800 pt-2 text-sm font-extrabold text-slate-900 dark:text-white">
              <span>Total Paid:</span>
              <span className="text-orange-600 dark:text-orange-400">{totalPaid}</span>
            </div>
          </div>
        </div>
      )}

      {/* CTA BUTTONS */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
        <Link
          to="/"
          className="w-full sm:w-auto px-6 py-3 rounded-2xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-sm shadow-md transition-colors text-center"
        >
          Back to Home
        </Link>
        <Link
          to="/restaurants"
          className="w-full sm:w-auto px-6 py-3 rounded-2xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-white font-bold text-sm transition-colors text-center"
        >
          Order Something Else
        </Link>
      </div>

    </div>
  );
};

export default OrderSuccess;
