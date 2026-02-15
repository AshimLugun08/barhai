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
                <CardContent className="px-2 md:px-4 pb-6">
                  <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 md:p-5 mb-6">
                    <h4 className="font-bold text-amber-900 mb-3 flex items-center gap-2 text-base md:text-lg">
                      <CheckCircle className="w-5 h-5 shrink-0" /> Important:
                      Complete these 5 Steps
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-3">
                      <div className="flex items-start gap-2 text-amber-800">
                        <span className="font-bold bg-amber-200 w-6 h-6 rounded-full flex items-center justify-center shrink-0 text-xs">
                          1
                        </span>
                        <p className="text-sm">
                          <strong>Aadhaar & Personal Details:</strong>
                        </p>
                      </div>
                      <div className="flex items-start gap-2 text-amber-800">
                        <span className="font-bold bg-amber-200 w-6 h-6 rounded-full flex items-center justify-center shrink-0 text-xs">
                          2
                        </span>
                        <p className="text-sm">
                          <strong>Bus & Permit Details:</strong>{" "}
                        </p>
                      </div>
                      <div className="flex items-start gap-2 text-amber-800">
                        <span className="font-bold bg-amber-200 w-6 h-6 rounded-full flex items-center justify-center shrink-0 text-xs">
                          3
                        </span>
                        <p className="text-sm">
                          <strong>Bank Account Info:</strong>{" "}
                        </p>
                      </div>
                      <div className="flex items-start gap-2 text-amber-800">
                        <span className="font-bold bg-amber-200 w-6 h-6 rounded-full flex items-center justify-center shrink-0 text-xs">
                          4
                        </span>
                        <p className="text-sm">
                          <strong>Conductor Details:</strong>{" "}
                        </p>
                      </div>
                      <div className="flex items-start gap-2 text-amber-800">
                        <span className="font-bold bg-amber-200 w-6 h-6 rounded-full flex items-center justify-center shrink-0 text-xs">
                          5
                        </span>
                        <p className="text-sm">
                          <strong>Route Information:</strong>{" "}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="p-0 border rounded-md overflow-hidden bg-white relative">
                    {/* Container for responsive iframe scaling */}
                    <div className="w-full h-[700px] md:h-[900px] lg:h-[1000px] overflow-auto">
                      <iframe
                        src="https://mobile-fang-69326147.figma.site"
                        width="100%"
                        height="100%"
                        className="min-w-full"
                        style={{ border: "none" }}
                        title="Signup Form"
                      />
                    </div>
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
