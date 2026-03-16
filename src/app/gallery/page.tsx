"use client";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import PageTransition from "@/components/PageTransition";

const images = [
  "https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=80&w=1926&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=2072&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1517433670267-08bbd4be890f?q=80&w=2080&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1517433670267-08bbd4be890f?q=80&w=2080&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=1989&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=2070&auto=format&fit=crop",
];

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [selectedIndex, setSelectedIndex] = useState<number>(0);

  const openLightbox = (src: string, index: number) => {
    setSelectedImage(src);
    setSelectedIndex(index);
  };

  const closeLightbox = () => setSelectedImage(null);

  const goNext = () => {
    const next = (selectedIndex + 1) % images.length;
    setSelectedIndex(next);
    setSelectedImage(images[next]);
  };

  const goPrev = () => {
    const prev = (selectedIndex - 1 + images.length) % images.length;
    setSelectedIndex(prev);
    setSelectedImage(images[prev]);
  };

  return (
    <main>
      <Navbar />
      <PageTransition>
        <section className="pt-32 pb-20 bg-white min-h-screen">
          <div className="container mx-auto px-6">
            <h1 className="text-6xl font-display font-bold text-primary mb-12">Gallery</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {images.map((src, i) => (
                <div key={i} className="group relative overflow-hidden rounded-[30px] shadow-lg aspect-square">
                  <img
                    src={src}
                    alt={`Gallery ${i}`}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-primary/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <button
                      onClick={() => openLightbox(src, i)}
                      className="bg-white text-primary px-6 py-2 rounded-full font-bold transform translate-y-4 group-hover:translate-y-0 transition-transform"
                    >
                      View Larger
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </PageTransition>

      {selectedImage && (
        <div
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={closeLightbox}
        >
          <button
            onClick={closeLightbox}
            className="absolute top-5 right-5 text-white text-4xl font-light hover:opacity-70 transition-opacity z-10"
          >
            ×
          </button>

          <button
            onClick={(e) => { e.stopPropagation(); goPrev(); }}
            className="absolute left-5 text-white text-4xl font-light hover:opacity-70 transition-opacity z-10 bg-white/10 rounded-full w-12 h-12 flex items-center justify-center"
          >
            ‹
          </button>

          <img
            src={selectedImage}
            alt="Enlarged view"
            className="max-w-full max-h-[85vh] rounded-2xl object-contain shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />

          <button
            onClick={(e) => { e.stopPropagation(); goNext(); }}
            className="absolute right-5 text-white text-4xl font-light hover:opacity-70 transition-opacity z-10 bg-white/10 rounded-full w-12 h-12 flex items-center justify-center"
          >
            ›
          </button>

          <p className="absolute bottom-5 text-white/60 text-sm">
            {selectedIndex + 1} / {images.length}
          </p>
        </div>
      )}
    </main>
  );
}