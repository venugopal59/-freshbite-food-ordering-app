import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { Mail, Phone, MapPin, Send, HelpCircle, ChevronDown } from 'lucide-react';

export const Contact = () => {
  const { showToast } = useCart();
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [activeFaq, setActiveFaq] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    showToast('Thank you! Your message has been sent to support.', 'success');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const faqs = [
    {
      q: 'How long does food delivery usually take?',
      a: 'Our average delivery time is 25 to 30 minutes depending on kitchen preparation time and traffic.',
    },
    {
      q: 'How can I apply a promo code?',
      a: 'You can enter promo codes like FRESH50, FRESH20, or FRESHFREE during checkout on the Cart page.',
    },
    {
      q: 'What payment methods do you support?',
      a: 'We accept Credit/Debit Cards, UPI (GPay/PhonePe), Net Banking, and Cash on Delivery.',
    },
    {
      q: 'What if I need to cancel my order?',
      a: 'You can request order cancellation within 2 minutes of placing your order directly from your profile or by contacting support.',
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      
      <div className="text-center max-w-xl mx-auto space-y-2">
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">Contact Customer Support</h1>
        <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Have questions or feedback? We're here to help 24/7</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        
        {/* Contact Info Cards */}
        <div className="space-y-4">
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-xs flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-orange-100 dark:bg-orange-950/40 text-orange-600 flex items-center justify-center flex-shrink-0">
              <Phone className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-400 uppercase">Customer Support</h4>
              <p className="text-sm font-bold text-slate-800 dark:text-white">+1 (800) 373-7424</p>
              <p className="text-[10px] text-slate-400">Toll-free 24/7 Helpline</p>
            </div>
          </div>

          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-xs flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-100 dark:bg-emerald-950/40 text-emerald-600 flex items-center justify-center flex-shrink-0">
              <Mail className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-400 uppercase">Email Us</h4>
              <p className="text-sm font-bold text-slate-800 dark:text-white">support@freshbite.com</p>
              <p className="text-[10px] text-slate-400">Response within 1 hour</p>
            </div>
          </div>

          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-xs flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-amber-100 dark:bg-amber-950/40 text-amber-600 flex items-center justify-center flex-shrink-0">
              <MapPin className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-400 uppercase">Headquarters</h4>
              <p className="text-sm font-bold text-slate-800 dark:text-white">42 Artisan Way, Downtown</p>
              <p className="text-[10px] text-slate-400">San Francisco, CA 94103</p>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-xs space-y-6">
          <h3 className="text-xl font-bold text-slate-800 dark:text-white">Send Us a Message</h3>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Your Full Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 rounded-xl text-xs border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white focus:outline-none focus:border-orange-400"
                required
              />
              <input
                type="email"
                placeholder="Your Email Address"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 rounded-xl text-xs border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white focus:outline-none focus:border-orange-400"
                required
              />
            </div>

            <input
              type="text"
              placeholder="Subject / Topic"
              value={formData.subject}
              onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
              className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 rounded-xl text-xs border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white focus:outline-none focus:border-orange-400"
              required
            />

            <textarea
              placeholder="How can we help you?"
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              className="w-full p-4 bg-slate-50 dark:bg-slate-800 rounded-xl text-xs border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white focus:outline-none focus:border-orange-400"
              rows={4}
              required
            />

            <button
              type="submit"
              className="px-6 py-3 rounded-2xl bg-orange-600 hover:bg-orange-700 text-white font-extrabold text-xs shadow-lg shadow-orange-600/30 transition-all flex items-center gap-2"
            >
              <Send className="w-4 h-4" /> Send Message
            </button>
          </form>
        </div>

      </div>

      {/* FAQ Accordion */}
      <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-xs space-y-6">
        <h3 className="text-xl font-bold text-slate-800 dark:text-white flex items-center gap-2">
          <HelpCircle className="w-5 h-5 text-orange-500" /> Frequently Asked Questions
        </h3>

        <div className="divide-y divide-slate-100 dark:divide-slate-800">
          {faqs.map((faq, idx) => (
            <div key={idx} className="py-4">
              <button
                onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                className="w-full flex items-center justify-between text-left text-sm font-bold text-slate-800 dark:text-slate-200"
              >
                <span>{faq.q}</span>
                <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${activeFaq === idx ? 'rotate-180' : ''}`} />
              </button>
              {activeFaq === idx && (
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mt-2 animate-slide-down">
                  {faq.a}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};

export default Contact;
