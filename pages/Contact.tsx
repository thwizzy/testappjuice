
import React, { useState } from 'react';
import { Mail, MessageSquare, Send, MapPin, CheckCircle2 } from 'lucide-react';
import { HOSTELS } from '../types';

const Contact: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [hostel, setHostel] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await fetch('/api/email/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          hostel,
          message,
        }),
      });

      const result = await response.json().catch(() => ({}));
      if (!response.ok || !result?.ok) {
        throw new Error(result?.error || result?.details || 'Failed to send contact email.');
      }

      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to send contact email.');
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-32 text-center space-y-8 animate-in zoom-in duration-500">
        <div className="w-24 h-24 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
            <CheckCircle2 className="w-12 h-12" />
        </div>
        <h1 className="text-5xl font-serif italic font-bold text-emerald-900">Message Received!</h1>
        <p className="text-stone-600 text-lg max-w-md mx-auto">
            Thanks for reaching out! We received your note and will reply to <strong>{email}</strong> promptly. Stay fresh!
        </p>
        <button 
            onClick={() => setSubmitted(false)}
            className="text-emerald-900 font-bold hover:underline"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 animate-fade-up">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
        {/* Info Column */}
        <div className="space-y-12">
          <div className="space-y-6">
            <h1 className="text-6xl font-serif italic font-bold text-emerald-900 leading-tight">
              Let's <br /> Bloom.
            </h1>
            <p className="text-stone-500 text-lg max-w-md">
              Have a question about our bundles, delivery times, or want to suggest a new flavor? We're all ears.
            </p>
          </div>

          <div className="space-y-8">
            <div className="flex items-start gap-6 group">
                <div className="p-4 bg-emerald-50 rounded-2xl text-emerald-700 group-hover:bg-emerald-100 transition-colors">
                    <Mail className="w-6 h-6" />
                </div>
                <div>
                    <h3 className="font-bold text-stone-900">Email Us</h3>
                    <p className="text-stone-500">hello@zestbloom.edu</p>
                </div>
            </div>
            <div className="flex items-start gap-6 group">
                <div className="p-4 bg-amber-50 rounded-2xl text-amber-700 group-hover:bg-amber-100 transition-colors">
                    <MessageSquare className="w-6 h-6" />
                </div>
                <div>
                    <h3 className="font-bold text-stone-900">Phone Support</h3>
                    <p className="text-stone-500">+1 (555) 098-Fresh</p>
                </div>
            </div>
            <div className="flex items-start gap-6 group">
                <div className="p-4 bg-stone-100 rounded-2xl text-stone-700 group-hover:bg-stone-200 transition-colors">
                    <MapPin className="w-6 h-6" />
                </div>
                <div>
                    <h3 className="font-bold text-stone-900">Student Hub</h3>
                    <p className="text-stone-500">Riverside Campus, Block C-102</p>
                </div>
            </div>
          </div>
        </div>

        {/* Form Column */}
        <div className="bg-white p-12 rounded-[3rem] shadow-2xl shadow-emerald-900/5 border border-stone-100">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <label className="text-xs font-bold text-stone-400 uppercase tracking-widest px-1">Full Name</label>
                    <input 
                        required
                        type="text" 
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Alex Student"
                        className="w-full px-5 py-4 bg-stone-50 border border-stone-200 rounded-2xl focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none transition-all"
                    />
                </div>
                <div className="space-y-2">
                    <label className="text-xs font-bold text-stone-400 uppercase tracking-widest px-1">Hostel</label>
                    <select 
                        required
                        value={hostel}
                        onChange={(e) => setHostel(e.target.value)}
                        className="w-full px-5 py-4 bg-stone-50 border border-stone-200 rounded-2xl focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none transition-all"
                    >
                        <option value="">Select Hostel...</option>
                        {HOSTELS.map(h => <option key={h} value={h}>{h}</option>)}
                    </select>
                </div>
            </div>
            <div className="space-y-2">
                <label className="text-xs font-bold text-stone-400 uppercase tracking-widest px-1">Email Address</label>
                    <input 
                        required
                        type="email" 
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="alex@university.edu"
                        className="w-full px-5 py-4 bg-stone-50 border border-stone-200 rounded-2xl focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none transition-all"
                    />
            </div>
            <div className="space-y-2">
                <label className="text-xs font-bold text-stone-400 uppercase tracking-widest px-1">How can we help?</label>
                    <textarea 
                        required
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Tell us what's on your mind..."
                        className="w-full px-5 py-4 bg-stone-50 border border-stone-200 rounded-2xl focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none transition-all resize-none"
                    ></textarea>
            </div>
            <button 
                type="submit"
                disabled={loading}
                className="w-full py-5 bg-emerald-900 text-white rounded-[1.5rem] font-bold hover:bg-emerald-800 transition-all shadow-xl shadow-emerald-900/10 flex items-center justify-center gap-3 group active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed"
            >
                {loading ? 'Sending message...' : 'Send Message'}
                <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </button>
            {error && <p className="text-sm text-rose-500">{error}</p>}
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
