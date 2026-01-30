"use client";

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

const columns = {
  Explore: ['Home', 'About', 'Product', 'Testimonials', ],
  Services: ['Consulting', 'Mentorship', 'Brand Partnerships',],
  Legal: ['Privacy Policy', 'Terms of Service',],
  Connect: ['Instagram', 'Facebook', ],
  Support: ['Contact us','FAQ',],

}

const Footer = () => {
  const router = useRouter();

  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const waTimeoutRef = useRef<number | null>(null);
  const waIntervalRef = useRef<number | null>(null);
  const connectTimeoutRef = useRef<number | null>(null);
  const contactSuccessTimeoutRef = useRef<number | null>(null);
  const [waModal, setWaModal] = useState<{ open: boolean; service?: string }>({ open: false });
  const [waCountdown, setWaCountdown] = useState<number | null>(null);
  const [connectNotice, setConnectNotice] = useState<string | null>(null);

  // Contact modal state
  const [contactOpen, setContactOpen] = useState(false);
  const [contactName, setContactName] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [contactError, setContactError] = useState('');
  const [contactSubmitting, setContactSubmitting] = useState(false);
  const [contactSuccess, setContactSuccess] = useState(false);

  useEffect(() => {
    let id: ReturnType<typeof setTimeout> | null = null;
    if (success) {
      id = setTimeout(() => setSuccess(false), 4000);
    }
    return () => { if (id) clearTimeout(id); };
  }, [success]);

  // cleanup any whatsapp redirect timeout and interval on unmount
  useEffect(() => {
    return () => {
      if (waTimeoutRef.current) { clearTimeout(waTimeoutRef.current); waTimeoutRef.current = null; }
      if (waIntervalRef.current) { clearInterval(waIntervalRef.current); waIntervalRef.current = null; }
      if (connectTimeoutRef.current) { clearTimeout(connectTimeoutRef.current); connectTimeoutRef.current = null; }
      if (contactSuccessTimeoutRef.current) { clearTimeout(contactSuccessTimeoutRef.current); contactSuccessTimeoutRef.current = null; }
    };
  }, []);

  const handleSubscribe = (e?: React.FormEvent) => {
    e?.preventDefault();
    setError('');
    if (!email || !email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSuccess(true);
    }, 3000);
  }

  const handleServiceClick = (serviceName: string) => {
    setWaModal({ open: true, service: serviceName });
    setWaCountdown(5);

    if (waTimeoutRef.current) {
      clearTimeout(waTimeoutRef.current);
    }
    if (waIntervalRef.current) {
      clearInterval(waIntervalRef.current);
      waIntervalRef.current = null;
    }

    waTimeoutRef.current = window.setTimeout(() => {
      window.location.href = 'https://chat.whatsapp.com/H6WGRr26RdiFLPWBuvxaLc?mode=gi_t';
    }, 5000);

    waIntervalRef.current = window.setInterval(() => {
      setWaCountdown((prev) => {
        if (prev === null) return null;
        if (prev <= 1) {
          if (waIntervalRef.current) { clearInterval(waIntervalRef.current); waIntervalRef.current = null; }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  }; 

  const closeWaModal = () => {
    setWaModal({ open: false });
    setWaCountdown(null);
    if (waTimeoutRef.current) {
      clearTimeout(waTimeoutRef.current);
      waTimeoutRef.current = null;
    }
    if (waIntervalRef.current) {
      clearInterval(waIntervalRef.current);
      waIntervalRef.current = null;
    }
  }; 

  const handleConnectClick = (name: string) => {
    setConnectNotice(name);
    if (connectTimeoutRef.current) {
      clearTimeout(connectTimeoutRef.current);
    }
    connectTimeoutRef.current = window.setTimeout(() => {
      setConnectNotice(null);
      connectTimeoutRef.current = null;
    }, 3000);
  };

  // Contact modal handlers
  const handleContactClick = () => {
    setContactOpen(true);
    setContactName('');
    setContactPhone('');
    setContactMessage('');
    setContactError('');
    setContactSuccess(false);
  };

  // Listen for header 'openContactModal' event (dispatched from Header NavLink clicks)
  useEffect(() => {
    const onOpen = () => handleContactClick();
    window.addEventListener('openContactModal', onOpen as EventListener);
    return () => window.removeEventListener('openContactModal', onOpen as EventListener);
  }, []);

  const closeContactModal = () => {
    setContactOpen(false);
    setContactError('');
    setContactSubmitting(false);
    if (contactSuccessTimeoutRef.current) { clearTimeout(contactSuccessTimeoutRef.current); contactSuccessTimeoutRef.current = null; }
  };

  const handleContactSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    setContactError('');

    if (!contactName.trim()) {
      setContactError('Please enter your name.');
      return;
    }
    const phone = contactPhone.trim();
    if (!/^\d{11}$/.test(phone)) {
      setContactError('Please enter a valid 11-digit phone number (digits only).');
      return;
    }
    if (!contactMessage.trim()) {
      setContactError('Please enter a message.');
      return;
    }
    if (contactMessage.length > 250) {
      setContactError('Message must be 250 characters or less.');
      return;
    }

    setContactSubmitting(true);
    // build prefilled WhatsApp message and redirect
    const message = `Name: ${contactName}\nPhone: ${contactPhone}\nMessage: ${contactMessage}`;
    const waUrl = `https://wa.me/2349065808856?text=${encodeURIComponent(message)}`;

    // brief sending state, then redirect
    setTimeout(() => {
      setContactSubmitting(false);
      // close modal and redirect to WhatsApp with prefilled details
      closeContactModal();
      window.location.href = waUrl;
    }, 700);
  };

  const scrollToId = (id: string, offset = 80) => {
    const el = document.getElementById(id);
    if (!el) return;
    const y = el.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top: y, behavior: 'smooth' });
  }; 

  const handleHomeClick = (e?: React.MouseEvent<HTMLAnchorElement>) => {
    if (typeof window === 'undefined') return;

    if (window.location.pathname === '/') {
      e?.preventDefault();
      scrollToId('hero', 80);
      return;
    }

    e?.preventDefault();
    router.push('/#hero');
    setTimeout(() => scrollToId('hero', 80), 120);
  };

  const handleScrollTo = (id?: string) => (e?: React.MouseEvent<HTMLAnchorElement>) => {
    if (typeof window === 'undefined') return;
    if (!id) return;
    if (window.location.pathname === '/') {
      e?.preventDefault();
      scrollToId(id, 80);
      return;
    }
    // Otherwise let the Link perform normal navigation to its href
  };

  return (
    <footer className="bg-transparent text-gray-800 -ml-3 -mt-15 p-4">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-8">
          <div className="md:w-1/2">
            <h3 className="text-xl font-bold">Stay in the loop</h3>
            <p className="mt-2 text-sm text-gray-600">Get exclusive updates and behind-the-scenes access</p>
          </div>

          <div className="md:w-1/2 flex justify-end">
            <form onSubmit={handleSubscribe} className="w-full max-w-md flex items-center gap-3">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                aria-invalid={!!error}
                aria-describedby={error ? 'subscribe-error' : undefined}
                className={`flex-1 bg-transparent border-b py-2 px-2 text-base focus:outline-none ${error ? 'border-red-500' : 'border-gray-300'}`}
                style={{ fontSize: 16 }}
              />
              <button type="submit" disabled={submitting} aria-disabled={submitting} className="bg-white/20 border border-gray-300 rounded-full px-4 py-2 text-base shadow-sm hover:cursor-pointer">
                {submitting ? 'Submitting' : 'Subscribe'}
              </button>
            </form>
          </div>
          {error && (
            <div className="mt-2 text-red-500 text-sm" id="subscribe-error" role="alert">{error}</div>
          )
          }
          {success && (
            <div className="fixed inset-0 z-50 flex items-center justify-center">
              <div className="bg-white/90 text-center rounded-lg px-6 py-6 shadow-lg">
                <p className="font-semibold">Message sent - if email is valid, we will keep you updated  .</p>
              </div>
            </div>
          )}

          {waModal.open && (
            <div className="fixed inset-0 z-50 flex items-center justify-center" onClick={closeWaModal}>
              <div className="wa-modal bg-gradient-to-r from-white to-blue-100 text-blue-900 rounded-lg px-6 py-6 shadow-lg text-center max-w-[90vw] border border-blue-200" onClick={(e) => e.stopPropagation()}>
                <p className="mb-2">You will be redirected to our WhatsApp group to gain more clarity on <strong>{waModal.service}</strong>.</p>
                <p className="text-sm text-blue-800">Redirecting in {waCountdown ?? 5} second{waCountdown === 1 ? '' : 's'}…</p>
              </div>
            </div>
          )}

          {contactOpen && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm" onClick={closeContactModal}>
              <div className="bg-white/95 text-gray-900 rounded-lg px-6 py-6 shadow-lg text-left max-w-md w-full border border-gray-200" onClick={(e) => e.stopPropagation()}>
                <h3 className="text-lg font-semibold mb-2">Contact us</h3>
                <form onSubmit={handleContactSubmit} className="space-y-3">
                  <input
                    type="text"
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    placeholder="Enter name"
                    className="w-full bg-white/0 border border-gray-200 px-3 py-2 rounded text-base focus:outline-none focus:ring-1 focus:ring-blue-100"
                    aria-label="Name"
                    style={{ fontSize: 16 }}
                  />

                  <input
                    type="tel"
                    inputMode="numeric"
                    pattern="\d{11}"
                    maxLength={11}
                    value={contactPhone}
                    onChange={(e) => setContactPhone(e.target.value.replace(/[^0-9]/g, ''))}
                    placeholder="Enter phone number (11 digits)"
                    className="w-full bg-white/0 border border-gray-200 px-3 py-2 rounded text-base focus:outline-none focus:ring-1 focus:ring-blue-100"
                    aria-label="Phone number"
                    style={{ fontSize: 16 }}
                  />

                  <textarea
                    value={contactMessage}
                    onChange={(e) => setContactMessage(e.target.value)}
                    placeholder="Message / reason (250 max)"
                    maxLength={250}
                    className="w-full bg-white/0 border border-gray-200 px-3 py-2 rounded text-base h-24 resize-none focus:outline-none focus:ring-1 focus:ring-blue-100"
                    aria-label="Message"
                    style={{ fontSize: 16 }}
                  />

                  <div className="flex items-center justify-between">
                    {contactError && <div className="text-red-500 text-sm">{contactError}</div>}
                    <div className="text-xs text-gray-400">{contactMessage.length}/250</div>
                  </div>

                  <div className="flex justify-end gap-3">
                    <button type="button" onClick={closeContactModal} className="bg-white border border-gray-200 rounded px-4 py-2 text-sm">Cancel</button>
                    <button type="submit" disabled={contactSubmitting} className="bg-blue-600 text-white px-4 py-2 rounded text-sm">{contactSubmitting ? 'Sending...' : 'Send'}</button>
                  </div>

                  {contactSuccess && <div className="mt-2 text-sm text-green-600">Message sent — we'll get back to you shortly.</div>}
                </form>
              </div>
            </div>
          )}
        </div>

        <div className="mt-8 border-t border-gray-200 pt-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-6 gap-6">
            {Object.entries(columns).map(([title, items]) => (
              <div key={title}>
                <h4 className="font-bold text-sm mb-3">{title}</h4>
                <ul className="space-y-2 text-sm text-gray-700">
                  {title === 'Explore'
                    ? items.map((it) => {
                        const map: Record<string, { href: string; id?: string }> = {
                          Home: { href: '/', id: 'hero' },
                          About: { href: '/about', id: 'services' },
                          Product: { href: '/product', id: 'product' },
                          Testimonials: { href: '/testimonials', id: 'testimonials' },
                        };
                        const info = map[it] || { href: '#' };

                        if (it === 'Home') {
                          return (
                            <li key={it}>
                              <Link href={info.href} onClick={(e) => handleHomeClick(e)} className="hover:underline">
                                {it}
                              </Link>
                            </li>
                          );
                        }

                        return (
                          <li key={it}>
                            <Link href={info.href} onClick={(e) => handleScrollTo(info.id)(e)} className="hover:underline">
                              {it}
                            </Link>
                          </li>
                        );
                      })
                    : items.map((it) => (
                        <li key={it} className="hover:underline cursor-pointer" onClick={() => {
                          if (title === 'Services') handleServiceClick(it);
                          else if (title === 'Connect') handleConnectClick(it);
                          else if (title === 'Support' && it === 'FAQ') handleConnectClick(it);
                          else if (title === 'Support' && it === 'Contact us') handleContactClick();
                          else if (title === 'Legal') handleConnectClick(it);
                        }}>
                          {it}
                          {connectNotice === it && <span className="block text-xs text-gray-500 mt-1">Coming soon</span>}
                        </li>
                      ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-8 border-t border-gray-200 pt-6 flex  mx-auto items-center justify-between">
            <div className="text-sm text-gray-600  mx-auto">© 2026 Vista Express Logistics</div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
