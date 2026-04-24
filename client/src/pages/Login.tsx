import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { useLogin } from "@/hooks/use-auth";
import { useLocation } from "wouter";
import { useState } from "react";
import { Bus, Shield, Phone, KeyRound } from "lucide-react";

export default function Login() {
  const [, setLocation] = useLocation();
  const { mutate: login, isPending } = useLogin();
  
  // State for Bus Owner Login
  const [ownerPhone, setOwnerPhone] = useState("");
  const [ownerOtp, setOwnerOtp] = useState("");
  const [showOtp, setShowOtp] = useState(false);

  const isMobileValid = /^\d{10}$/.test(ownerPhone);

  // State for Admin Login

  const handleOwnerLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!showOtp) {
      // require a valid 10-digit mobile before sending OTP
      if (!isMobileValid) return;
      setShowOtp(true);
      return;
    }
    // Simulate OTP verification and login
    // In a real app, this would verify OTP. Here we just use password field for simplicity in backend logic
    login(
      { username: ownerPhone, otp: ownerOtp, type: "bus_owner" },
      { onSuccess: () => setLocation("/portal") }
    );
  };


  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center bg-slate-50 p-4">
      <div className="w-full max-w-md py-4">
        <div className="text-center mb-6">
          <h1 className="font-display font-bold text-3xl text-primary mb-2">Welcome Back</h1>
          <p className="text-slate-600">Login to access your dashboard</p>
        </div>

        <div className="flex justify-center">
          <Card className="border-t-4 border-t-primary shadow-lg w-full max-w-md">
            <CardHeader>
              <CardTitle>Bus Owner Portal</CardTitle>
              <CardDescription>Login with your mobile number</CardDescription>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleOwnerLogin} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="phone">Mobile Number</Label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="Enter 10 digit number"
                        className="pl-9"
                        value={ownerPhone}
                        onChange={(e) => setOwnerPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                        inputMode="numeric"
                        maxLength={10}
                        title="Enter exactly 10 digits"
                        aria-invalid={!isMobileValid && ownerPhone.length > 0}
                        disabled={showOtp}
                        required
                      />
                      {ownerPhone.length > 0 && !isMobileValid && (
                        <p className="text-xs text-red-600 mt-1" role="alert">Please enter a valid 10-digit mobile number</p>
                      )}
                    </div>
                  </div>
                  
                  {showOtp && (
                    <div className="space-y-2 animate-in fade-in slide-in-from-top-2">
                      <Label htmlFor="otp">WhatsApp OTP</Label>
                      <Input 
                        id="otp" 
                        placeholder="Enter 4-digit code" 
                        value={ownerOtp}
                        onChange={(e) => setOwnerOtp(e.target.value)}
                        required
                      />
                      <p className="text-xs text-slate-500">OTP sent to your WhatsApp number</p>
                    </div>
                  )}

                  <Button type="submit" className="w-full bg-primary hover:bg-primary/90" disabled={isPending || (!showOtp && !isMobileValid)}>
                    {isPending ? "Verifying..." : showOtp ? "Verify & Login" : "Send OTP"}
                  </Button>
                </form>
                <p className="text-center text-sm text-slate-500 mt-4">
                  New here?{' '}
                  <button
                    onClick={() => {
                      setLocation("/owners");
                      // wait for navigation then scroll
                      setTimeout(() => {
                        document
                          .getElementById("register-form")
                          ?.scrollIntoView({ behavior: "smooth" });
                      }, 100);
                    }}
                    className="text-primary font-medium hover:underline"
                  >
                    Create an account
                  </button>
                </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
