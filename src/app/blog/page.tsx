"use client";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import PageTransition from "@/components/PageTransition";

const posts = [
  {
    title: "The Secret to the Perfect Sourdough",
    date: "March 15, 2024",
    excerpt: "Learn how we maintain our 30-year-old starter and the science behind the crust.",
    img: "https://images.unsplash.com/photo-1549931319-a545dcf3bc73?q=80&w=2070&auto=format&fit=crop",
    story: `Every great sourdough begins with a living, breathing starter — ours has been alive for over 30 years, passed down from our founder's grandmother in a small village in France.

Each morning at 4am, our head baker feeds the starter a precise blend of organic rye and white flour, maintaining the delicate balance of wild yeast and bacteria that gives our bread its unmistakable tangy flavor.

The science behind the perfect crust lies in steam. During the first 15 minutes of baking, we inject steam into our stone deck ovens, keeping the surface of the dough moist and allowing it to expand fully before the crust sets. The result? That signature crackle you hear when you break a loaf open.

Our sourdough ferments for a minimum of 18 hours — no shortcuts, no additives. Just flour, water, salt, and time. That slow fermentation breaks down gluten and phytic acid, making our bread easier to digest and far more flavorful than anything mass-produced.

This is the secret: patience, tradition, and a little bit of science.`
  },
  {
    title: "Seasonal Treats: Spring Edition",
    date: "March 10, 2024",
    excerpt: "Introducing our new lemon-lavender cookies and rosemary focaccia.",
    img: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?q=80&w=1964&auto=format&fit=crop",
    story: `Spring has arrived at the bakery, and with it comes a burst of floral, herbal, and citrus inspiration that we've been dreaming about all winter.

Our lemon-lavender cookies are made with fresh zest from Sicilian lemons and dried lavender sourced from a small farm in Provence. The combination is delicate — sweet, floral, and bright — perfect alongside an afternoon cup of Earl Grey.

The rosemary focaccia was born from a happy accident. Our baker over-ordered fresh rosemary one morning and decided to press it generously into a batch of olive oil dough. The result was so popular it sold out in two hours. Now it's a spring staple.

We also have a limited-run strawberry cream tart featuring locally-grown berries layered over a vanilla pastry cream in a buttery shell. Available weekends only while strawberries are in season.

Come in, breathe in the spring air, and treat yourself — you've earned it.`
  },
  {
    title: "Baking as a Family Tradition",
    date: "March 5, 2024",
    excerpt: "A look into the history of Family Bakery and our commitment to traditional methods.",
    img: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=80&w=1926&auto=format&fit=crop",
    story: `Family Bakery opened its doors in 1991, founded by Maria and Giuseppe Conti after they immigrated from Naples with nothing but two suitcases and a handwritten recipe book.

Maria's philosophy was simple: bake the way your grandmother taught you. No shortcuts. No substitutions. Use the best ingredients you can find, and let the dough tell you when it's ready.

Today, their daughter Sofia runs the bakery alongside her own children. The recipes haven't changed — the same cornetti dough, the same pizza bianca, the same almond biscotti that Maria first baked in a tiny apartment oven before the shop even opened.

What has changed is scale. We now serve hundreds of customers daily, but every item is still made by hand, in small batches, with the same care and intention that Maria brought to every single loaf.

We believe that food made with love tastes different. Our customers tell us they can taste it. We think Maria would be proud.`
  }
];

export default function Blog() {
  const [activeStory, setActiveStory] = useState<typeof posts[0] | null>(null);

  return (
    <main>
      <Navbar />
      <PageTransition>
        <section className="pt-32 pb-20 bg-warm-50 min-h-screen">
          <div className="container mx-auto px-6">
            <h1 className="text-6xl font-display font-bold text-primary mb-12">Bakery Blog</h1>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
              {posts.map((post, i) => (
                <article key={i} className="bg-white rounded-[40px] overflow-hidden shadow-xl hover:shadow-2xl transition-all">
                  <img src={post.img} alt={post.title} className="w-full h-48 object-cover" />
                  <div className="p-8">
                    <p className="text-accent font-bold text-sm uppercase tracking-widest mb-2">{post.date}</p>
                    <h2 className="text-2xl font-display font-bold text-primary mb-4 leading-tight">{post.title}</h2>
                    <p className="text-primary/60 mb-6">{post.excerpt}</p>
                    <button
                      onClick={() => setActiveStory(post)}
                      className="text-primary font-bold border-b-2 border-accent hover:text-accent transition-colors"
                    >
                      Read Story
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </PageTransition>

      {activeStory && (
        <div
          className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4 backdrop-blur-sm"
          onClick={() => setActiveStory(null)}
        >
          <div
            className="bg-white rounded-[40px] max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative">
              <img
                src={activeStory.img}
                alt={activeStory.title}
                className="w-full h-64 object-cover rounded-t-[40px]"
              />
              <button
                onClick={() => setActiveStory(null)}
                className="absolute top-4 right-4 bg-white/90 hover:bg-white text-primary rounded-full w-10 h-10 flex items-center justify-center text-xl font-bold shadow-md transition-colors"
              >
                ×
              </button>
            </div>

            <div className="p-10">
              <p className="text-accent font-bold text-sm uppercase tracking-widest mb-3">{activeStory.date}</p>
              <h2 className="text-3xl font-display font-bold text-primary mb-6 leading-tight">{activeStory.title}</h2>
              <div className="space-y-4">
                {activeStory.story.split("\n\n").map((para, i) => (
                  <p key={i} className="text-primary/70 leading-relaxed text-[15px]">{para}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}