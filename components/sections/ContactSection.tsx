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

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        {/* Header */}
        <AnimatedSection className="flex flex-col items-center justify-center text-center mb-16 w-full">
          <p className="text-red-500 font-semibold text-sm uppercase tracking-[0.2em] mb-4 text-center w-full">Get In Touch</p>
          <h2 className="heading-lg text-white mb-6 text-center w-full">
            Join the <span className="gradient-text">NPBA Family</span>
          </h2>
          <p className="text-gray-300 text-lg text-center max-w-2xl mx-auto w-full">
            Ready to start your badminton journey? Reach out and we&apos;ll get back to you within 24 hours.
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-red-600 to-amber-500 mx-auto rounded-full mt-6" />
        </AnimatedSection>

        <div className="w-full flex justify-center">
          <AnimatedSection direction="up" className="w-full max-w-4xl">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
              {/* Quick Contact Cards */}
              <a
                href={`https://wa.me/${SITE_CONFIG.whatsapp}?text=Hi, I want to know more about NPBA`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center justify-center text-center gap-4 p-6 rounded-2xl bg-green-500/10 border border-green-500/20 hover:bg-green-500/20 hover:border-green-500/40 transition-all duration-300 group"
              >
                <div className="w-16 h-16 rounded-xl bg-green-500/20 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                  <MessageCircle className="w-8 h-8 text-green-400" />
                </div>
                <div className="flex flex-col items-center">
                  <p className="text-white font-bold text-lg">WhatsApp</p>
                  <p className="text-green-400 font-medium mt-1">{SITE_CONFIG.phone}</p>
                  <p className="text-gray-400 text-sm mt-1">7 AM – 9 PM</p>
                </div>
              </a>

              <div className="flex flex-col items-center justify-center text-center gap-4 p-6 rounded-2xl bg-white/5 border border-white/10">
                <div className="w-16 h-16 rounded-xl bg-red-600/20 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-8 h-8 text-red-400" />
                </div>
                <div className="flex flex-col items-center">
                  <p className="text-white font-bold text-lg">Call Us</p>
                  <p className="text-gray-300 font-medium mt-1">{SITE_CONFIG.phone}</p>
                  <p className="text-gray-400 text-sm mt-1">Mon - Sat</p>
                </div>
              </div>

              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center justify-center text-center gap-4 p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-pink-500/10 hover:border-pink-500/20 transition-all duration-300 group"
              >
                <div className="w-16 h-16 rounded-xl bg-pink-600/20 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                  <InstagramIcon className="w-8 h-8 text-pink-400" />
                </div>
                <div className="flex flex-col items-center">
                  <p className="text-white font-bold text-lg">Instagram</p>
                  <p className="text-pink-400 font-medium mt-1">@{SITE_CONFIG.instagram}</p>
                </div>
              </a>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
