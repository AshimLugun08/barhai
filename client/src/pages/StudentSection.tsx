import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Check, Smartphone, QrCode, CreditCard } from "lucide-react";
import { motion } from "framer-motion";

export default function StudentSection() {
  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      {/* Hero */}
      <section className="bg-slate-900 text-white py-20 relative overflow-hidden">
        <div className="container px-4 md:px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-6 text-white">
            <span className="text-primary px-2 inline-block">
              Student Travel
            </span>{" "}
            Made{" "}
            <span className="text-primary relative inline-block">
              Simple
            </span>
          </h1>
          <p className="text-xl text-slate-600 text-white max-w-2xl mx-auto">
            Say goodbye to daily cash hassles. Get your digital pass and travel
            smarter with Bargahi.
          </p>
        </div>
      </section>

      {/* How it works */}
      <section className="py-16">
        <div className="container px-4 md:px-6">
          <h2 className="text-3xl font-display font-bold text-center mb-12">
            How QR Pass Works
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Smartphone,
                title: "1. Download App",
                desc: "Install the Bargahi app from Play Store and sign up with your student ID.",
              },
              {
                icon: CreditCard,
                title: "2. Buy Subscription",
                desc: "Purchase a 3-month pass for just ₹100 and unlock massive discounts.",
              },
              {
                icon: QrCode,
                title: "3. Scan & Ride",
                desc: "Show your QR code to the conductor, scan, and board instantly.",
              },
            ].map((step, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-8 rounded-2xl shadow-sm border text-center"
              >
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center text-primary mx-auto mb-6">
                  <step.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                <p className="text-slate-600">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-16 bg-white">
        <div className="container px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Monthly Pass */}
            <Card className="border-2 border-primary shadow-2xl overflow-hidden relative scale-105 z-10">
              <div className="bg-primary text-white py-4 text-center font-bold tracking-widest uppercase text-sm">
                Introductory Offer
              </div>
              <CardContent className="p-8 text-center">
                <h3 className="text-2xl font-bold mb-2">Monthly Pass</h3>
                <div className="text-5xl font-display font-bold text-slate-900 mb-2">
                  ₹50
                  <span className="text-lg text-slate-500 font-normal">
                    /mo
                  </span>
                </div>
                <p className="text-slate-500 mb-8">Perfect for trial</p>

                <ul className="space-y-4 text-left mb-8">
                  {[
                    "50% Discount on all rides",
                    "Valid on all Bargahi partner buses",
                    "24/7 Support",
                    "Cashless payments",
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <div className="w-5 h-5 rounded-full bg-green-100 text-green-600 flex items-center justify-center flex-shrink-0">
                        <Check className="w-3 h-3" />
                      </div>
                      <span className="text-slate-700">{item}</span>
                    </li>
                  ))}
                </ul>

                <Button className="w-full h-12 text-lg font-bold shadow-lg shadow-primary/20 bg-primary hover:bg-primary/90">
                 <a href="https://www.bargahi.com" target="_blank" rel="noopener noreferrer">
                    Download App to Buy
                  </a>
                </Button>

                <div className="mt-4 flex justify-center">
                 <a href="https://www.bargahi.com" target="_blank" rel="noopener noreferrer">
                  <img
                    src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
                    alt="Get it on Google Play"
                    className="h-10 cursor-pointer hover:opacity-80 transition-opacity"
                  /></a>
                </div>
              </CardContent>
            </Card>

            {/* Quarterly Pass */}
            <Card className="border-2 border-primary shadow-2xl overflow-hidden relative scale-105 z-10">
              <div className="bg-primary text-white py-4 text-center font-bold tracking-widest uppercase text-sm">
                Most Popular
              </div>
              <CardContent className="p-8 text-center">
                <h3 className="text-2xl font-bold mb-2">Quarterly Pass</h3>
                <div className="text-5xl font-display font-bold text-slate-900 mb-2">
                  ₹100
                  <span className="text-lg text-slate-500 font-normal">
                    /3mo
                  </span>
                </div>
                <p className="text-slate-500 mb-8">Less than ₹1.20 per day</p>

                <ul className="space-y-4 text-left mb-8">
                  {[
                    "50% Discount on all rides",
                    "Valid on all Bargahi partner buses",
                    "Priority boarding",
                    "24/7 Support",
                    "Cashless payments",
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <div className="w-5 h-5 rounded-full bg-green-100 text-green-600 flex items-center justify-center flex-shrink-0">
                        <Check className="w-3 h-3" />
                      </div>
                      <span className="text-slate-700">{item}</span>
                    </li>
                  ))}
                </ul>

                <Button className="w-full h-12 text-lg font-bold shadow-lg shadow-primary/20 bg-primary hover:bg-primary/90">
                 <a href="https://www.bargahi.com" target="_blank" rel="noopener noreferrer">
                    Download App to Buy
                  </a>
                </Button>

                <div className="mt-4 flex justify-center">
                 <a href="https://www.bargahi.com" target="_blank" rel="noopener noreferrer">
                  <img
                    src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
                    alt="Get it on Google Play"
                    className="h-10 cursor-pointer hover:opacity-80 transition-opacity"
                  /></a>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16">
        <div className="container px-4 md:px-6 text-center">
          <h2 className="text-3xl font-display font-bold mb-12">
            Student Stories
          </h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {[
              {
                name: "Rahul Kumar",
                role: "College Student",
                text: "I save almost ₹500 every month on my commute to college. The QR scan is super fast!",
              },
              {
                name: "Priya Singh",
                role: "University Student",
                text: "Safe and convenient. I don't have to worry about carrying change anymore. Highly recommended.",
              },
            ].map((t, i) => (
              <div
                key={i}
                className="bg-white p-6 rounded-xl shadow-sm border text-left"
              >
                <div className="flex gap-1 text-accent mb-3">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <span key={s}>★</span>
                  ))}
                </div>
                <p className="text-slate-600 mb-4 italic">"{t.text}"</p>
                <div>
                  <div className="font-bold text-slate-900">{t.name}</div>
                  <div className="text-sm text-slate-500">{t.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
