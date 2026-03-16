"use client";

import Navbar from "@/components/Navbar";
import PageTransition from "@/components/PageTransition";
import OrderModal from "@/components/OrderModal";
import { Coffee, Cake, Croissant, Utensils } from "lucide-react";
import { useState } from "react";

const offers = [
  {
    icon: Croissant,
    title: "Fresh Breads",
    price: "8.50",
    desc: "Brought to you fresh every morning with 100% natural ingredients.",
    img: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=80&w=1926&auto=format&fit=crop"
  },
  {
    icon: Cake,
    title: "Signature Cakes",
    price: "25.00",
    desc: "Custom cakes for weddings, birthdays, and special family moments.",
    img: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=1989&auto=format&fit=crop"
  },
  {
    icon: Coffee,
    title: "Premium Coffee",
    price: "4.50",
    desc: "Locally roasted beans to accompany your favorite morning pastry.",
    img: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=2070&auto=format&fit=crop"
  }
];

export default function Offer() {
  const [selectedOffer, setSelectedOffer] = useState<any>(null);
  const [isOrderModalOpen, setOrderModalOpen] = useState(false);

  const openOrder = (offer: any) => {
    setSelectedOffer(offer);
    setOrderModalOpen(true);
  };

  return (
    <main>
      <Navbar />
      <PageTransition>
        <section className="pt-32 pb-20 bg-warm-50 min-h-screen">
          <div className="container mx-auto px-6">
            <h1 className="text-6xl font-display font-bold text-primary mb-12">Our Offer</h1>
            
            <div className="space-y-16">
              {offers.map((offer, i) => (
                <div key={i} className={`flex flex-col md:flex-row items-center gap-12 group cursor-pointer ${i % 2 === 1 ? 'md:flex-row-reverse' : ''}`} onClick={() => openOrder(offer)}>
                  <div className="flex-1">
                    <div className="w-16 h-16 rounded-2xl bg-accent text-primary flex items-center justify-center mb-6 shadow-lg shadow-accent/20 group-hover:scale-110 transition-transform">
                      <offer.icon size={32} />
                    </div>
                    <h2 className="text-4xl font-display font-bold text-primary mb-6">{offer.title}</h2>
                    <p className="text-xl text-primary/70 leading-relaxed mb-8">
                      {offer.desc}
                    </p>
                    <button className="bg-primary text-white px-8 py-3 rounded-full font-bold hover:bg-primary-light transition-all shadow-lg">
                      Order Now
                    </button>
                  </div>
                  <div className="flex-1 w-full overflow-hidden rounded-[40px] shadow-2xl">
                    <img 
                      src={offer.img} 
                      alt={offer.title} 
                      className="w-full h-[400px] object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <OrderModal 
          isOpen={isOrderModalOpen} 
          onClose={() => setOrderModalOpen(false)} 
          product={selectedOffer} 
        />
      </PageTransition>
    </main>
  );
}
