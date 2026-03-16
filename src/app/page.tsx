"use client";

import Navbar from "@/components/Navbar";
import PageTransition from "@/components/PageTransition";
import OrderModal from "@/components/OrderModal";
import { MoveRight, Star, Heart, Leaf, Users, CheckCircle } from "lucide-react";
import { useState } from "react";

export default function Home() {
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [isOrderModalOpen, setOrderModalOpen] = useState(false);

  const openOrder = (product: any) => {
    setSelectedProduct(product);
    setOrderModalOpen(true);
  };

  return (
    <main>
      <Navbar />
      <PageTransition>
        <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
          <div className="absolute inset-0 z-0">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/40 to-transparent z-10" />
            <img 
              src="https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=2072&auto=format&fit=crop" 
              alt="Bakery Hero" 
              className="w-full h-full object-cover"
            />
          </div>
          
          <div className="container mx-auto px-6 relative z-20">
            <div className="max-w-2xl text-white">
              <p className="text-xl font-medium mb-4 flex items-center tracking-widest uppercase">
                <span className="w-10 h-[1px] bg-white mr-4"></span>
                Welcome to
              </p>
              <h1 className="text-7xl md:text-9xl font-display font-black mb-6 leading-tight">
                Family <br />
                <span className="text-accent">Bakery</span>
              </h1>
              <p className="text-xl md:text-2xl mb-10 text-white/90 font-light leading-relaxed">
                We're the biggest, best equipped and most advanced Bakery in the greater Los Angeles area.
              </p>
              <div className="flex flex-wrap gap-4">
                <button 
                  onClick={() => openOrder({ title: "Artisan Bread", img: "https://images.unsplash.com/photo-1585478259715-876a6a81fc08?q=80&w=2071&auto=format&fit=crop" })}
                  className="bg-accent text-primary px-10 py-4 rounded-full text-lg font-bold hover:bg-white transition-all transform hover:scale-105 flex items-center group shadow-2xl"
                >
                  Order Now <MoveRight className="ml-2 group-hover:translate-x-2 transition-transform" />
                </button>
                <button className="glass text-white px-10 py-4 rounded-full text-lg font-bold hover:bg-white/20 transition-all border border-white/30">
                  Contact Us
                </button>
              </div>
            </div>
          </div>
        </section>

        <section className="py-24 bg-warm-50">
          <div className="container mx-auto px-6">
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <div className="relative group cursor-pointer">
                <div className="absolute -inset-4 bg-accent/20 rounded-3xl blur-xl group-hover:bg-accent/40 transition-all duration-700"></div>
                <img 
                   src="https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=80&w=1926&auto=format&fit=crop"
                   alt="Baker working" 
                   className="rounded-3xl shadow-2xl relative z-10 transform transition-transform duration-700 hover:scale-[1.02]"
                />
                <div className="absolute -bottom-8 -right-8 glass p-8 rounded-2xl shadow-xl z-20 max-w-[200px]">
                  <p className="text-primary font-bold text-4xl mb-1">30+</p>
                  <p className="text-primary/70 text-sm font-medium uppercase tracking-wider">Years of Excellence</p>
                </div>
              </div>
              
              <div>
                <h2 className="text-5xl font-display font-bold text-primary mb-8">Who we are?</h2>
                <p className="text-lg text-primary/80 mb-10 leading-relaxed">
                  We have been operating for over 30 years and are Members of The Federation of Master Builders. We work on projects big and small from small residential extensions to full house. We are so happy with this theme. Everyday it makes our lives better.
                </p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {[
                    { icon: Leaf, text: "We care about environment." },
                    { icon: Users, text: "Trusted by hundreds." },
                    { icon: Heart, text: "Social media loves us!" },
                    { icon: CheckCircle, text: "Quality guaranteed." },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center space-x-4 p-4 rounded-xl bg-white border border-accent/10 shadow-sm hover:shadow-md transition-all cursor-pointer hover:border-accent">
                      <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center text-accent">
                        <item.icon size={24} />
                      </div>
                      <span className="font-medium text-primary/90">{item.text}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-24 bg-white">
          <div className="container mx-auto px-6 text-center mb-16">
            <h2 className="text-6xl font-display font-bold text-primary mb-4">Our Baking</h2>
            <p className="max-w-2xl mx-auto text-primary/60 text-lg">
              Learn more about them. We have worked truly hard to make them perfect for every use.
            </p>
          </div>
          
          <div className="container mx-auto px-6">
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { 
                  title: "Superior Breads", 
                  img: "https://images.unsplash.com/photo-1549931319-a545dcf3bc73?q=80&w=2070&auto=format&fit=crop",
                  desc: "Proin interdum, ante ut sollicitudin commodo, tellus quam sagittis libero, at semper mauris velit a velit." 
                },
                { 
                  title: "Bagels", 
                  img: "https://images.unsplash.com/photo-1585478259715-876a6a81fc08?q=80&w=2071&auto=format&fit=crop",
                  desc: "Proin interdum, ante ut sollicitudin commodo, tellus quam sagittis libero, at semper mauris velit a velit." 
                },
                { 
                  title: "Cookies", 
                  img: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?q=80&w=1964&auto=format&fit=crop",
                  desc: "Proin interdum, ante ut sollicitudin commodo, tellus quam sagittis libero, at semper mauris velit a velit." 
                },
              ].map((product, i) => (
                <div key={i} className="group overflow-hidden rounded-3xl bg-warm-50 shadow-lg hover:shadow-2xl transition-all cursor-pointer" onClick={() => openOrder(product)}>
                  <div className="h-64 overflow-hidden relative">
                    <img src={product.img} alt={product.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  </div>
                  <div className="p-8">
                    <h3 className="text-2xl font-display font-bold text-primary mb-4">{product.title}</h3>
                    <p className="text-primary/70 mb-6">{product.desc}</p>
                    <button className="text-accent font-bold flex items-center hover:text-accent-dark transition-colors">
                      Try Now <MoveRight className="ml-2" size={18} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <OrderModal 
          isOpen={isOrderModalOpen} 
          onClose={() => setOrderModalOpen(false)} 
          product={selectedProduct} 
        />
      </PageTransition>
    </main>
  );
}
