import Navbar from "@/components/Navbar";
import PageTransition from "@/components/PageTransition";

export default function About() {
  return (
    <main>
      <Navbar />
      <PageTransition>
        <section className="pt-32 pb-20 bg-warm-50 min-h-screen">
          <div className="container mx-auto px-6">
            <h1 className="text-6xl font-display font-bold text-primary mb-12">About Our Bakery</h1>
            <div className="grid md:grid-cols-2 gap-16">
              <div className="space-y-6 text-lg text-primary/80">
                <p>
                  Founded three decades ago, Family Bakery has been a cornerstone of the community, 
                  dedicated to the art of traditional baking across generations.
                </p>
                <p>
                  As proud members of The Federation of Master Builders, we bring the same level of 
                  precision and dedication to our loaves as we do to every project we undertake.
                </p>
                <img 
                  src="https://images.unsplash.com/photo-1517433670267-08bbd4be890f?q=80&w=2080&auto=format&fit=crop" 
                  alt="Bakery Team" 
                  className="rounded-3xl shadow-xl mt-8"
                />
              </div>
              <div className="space-y-6 text-lg text-primary/80">
                <h2 className="text-3xl font-display font-bold text-primary">Our Legacy</h2>
                <p>
                  What started as a small family oven has grown into one of the most advanced 
                  bakeries in the greater Los Angeles area, blending artisanal heritage with modern excellence.
                </p>
                <img 
                  src="https://images.unsplash.com/photo-1549931319-a545dcf3bc73?q=80&w=2070&auto=format&fit=crop" 
                  alt="Classic Oven" 
                  className="rounded-3xl shadow-xl"
                />
              </div>
            </div>
          </div>
        </section>
      </PageTransition>
    </main>
  );
}
