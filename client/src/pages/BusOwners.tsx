import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { useCreateBusRegistration } from "@/hooks/use-registrations";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertBusRegistrationSchema } from "@shared/routes";
import { z } from "zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp, Users, Wallet, CheckCircle } from "lucide-react";

export default function BusOwners() {
  const { mutate, isPending } = useCreateBusRegistration();

  const form = useForm({
    resolver: zodResolver(insertBusRegistrationSchema),
    defaultValues: {
      ownerName: "",
      mobileNumber: "",
      busNumber: "",
      routeInfo: "",
    },
  });

  function onSubmit(values: z.infer<typeof insertBusRegistrationSchema>) {
    mutate(values, {
      onSuccess: () => form.reset(),
    });
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero */}
      <section className="bg-slate-900 text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/10 pointer-events-none" />
        <div className="container px-4 md:px-6 text-center relative z-10">
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-6 text-white">
            Grow Your Business with{" "}
            <span className="text-primary">Bargahi Partner</span>
          </h1>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto mb-8">
            Join the network of trusted bus operators. Guaranteed payments, more
            students, zero hassle.
          </p>
          <Button
            size="lg"
            className="bg-primary hover:bg-primary/90 text-white font-bold h-14 px-8"
            onClick={() =>
              document
                .getElementById("register-form")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            Register Your Bus
          </Button>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-12 md:py-20">
        <div className="container px-4 md:px-6">
          <div className="grid lg:grid-cols-12 gap-10 md:gap-16 items-start">
            <div className="lg:col-span-5 py-4">
              <h2 className="text-3xl font-display font-bold text-slate-900 mb-8">
                Why Partner With Us?
              </h2>
              <div className="space-y-8">
                {[
                  {
                    icon: Wallet,
                    title: "Weekly Settlements",
                    desc: "Get 90% of your earnings deposited directly to your bank account every week. We take only 10% commission.",
                  },
                  {
                    icon: Users,
                    title: "Consistent Ridership",
                    desc: "Access thousands of students who prefer Bargahi buses for their daily commute.",
                  },
                  {
                    icon: TrendingUp,
                    title: "Digital Branding",
                    desc: "Get a free branding kit for your bus and digital tools to track your earnings in real-time.",
                  },
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-4">
                    <div className="w-12 h-12 rounded-xl bg-white border shadow-sm flex items-center justify-center text-primary flex-shrink-0">
                      <item.icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                      <p className="text-slate-600">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div id="register-form" className="lg:col-span-7 w-full">
              <Card className="shadow-2xl border-t-4 border-t-primary overflow-hidden">
                <CardHeader className="pb-4 px-4 md:px-6 text-center">
                  <CardTitle className="text-2xl font-bold">
                    Bus Malik Portal Signup
                  </CardTitle>
                  <p className="text-slate-500">
                    Register through our official form
                  </p>
                </CardHeader>
                <CardContent className="px-3 md:px-6 pb-6">
                  <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 md:p-4 mb-6">
                    <h4 className="font-bold text-amber-900 mb-2 flex items-center gap-2 text-sm md:text-base">
                      <CheckCircle className="w-4 h-4 shrink-0" /> Important: Keep documents ready
                    </h4>
                    <ul className="grid grid-cols-2 gap-x-2 gap-y-1 text-xs md:text-sm text-amber-800">
                      <li className="flex items-center gap-1.5">✓ Aadhaar Card</li>
                      <li className="flex items-center gap-1.5">✓ Bus Permit</li>
                      <li className="flex items-center gap-1.5">✓ Insurance</li>
                      <li className="flex items-center gap-1.5">✓ Conductor</li>
                      <li className="flex items-center gap-1.5">✓ Bus Details</li>
                      <li className="flex items-center gap-1.5">✓ Bank Details</li>
                    </ul>
                  </div>
                  <div className="p-0 border rounded-md overflow-hidden bg-white">
                    <iframe
                      src="https://mobile-fang-69326147.figma.site"
                      width="100%"
                      className="h-[600px] md:h-[750px] lg:h-[850px]"
                      style={{ border: "none" }}
                      title="Signup Form"
                    />
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
