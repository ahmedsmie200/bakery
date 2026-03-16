import Navbar from "@/components/Navbar";
import PageTransition from "@/components/PageTransition";
import { Mail, Phone, MapPin, Globe } from "lucide-react";

export default function Contact() {
  return (
    <main>
      <Navbar />
      <PageTransition>
        <section className="pt-32 pb-20 bg-white min-h-screen">
          <div className="container mx-auto px-6">
            <h1 className="text-6xl font-display font-bold text-primary mb-12">Get in Touch</h1>
            
            <div className="grid md:grid-cols-2 gap-16">
              <div className="space-y-12">
                <p className="text-xl text-primary/70">
                  Whether you have a custom request, want to inquire about wholesale, 
                  or just want to say hello, we'd love to hear from you.
                </p>
                
                <div className="space-y-8">
                  <div className="flex items-start space-x-6">
                    <div className="w-14 h-14 rounded-2xl bg-accent/10 flex items-center justify-center text-accent shrink-0 text-2xl">
                        <MapPin />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-primary mb-2">Location</h3>
                      <p className="text-primary/60">Manchester St 123-78B, Random 713, UK</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-6">
                    <div className="w-14 h-14 rounded-2xl bg-accent/10 flex items-center justify-center text-accent shrink-0 text-2xl">
                        <Phone />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-primary mb-2">Call Us</h3>
                      <p className="text-primary/60">+46 123 456 789<br />+37 431 456 789</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-6">
                    <div className="w-14 h-14 rounded-2xl bg-accent/10 flex items-center justify-center text-accent shrink-0 text-2xl">
                        <Mail />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-primary mb-2">Email</h3>
                      <p className="text-primary/60">hello@familybakery.com</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="glass p-12 rounded-[40px] border border-accent/20">
                <form className="space-y-6">
                  <div>
                    <label className="block text-sm font-bold text-primary mb-2 uppercase tracking-widest">Name</label>
                    <input type="text" className="w-full px-6 py-4 rounded-2xl bg-white/50 border border-primary/10 focus:border-accent outline-none transition-colors" placeholder="Your Name" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-primary mb-2 uppercase tracking-widest">Email</label>
                    <input type="email" className="w-full px-6 py-4 rounded-2xl bg-white/50 border border-primary/10 focus:border-accent outline-none transition-colors" placeholder="Email Address" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-primary mb-2 uppercase tracking-widest">Message</label>
                    <textarea className="w-full px-6 py-4 rounded-2xl bg-white/50 border border-primary/10 focus:border-accent outline-none transition-colors min-h-[150px]" placeholder="Tell us what you're thinking..."></textarea>
                  </div>
                  <button className="w-full bg-primary text-white py-5 rounded-2xl font-bold text-lg hover:bg-primary-light transition-all shadow-xl">
                    Send Message
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </PageTransition>
    </main>
  );
}
