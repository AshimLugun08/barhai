import { motion } from "framer-motion";

export default function About() {
  return (
    <div className="min-h-screen bg-white">
      <div className="bg-slate-900 text-white py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/10 pointer-events-none" />
        <div className="container px-4 md:px-6 relative z-10">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-display font-bold mb-6 text-white"
          >
            Our Mission
          </motion.h1>
          <p className="text-xl text-slate-300 max-w-2xl">
            To revolutionize student transportation by making it affordable, safe, and accessible through technology.
          </p>
        </div>
      </div>

      <div className="container px-4 md:px-6 py-20">
        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-3xl font-display font-bold mb-6 text-primary">The Bargahi Story</h2>
            <div className="prose text-slate-600 leading-relaxed">
              <p className="mb-4">
                Bargahi was born from a simple observation: students struggle with daily commutes. Expensive fares, 
                unreliable timings, and the hassle of carrying cash were daily challenges for millions.
              </p>
              <p className="mb-4">
                We set out to build a platform that bridges the gap between bus operators and students. 
                For students, we offer heavily discounted passes. For bus owners, we offer guaranteed revenue and digital management tools.
              </p>
              <p>
                Today, Bargahi is more than just a ticketing app. It's a community of trust that ensures every student 
                gets to their education safely and affordably.
              </p>
            <p>
"Bargahi is not just an app it's a discipline system. I have prepared it from the start for students, bus owners and conductors, who want order, trust and daily reliability. Every facility is designed for ground reality not for theory.
 <strong>Bhakti Singh Bargahi, Founder of BARGAHI</strong></p>
            </div>
          </div>
          <div className="relative">
            {/* abstract image representing connection or map */}
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-accent/20 rounded-2xl transform rotate-3 scale-105"></div>
            <img 
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2071&auto=format&fit=crop"
              alt="Team collaboration" 
              className="relative rounded-2xl shadow-xl w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="mt-24">
          <h2 className="text-3xl font-display font-bold mb-12 text-center">Our Core Values</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "Accessibility", desc: "Transport should never be a barrier to education." },
              { title: "Transparency", desc: "Clear pricing, honest earnings, and open communication." },
              { title: "Innovation", desc: "Using technology to solve real-world logistical problems." }
            ].map((v, i) => (
              <div key={i} className="bg-slate-50 p-8 rounded-xl border border-slate-100">
                <h3 className="text-xl font-bold mb-3">{v.title}</h3>
                <p className="text-slate-600">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
