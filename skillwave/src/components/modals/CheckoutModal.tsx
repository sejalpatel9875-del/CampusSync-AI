'use client';

import React, { useState } from 'react';
import { useLmsStore } from '@/store/useLmsStore';
import confetti from 'canvas-confetti';
import { 
  X, 
  CreditCard, 
  ShieldCheck, 
  Sparkles, 
  CheckCircle, 
  Gift, 
  Lock,
  ArrowRight
} from 'lucide-react';

export default function CheckoutModal() {
  const { checkoutCourse, setCheckoutCourse, enrollCourse } = useLmsStore();
  const [paymentMethod, setPaymentMethod] = useState<'stripe' | 'razorpay'>('stripe');
  const [couponCode, setCouponCode] = useState('');
  const [discountPercent, setDiscountPercent] = useState(0);
  const [couponApplied, setCouponApplied] = useState(false);
  const [couponError, setCouponError] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  if (!checkoutCourse) return null;

  const originalPrice = checkoutCourse.price;
  const discountAmount = (originalPrice * discountPercent) / 100;
  const gstTax = Math.round((originalPrice - discountAmount) * 0.18);
  const totalPrice = Math.max(0, originalPrice - discountAmount + gstTax);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    setCouponError('');
    if (couponCode.toUpperCase() === 'SKILLWAVE50' || couponCode.toUpperCase() === 'PRO3D') {
      setDiscountPercent(50);
      setCouponApplied(true);
    } else if (couponCode.toUpperCase() === 'WELCOME10') {
      setDiscountPercent(10);
      setCouponApplied(true);
    } else {
      setCouponError('Invalid coupon code. Try "SKILLWAVE50"');
    }
  };

  const handleCompletePayment = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
      enrollCourse(checkoutCourse.id);
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in">
      <div className="relative w-full max-w-xl rounded-3xl glass-panel border border-white/15 shadow-2xl p-6 md:p-8 overflow-hidden">
        
        {/* Close Button */}
        <button
          onClick={() => {
            setCheckoutCourse(null);
            setIsSuccess(false);
          }}
          className="absolute top-4 right-4 p-2 rounded-full glass-pill text-slate-400 hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {!isSuccess ? (
          <div className="space-y-6">
            
            {/* Header */}
            <div>
              <div className="flex items-center gap-2 text-cyan-400 text-xs font-mono font-bold uppercase tracking-wider mb-1">
                <Lock className="w-3.5 h-3.5" />
                <span>256-Bit SSL Encrypted Checkout</span>
              </div>
              <h2 className="text-xl font-bold text-white">Enroll in Course</h2>
            </div>

            {/* Course Item Banner */}
            <div className="flex gap-4 p-3.5 rounded-2xl bg-slate-900/80 border border-white/10">
              <img
                src={checkoutCourse.thumbnail}
                alt={checkoutCourse.title}
                className="w-20 h-16 rounded-xl object-cover"
              />
              <div className="flex-1">
                <h4 className="text-sm font-bold text-white line-clamp-1">{checkoutCourse.title}</h4>
                <p className="text-xs text-slate-400">By {checkoutCourse.instructor.name}</p>
                <div className="mt-1 inline-block text-[10px] font-mono px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300">
                  Full Lifetime Access + Certificate
                </div>
              </div>
            </div>

            {/* Payment Gateway Toggle */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-300">Select Gateway</label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('stripe')}
                  className={`p-3 rounded-2xl border text-xs font-bold flex items-center justify-center gap-2 transition-all ${
                    paymentMethod === 'stripe'
                      ? 'bg-indigo-600/30 border-indigo-500 text-white ring-2 ring-indigo-500/30'
                      : 'bg-slate-900/60 border-white/10 text-slate-400 hover:text-white'
                  }`}
                >
                  <CreditCard className="w-4 h-4 text-indigo-400" />
                  <span>Stripe Global</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMethod('razorpay')}
                  className={`p-3 rounded-2xl border text-xs font-bold flex items-center justify-center gap-2 transition-all ${
                    paymentMethod === 'razorpay'
                      ? 'bg-blue-600/30 border-blue-500 text-white ring-2 ring-blue-500/30'
                      : 'bg-slate-900/60 border-white/10 text-slate-400 hover:text-white'
                  }`}
                >
                  <Sparkles className="w-4 h-4 text-blue-400" />
                  <span>Razorpay / UPI</span>
                </button>
              </div>
            </div>

            {/* Coupon Code Section */}
            <form onSubmit={handleApplyCoupon} className="space-y-1">
              <label className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                <Gift className="w-3.5 h-3.5 text-amber-400" />
                <span>Promo Code</span>
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  placeholder='Try "SKILLWAVE50"'
                  className="flex-1 px-3.5 py-2 rounded-xl bg-slate-900/80 border border-white/10 text-xs text-white uppercase placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                />
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold"
                >
                  Apply
                </button>
              </div>
              {couponApplied && (
                <p className="text-[11px] text-emerald-400 font-semibold mt-1">
                  ✓ 50% Discount Applied!
                </p>
              )}
              {couponError && <p className="text-[11px] text-pink-400 mt-1">{couponError}</p>}
            </form>

            {/* Price Breakdown */}
            <div className="p-4 rounded-2xl bg-slate-950/60 border border-white/5 space-y-2 text-xs">
              <div className="flex justify-between text-slate-400">
                <span>Course Price</span>
                <span>${originalPrice}</span>
              </div>
              {couponApplied && (
                <div className="flex justify-between text-emerald-400">
                  <span>Promo Discount (50%)</span>
                  <span>-${discountAmount}</span>
                </div>
              )}
              <div className="flex justify-between text-slate-400">
                <span>GST / Taxes (18%)</span>
                <span>+${gstTax}</span>
              </div>
              <div className="border-t border-white/10 pt-2 flex justify-between font-bold text-sm text-white">
                <span>Total Amount</span>
                <span className="text-cyan-400">${totalPrice}</span>
              </div>
            </div>

            {/* Pay Button */}
            <button
              onClick={handleCompletePayment}
              disabled={isProcessing}
              className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-cyan-500 via-indigo-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-slate-950 font-extrabold text-sm shadow-xl shadow-cyan-500/20 transition-all flex items-center justify-center gap-2"
            >
              {isProcessing ? (
                <>
                  <div className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                  <span>Processing Payment...</span>
                </>
              ) : (
                <>
                  <ShieldCheck className="w-5 h-5" />
                  <span>Pay ${totalPrice} & Unlock Access</span>
                </>
              )}
            </button>

          </div>
        ) : (
          /* Payment Success State */
          <div className="text-center py-8 space-y-5">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 mx-auto flex items-center justify-center animate-bounce">
              <CheckCircle className="w-10 h-10" />
            </div>
            <div className="space-y-2">
              <h3 className="text-2xl font-extrabold text-white">Enrollment Confirmed!</h3>
              <p className="text-xs text-slate-400 max-w-sm mx-auto">
                Your payment was processed successfully. Invoice ID <span className="font-mono text-cyan-300">#INV-99201</span> has been emailed to you.
              </p>
            </div>

            <div className="pt-4 flex justify-center gap-4">
              <button
                onClick={() => {
                  setCheckoutCourse(null);
                  setIsSuccess(false);
                }}
                className="px-6 py-3 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold text-xs shadow-lg shadow-indigo-500/30 flex items-center gap-2"
              >
                <span>Go to Workspace</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
