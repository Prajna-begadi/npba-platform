'use client';

import { motion } from 'framer-motion';
import { AnimatedSection } from '@/components/ui/animations';
import { SITE_CONFIG } from '@/lib/constants';
import { Phone, MapPin, MessageCircle, Send } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';

const InstagramIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    className={className}
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

export default function ContactSection() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const messageInputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const handleInquireEvent = (e: Event) => {
      const customEvent = e as CustomEvent<{ programTitle: string }>;
      const title = customEvent.detail.programTitle;
      
      setForm(prev => ({
        ...prev,
        message: `Hi, I am interested in joining the "${title}" program. Please share details regarding batch availability, enrollment fees, and next steps.`
      }));

      // Focus the message input field after scroll finishes
      setTimeout(() => {
        if (messageInputRef.current) {
          messageInputRef.current.focus();
        }
      }, 500);
    };

    window.addEventListener('inquire_program', handleInquireEvent);
    return () => window.removeEventListener('inquire_program', handleInquireEvent);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setSent(false);

    try {
      const response = await fetch('https://formsubmit.co/ajax/NithishKumarNBPA@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({
          _subject: `New NPBA Website Inquiry from ${form.name}`,
          name: form.name,
          phone: form.phone,
          email: form.email,
          message: form.message,
        }),
      });

      if (!response.ok) throw new Error('FormSubmit delivery failed');

      setSent(true);
      setForm({ name: '', email: '', phone: '', message: '' });
      setTimeout(() => setSent(false), 6000);
    } catch (err) {
      console.warn('AJAX mail submission failed, falling back to mailto client:', err);
      // Failsafe backup: mailto fallback
      const mailtoSubject = encodeURIComponent(`NPBA Website Inquiry from ${form.name}`);
      const mailtoBody = encodeURIComponent(
        `Name: ${form.name}\nPhone: ${form.phone}\nEmail: ${form.email}\n\nMessage:\n${form.message}`
      );
      window.location.href = `mailto:NithishKumarNBPA@gmail.com?subject=${mailtoSubject}&body=${mailtoBody}`;
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="relative section-padding bg-gradient-to-b from-[#0d1a30] to-[#0a1628]">
      <div className="absolute left-0 bottom-0 w-[400px] h-[400px] bg-red-600/5 blur-[120px] rounded-full" />
      <div className="absolute right-0 top-0 w-[300px] h-[300px] bg-blue-600/5 blur-[100px] rounded-full" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <AnimatedSection className="text-center mb-16">
          <p className="text-red-500 font-semibold text-sm uppercase tracking-[0.2em] mb-4">Get In Touch</p>
          <h2 className="heading-lg text-white mb-6">
            Join the <span className="gradient-text">NPBA Family</span>
          </h2>
          <p className="text-body max-w-2xl mx-auto">
            Ready to start your badminton journey? Reach out and we&apos;ll get back to you within 24 hours.
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-red-600 to-amber-500 mx-auto rounded-full mt-6" />
        </AnimatedSection>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left — Contact Info */}
          <AnimatedSection direction="left" className="space-y-6">
            {/* Quick Contact Cards */}
            <a
              href={`https://wa.me/${SITE_CONFIG.whatsapp}?text=Hi, I want to know more about NPBA`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-5 rounded-2xl bg-green-500/10 border border-green-500/20 hover:bg-green-500/20 hover:border-green-500/40 transition-all duration-300 group"
            >
              <div className="w-14 h-14 rounded-xl bg-green-500/20 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                <MessageCircle className="w-7 h-7 text-green-400" />
              </div>
              <div>
                <p className="text-white font-bold text-lg">WhatsApp Us</p>
                <p className="text-green-400 font-medium">{SITE_CONFIG.phone}</p>
                <p className="text-gray-400 text-sm mt-0.5">Available 7 AM – 9 PM</p>
              </div>
            </a>

            <div className="flex items-center gap-4 p-5 rounded-2xl bg-white/5 border border-white/10">
              <div className="w-14 h-14 rounded-xl bg-red-600/20 flex items-center justify-center flex-shrink-0">
                <Phone className="w-7 h-7 text-red-400" />
              </div>
              <div>
                <p className="text-white font-bold text-lg">Call Us</p>
                <p className="text-gray-300 font-medium">{SITE_CONFIG.phone}</p>
                <p className="text-gray-400 text-sm mt-0.5">Monday to Saturday</p>
              </div>
            </div>

            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-5 rounded-2xl bg-white/5 border border-white/10 hover:bg-pink-500/10 hover:border-pink-500/20 transition-all duration-300 group"
            >
              <div className="w-14 h-14 rounded-xl bg-pink-600/20 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                <InstagramIcon className="w-7 h-7 text-pink-400" />
              </div>
              <div>
                <p className="text-white font-bold text-lg">Instagram</p>
                <p className="text-pink-400 font-medium">@{SITE_CONFIG.instagram}</p>
              </div>
            </a>

            {/* Locations Quick */}
            <div className="p-5 rounded-2xl bg-white/5 border border-white/10">
              <div className="flex items-center gap-3 mb-4">
                <MapPin className="w-5 h-5 text-amber-400" />
                <p className="text-white font-semibold">Training Locations</p>
              </div>
              <div className="space-y-3">
                {['KSHA Stadium, Bengaluru', 'Malleshwaram Association, Bengaluru'].map((loc) => (
                  <p key={loc} className="text-gray-400 text-sm flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-500 flex-shrink-0" />
                    {loc}
                  </p>
                ))}
              </div>
            </div>
          </AnimatedSection>

          {/* Right — Contact Form */}
          <AnimatedSection direction="right">
            <motion.div className="glass rounded-2xl p-8">
              <h3 className="text-white font-bold text-xl mb-6">Send Us a Message</h3>

              {sent && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-6 p-4 rounded-xl bg-green-500/20 border border-green-500/30 text-green-400 font-medium text-sm"
                >
                  ✅ Message sent! We&apos;ll get back to you shortly.
                </motion.div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="text-gray-400 text-sm font-medium mb-2 block">Full Name</label>
                    <input
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Your name"
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-red-500/50 focus:bg-white/8 transition-all text-sm"
                    />
                  </div>
                  <div>
                    <label className="text-gray-400 text-sm font-medium mb-2 block">Phone</label>
                    <input
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+91 9999999999"
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-red-500/50 focus:bg-white/8 transition-all text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-gray-400 text-sm font-medium mb-2 block">Email</label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@email.com"
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-red-500/50 focus:bg-white/8 transition-all text-sm"
                  />
                </div>

                <div>
                  <label className="text-gray-400 text-sm font-medium mb-2 block">Message</label>
                  <textarea
                    ref={messageInputRef}
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Tell us about your interest in badminton, preferred batch, age group, etc."
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-red-500/50 focus:bg-white/8 transition-all text-sm resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className={`w-full py-4 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white font-semibold rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-red-600/30 flex items-center justify-center gap-2 cursor-pointer ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
                >
                  {loading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Sending Message...
                    </>
                  ) : (
                    <>
                      Send Message
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            </motion.div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
