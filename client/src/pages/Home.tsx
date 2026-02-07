import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { CheckCircle2, ArrowRight, ShieldCheck, Banknote, Bus } from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-24 lg:pt-32 lg:pb-32 bg-slate-50">
        <div className="absolute top-0 right-0 -z-10 w-full h-full opacity-10">
          <div className="absolute top-10 right-10 w-64 h-64 rounded-full bg-primary blur-3xl" />
          <div className="absolute bottom-10 left-10 w-64 h-64 rounded-full bg-accent blur-3xl" />
        </div>
        
        <div className="container px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col gap-6 text-center lg:text-left items-center lg:items-start"
            >
              <div className="inline-flex items-center rounded-full border px-3 py-1 text-sm font-medium bg-primary/10 text-primary shadow-sm w-fit animate-pulse">
                <span className="flex h-2 w-2 rounded-full bg-primary mr-2" />
                Launching Soon in Satna!
              </div>
              <h1 className="text-4xl md:text-6xl font-display font-bold tracking-tight text-slate-900 leading-[1.2] lg:leading-[1.1] text-balance">
                Smart Travel for <span className="text-primary">Smart Students</span>
              </h1>
              <p className="text-lg text-slate-600 max-w-lg leading-relaxed text-balance">
                Join thousands of students saving money and time with Bargahi. 
                Get your digital pass today and travel hassle-free.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 mt-4">
                <Link href="/students">
                  <Button size="lg" className="bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/20 h-14 px-8 text-lg">
                    Get Student Pass
                  </Button>
                </Link>
                <Link href="/owners">
                  <Button size="lg" variant="outline" className="border-2 h-14 px-8 text-lg hover:bg-slate-100">
                    Register Bus
                  </Button>
                </Link>
              </div>

              <div className="flex items-center gap-6 mt-8 text-sm text-slate-500 font-medium">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="text-primary h-5 w-5" />
                  <span>Affordable</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="text-primary h-5 w-5" />
                  <span>Secure</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="text-primary h-5 w-5" />
                  <span>Reliable</span>
                </div>
              </div>
            </motion.div>

            {/* Hero Image */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="relative rounded-2xl overflow-hidden shadow-2xl ring-1 ring-slate-900/10"
            >
              {/* Unsplash image of students boarding bus */}
              {/* students boarding school bus or public transport happy */}
              <img 
                src="https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?q=80&w=2069&auto=format&fit=crop"
                alt="Students boarding bus" 
                className="w-full h-auto object-cover aspect-[4/3]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-8">
                <div className="text-white">
                  <p className="font-bold text-xl">Digital QR Passes</p>
                  <p className="text-white/80">Scan & Go instantly</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-white border-y">
        <div className="container px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center p-6 rounded-2xl bg-primary/5 border border-primary/10">
              <div className="text-4xl font-bold text-primary mb-2">5,000+</div>
              <div className="text-slate-600 font-medium">Active Students</div>
            </div>
            <div className="text-center p-6 rounded-2xl bg-primary/5 border border-primary/10">
              <div className="text-4xl font-bold text-primary mb-2">150+</div>
              <div className="text-slate-600 font-medium">Bus Owners</div>
            </div>
            <div className="text-center p-6 rounded-2xl bg-primary/5 border border-primary/10">
              <div className="text-4xl font-bold text-primary mb-2">300+</div>
              <div className="text-slate-600 font-medium">Verified Buses</div>
            </div>
          </div>
        </div>
      </section>

      {/* Highlights Section */}
      <section className="py-24 bg-white">
        <div className="container px-4 md:px-6">
          <div className="text-center max-w-2xl mx-auto mb-16 px-4">
            <h2 className="text-3xl font-display font-bold mb-4 text-balance">Why Choose Bargahi?</h2>
            <p className="text-slate-600 text-balance">We bridge the gap between students and bus operators with transparency and technology.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100 hover:shadow-lg transition-all duration-300">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-6">
                <Banknote className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold mb-3">Affordable Travel</h3>
              <p className="text-slate-600">Save up to 50% on daily commutes with our exclusive student subscription passes.</p>
            </div>

            <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100 hover:shadow-lg transition-all duration-300">
              <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center text-accent mb-6">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold mb-3">Transparent Escrow</h3>
              <p className="text-slate-600">Payments are secure. Bus owners get paid weekly. No hidden charges or delays.</p>
            </div>

            <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100 hover:shadow-lg transition-all duration-300">
              <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center text-blue-500 mb-6">
                <Bus className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold mb-3">Weekly Settlements</h3>
              <p className="text-slate-600">Bus owners enjoy reliable cash flow with our automated weekly settlement system.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary text-white overflow-hidden relative">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="container px-4 md:px-6 relative z-10 text-center">
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">Ready to transform your commute?</h2>
          <p className="text-primary-foreground/80 text-lg mb-10 max-w-2xl mx-auto">
            Whether you're a student looking to save or a bus owner wanting to grow, Bargahi is your partner.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link href="/login">
              <Button size="lg" className="bg-white text-primary hover:bg-white/90 font-bold h-14 px-8 text-lg">
                Get Started Now
              </Button>
            </Link>
            <Link href="/contact">
              <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white/10 h-14 px-8 text-lg bg-transparent">
                Contact Support <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
