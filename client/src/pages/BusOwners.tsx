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
            Grow Your Business with <span className="text-primary-foreground bg-primary px-2 rounded">Bargahi Partner</span>
          </h1>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto mb-8">
            Join the network of trusted bus operators. Guaranteed payments, more students, zero hassle.
          </p>
          <Button 
            size="lg" 
            className="bg-primary hover:bg-primary/90 text-white font-bold h-14 px-8"
            onClick={() => document.getElementById('register-form')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Register Your Bus
          </Button>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 container px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl font-display font-bold text-slate-900 mb-6">Why Partner With Us?</h2>
            <div className="space-y-8">
              {[
                {
                  icon: Wallet,
                  title: "Weekly Settlements",
                  desc: "Get 90% of your earnings deposited directly to your bank account every week. We take only 10% commission."
                },
                {
                  icon: Users,
                  title: "Consistent Ridership",
                  desc: "Access thousands of students who prefer Bargahi buses for their daily commute."
                },
                {
                  icon: TrendingUp,
                  title: "Digital Branding",
                  desc: "Get a free branding kit for your bus and digital tools to track your earnings in real-time."
                }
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

          <div id="register-form">
            <Card className="shadow-2xl border-t-4 border-t-primary">
              <CardHeader>
                <CardTitle className="text-2xl font-bold text-center">Bus Malik Portal Signup</CardTitle>
                <p className="text-center text-slate-500">Fill in the details to register your vehicle</p>
              </CardHeader>
              <CardContent>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                    <FormField
                      control={form.control}
                      name="ownerName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Owner Name</FormLabel>
                          <FormControl>
                            <Input placeholder="Enter your full name" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="mobileNumber"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Mobile Number</FormLabel>
                          <FormControl>
                            <Input placeholder="10-digit mobile number" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="busNumber"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Bus Number</FormLabel>
                          <FormControl>
                            <Input placeholder="e.g. DL 01 AB 1234" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="routeInfo"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Route Information</FormLabel>
                          <FormControl>
                            <Textarea placeholder="Describe your usual route (Start to End)" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <Button type="submit" className="w-full bg-primary hover:bg-primary/90" size="lg" disabled={isPending}>
                      {isPending ? "Submitting..." : "Submit Registration"}
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
