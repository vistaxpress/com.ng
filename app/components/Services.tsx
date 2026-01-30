import React, { useState, useEffect } from 'react';
import Link from 'next/link';

const Services = () => {
  const [benefitModalOpen, setBenefitModalOpen] = useState(false);
  const [mentorshipModalOpen, setMentorshipModalOpen] = useState(false);
  const [overviewModalOpen, setOverviewModalOpen] = useState(false);

  const scrollToAndOpen = (id: string, opener: (open: boolean) => void, delay = 350) => {
    if (typeof window === 'undefined') { opener(true); return; }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      setTimeout(() => opener(true), delay);
    } else {
      opener(true);
    }
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { setBenefitModalOpen(false); setMentorshipModalOpen(false); setOverviewModalOpen(false); } };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <>
    <div id="services" className="min-h-screen -mt-8 bg-transparent py-16 md:-ml-7 -ml-6 p-4 pl-6">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-10">
          <p className="text-sm text-gray-500">Core</p>
          <h2 className="text-3xl md:text-4xl font-bold mt-2">What we deliver</h2>
          <p className="text-sm text-gray-600 mt-3">Cut costs, speed deliveries, and gain actionable logistics insights practical tools and services that help you move goods smarter and grow your business.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div id="benefit-card" className="lg:col-span-2 border border-gray-200 rounded-md overflow-hidden flex items-stretch shadow-lg">
            <div className="w-1/2 bg-gray-200 flex items-center justify-center ">
              <div className="w-full h-full bg-gray-300 rounded-md overflow-hidden">
                <img src="/benefit.jpeg" alt="benefit" className="w-full h-full object-cover rounded-md" />
              </div>
            </div>
            <div className="w-1/2 p-4 flex flex-col justify-center">
              <p className="text-xs text-gray-500">Logistics</p>
              <h3 className="text-base font-semibold mt-2 ">BENEFITS OF MINI-IMPORTATION BUSINESS</h3>
              <p className="text-sm text-gray-600 mt-3">Earn more with low upfront cost, scale faster with reliable sourcing, and cut delivery friction — practical tutorials from industry pros.</p>
              <button onClick={() => scrollToAndOpen('benefit-card', setBenefitModalOpen)} className="mt-4 text-sm text-gray-700 inline-flex items-center gap-2">Know more <span className="text-xl">›</span></button>
            </div>
          </div>

          <div className="border border-gray-200 rounded-md overflow-hidden flex flex-col shadow-lg">
            <div className="h-40 bg-gray-200 flex items-center justify-center">
              <img src="/course.jpeg" alt="course" className="w-full h-full object-cover rounded-md" />
            </div>
              <div className="p-6 flex flex-col justify-between flex-1">
              <div>
                <p className="text-xs text-gray-500">Mentorship</p>
                <h4 className="text-base font-semibold mt-2">BENEFITS OF JOINING OUR FIRST OFFICIAL TRAINING BATCH</h4>
                <p className="text-sm text-gray-600 mt-3">Real answers when your supply chain needs them most</p>
              </div>
              <button onClick={() => scrollToAndOpen('mentorship-card', setMentorshipModalOpen)} className="mt-4 text-sm text-gray-700 inline-flex items-center gap-2">Know more <span className="text-xl">›</span></button>
            </div>
          </div>
            <div id="overview-card" className="border border-gray-200 rounded-md overflow-hidden flex flex-col shadow-lg">
            <div className="h-40 bg-gray-200 flex items-center justify-center">
              <img src="/mentor.jpeg" alt="mentor" className="w-full h-full object-cover rounded-md" />
            </div>
              <div className="p-6 flex flex-col justify-between flex-1">
              <div>
                <p className="text-xs text-gray-500">Overview</p>
                <h4 className="text-base font-semibold mt-2">COURSE OVERVIEW FOR ADVANCED CLASS </h4>
                <p className="text-sm text-gray-600 mt-3">Real answers when your supply chain needs them most</p>
              </div>
              <button onClick={() => scrollToAndOpen('overview-card', setOverviewModalOpen)} className="mt-4 text-sm text-gray-700 inline-flex items-center gap-2">Know more <span className="text-xl">›</span></button>
            </div>
          </div>
        </div>

        <div className="mt-12" />

        {/* Benefit modal */}
        {benefitModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm" role="dialog" aria-modal="true" onClick={() => setBenefitModalOpen(false)}>
            <div className="bg-white/95 text-gray-900 rounded-lg px-6 py-6 shadow-lg text-left max-w-lg w-full border border-gray-200" onClick={(e) => e.stopPropagation()}>
              <h3 className="text-lg font-semibold mb-3">Benefits of mini-importation business</h3>
              <ul className="list-disc list-inside space-y-3 text-sm text-gray-700">
                <li>Importation is one of the fastest paths to profit if you know how: buying cheap internationally + selling locally</li>
                <li>Being an importer can serve as a side hustle for you while you maintain your full time job</li>
                <li>You will start making money right from your first order within 2 weeks.</li>
                <li>You will have no need to buy at higher rates from wholesalers here in Nigeria</li>
                <li>This gives you multiple streams of income</li>
              </ul>

              <div className="mt-6 flex justify-end">
                <button onClick={() => setBenefitModalOpen(false)} className="bg-white border border-orange-200 rounded px-4 py-2 text-sm mr-2">Close</button>
                <button onClick={() => { window.location.href = 'https://chat.whatsapp.com/H6WGRr26RdiFLPWBuvxaLc?mode=gi_t'; }} className="bg-gradient-to-r from-orange-700 to-orange-500 text-white px-4 py-2 rounded text-sm">Join WhatsApp</button>
              </div>
            </div>
          </div>
        )}

        {/* Mentorship modal */}
        {mentorshipModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm" role="dialog" aria-modal="true" onClick={() => setMentorshipModalOpen(false)}>
            <div className="bg-white/95 text-gray-900 rounded-lg px-6 py-6 shadow-lg text-left max-w-lg w-full border border-gray-200" onClick={(e) => e.stopPropagation()}>
              <h3 className="text-lg font-semibold mb-3">Benefits of joining our first official training batch</h3>
              <ul className="list-disc list-inside space-y-3 text-sm text-gray-700">
                <li>Guide beginners step-by-step on how to launch a successful importation business</li>
                <li>Provide our participants with a contact directory of over 100+ contacts from China, Vietnam and international manufacturers and suppliers.</li>
                <li>Startup capital funding of ₦20,000 for the first 20 participants to register for the training as this is our first official training. Register now to grab the offer!</li>
                <li>You will start making money right from your first order within 2 weeks</li>
                <li>Teach you how to attract paying customers and apply proven methods to achieve consistent sales</li>
                <li>Help you build a business system that can generate ₦300,000 - ₦500,000 monthly, even with small capital.</li>
                <li>Our goal is simple - to raise smart, empowered, financially independent entrepreneurs through legitimate global business opportunities.</li>
              </ul>

              <div className="mt-6 flex justify-end">
                <button onClick={() => setMentorshipModalOpen(false)} className="bg-white border border-orange-200 rounded px-4 py-2 text-sm mr-2">Close</button>
                <button onClick={() => { window.location.href = 'https://chat.whatsapp.com/H6WGRr26RdiFLPWBuvxaLc?mode=gi_t'; }} className="bg-gradient-to-r from-orange-700 to-orange-500 text-white px-4 py-2 rounded text-sm">Register / Join WhatsApp</button>
              </div>
            </div>
          </div>
        )}

        {/* Overview modal */}
        {overviewModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm" role="dialog" aria-modal="true" onClick={() => setOverviewModalOpen(false)}>
            <div className="bg-white/95 text-gray-900 rounded-lg px-6 py-6 shadow-lg text-left max-w-2xl w-full border border-gray-200" onClick={(e) => e.stopPropagation()}>
              <h3 className="text-lg font-semibold mb-3">COURSE OVERVIEW FOR ADVANCED CLASS — COMPLETE GUIDE</h3>
              <div className="max-h-[70vh] overflow-auto pr-4">
                <section className="mb-4">
                  <h4 className="font-semibold">Complete China importation guide</h4>
                  <ul className="list-disc list-inside text-sm text-gray-700 space-y-1 mt-2">
                    <li>How to source for goods on 1688 and Alibaba</li>
                    <li>How to link your Alipay account to your 1688 account</li>
                    <li>How to identify reliable suppliers</li>
                    <li>Over 150+ reliable suppliers contact of different products, shipping companies, money exchangers, and many more</li>
                    <li>How to track your goods and request a refund</li>
                    <li>How to check the quality and weight of a product</li>
                    <li>List of fast moving products</li>
                    <li>Sea shipping and air shipping calculation</li>
                    <li>Contacts of Shipping Companies</li>
                    <li>Contacts of currency exchange brokers</li>
                  </ul>
                </section>

                <section className="mb-4">
                  <h4 className="font-semibold">Hair importation business</h4>
                  <ul className="list-disc list-inside text-sm text-gray-700 space-y-1 mt-2">
                    <li>Basic knowledge of different types of hairs, wigs, attachments and hair products</li>
                    <li>How to import hairs from China, Vietnam, Cambodia, and India</li>
                    <li>20+ Contacts of human hair supplier</li>
                    <li>20+ Contact of packet hair suppliers</li>
                    <li>20+ Contacts of shipping companies and money exchangers for different countries</li>
                    <li>Contacts of hair blend suppliers</li>
                  </ul>
                </section>

                <section className="mb-4">
                  <h4 className="font-semibold">Okrika (Thrift) business</h4>
                  <ul className="list-disc list-inside text-sm text-gray-700 space-y-1 mt-2">
                    <li>100+ Contacts of bale wholesalers in Nigeria</li>
                    <li>Contacts of manufacturers both in China and Nigeria</li>
                    <li>How to make payment to Chinese suppliers</li>
                    <li>Basic knowledge of different grade of bales</li>
                  </ul>
                </section>

                <section className="mb-4">
                  <h4 className="font-semibold">Vietnam kiddies importation</h4>
                  <ul className="list-disc list-inside text-sm text-gray-700 space-y-1 mt-2">
                    <li>Basic knowledge of Vietnam importation</li>
                    <li>Basic knowledge of importable items from Vietnam</li>
                    <li>Vietnam currency conversion rate</li>
                    <li>20+ Contacts of shipping agents</li>
                    <li>100+ Contacts of suppliers from Vietnam</li>
                    <li>How to verify quality items and products</li>
                    <li>How to calculate shipping and landing fee</li>
                  </ul>
                </section>

                <section className="mb-4">
                  <h4 className="font-semibold">Dubai and Turkey importation</h4>
                  <ul className="list-disc list-inside text-sm text-gray-700 space-y-1 mt-2">
                    <li>Benefits of Dubai and Turkey business</li>
                    <li>100+ Contacts of suppliers of various products</li>
                    <li>Direct contacts of manufacturers and chat with them</li>
                    <li>20+ Contacts of money exchangers</li>
                    <li>10+ Contacts of shipping agents</li>
                  </ul>
                </section>

                <section className="mb-4">
                  <h4 className="font-semibold">Bangladesh importation</h4>
                  <ul className="list-disc list-inside text-sm text-gray-700 space-y-1 mt-2">
                    <li>Introduction to Bangladesh importation</li>
                    <li>Basic knowledge of different products importable from Bangladesh</li>
                    <li>Basic knowledge of currency conversion</li>
                    <li>10+ Contacts of manufacturer and suppliers</li>
                    <li>10+ Shipping companies contact</li>
                    <li>How to negotiate for the payment on the delivery method (FOMO) strategy</li>
                    <li>Instant connection to suppliers channel and community</li>
                  </ul>
                </section>

                <section className="mb-4">
                  <h4 className="font-semibold">SHEIN and PAT PAT importation</h4>
                  <ul className="list-disc list-inside text-sm text-gray-700 space-y-1 mt-2">
                    <li>Introduction to Shein importation</li>
                    <li>Basic knowledge of different products importable</li>
                    <li>Basic knowledge of currency conversion</li>
                    <li>10+ Contacts of manufacturer and suppliers</li>
                    <li>10+ Shipping companies contact</li>
                    <li>How to ship directly to your country (Nigeria, Ghana, Cameroon)</li>
                  </ul>
                </section>
              </div>

              <div className="mt-6 flex justify-end">
                <button onClick={() => setOverviewModalOpen(false)} className="bg-white border border-orange-200 rounded px-4 py-2 text-sm mr-2">Close</button>
                <button onClick={() => { window.location.href = 'https://chat.whatsapp.com/H6WGRr26RdiFLPWBuvxaLc?mode=gi_t'; }} className="bg-gradient-to-r from-orange-700 to-orange-500 text-white px-4 py-2 rounded text-sm">Register / Join WhatsApp</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
 
    </>
  )
}

export default Services;
