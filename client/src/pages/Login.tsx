import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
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

  // State for Admin Login
  const [adminEmail, setAdminEmail] = useState("");
  const [adminPass, setAdminPass] = useState("");

  const handleOwnerLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!showOtp) {
      // Simulate sending OTP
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

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    login(
      { username: adminEmail, password: adminPass, type: "admin" },
      { onSuccess: () => setLocation("/admin") }
    );
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center bg-slate-50 p-4">
      <div className="w-full max-w-md py-4">
        <div className="text-center mb-6">
          <h1 className="font-display font-bold text-3xl text-primary mb-2">Welcome Back</h1>
          <p className="text-slate-600">Login to access your dashboard</p>
        </div>

        <Tabs defaultValue="owner" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-4">
            <TabsTrigger value="owner" className="flex items-center gap-2">
              <Bus className="w-4 h-4" /> Bus Owner
            </TabsTrigger>
            <TabsTrigger value="admin" className="flex items-center gap-2">
              <Shield className="w-4 h-4" /> Admin
            </TabsTrigger>
          </TabsList>

          <TabsContent value="owner">
            <Card className="border-t-4 border-t-primary shadow-lg">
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
                        placeholder="Enter 10 digit number" 
                        className="pl-9" 
                        value={ownerPhone}
                        onChange={(e) => setOwnerPhone(e.target.value)}
                        disabled={showOtp}
                        required
                      />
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

                  <Button type="submit" className="w-full bg-primary hover:bg-primary/90" disabled={isPending}>
                    {isPending ? "Verifying..." : showOtp ? "Verify & Login" : "Send OTP"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="admin">
            <Card className="border-t-4 border-t-slate-800 shadow-lg">
              <CardHeader>
                <CardTitle>Admin Access</CardTitle>
                <CardDescription>Secure login for staff only</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleAdminLogin} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input 
                      id="email" 
                      type="email" 
                      placeholder="admin@bargahi.com" 
                      value={adminEmail}
                      onChange={(e) => setAdminEmail(e.target.value)}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="password">Password</Label>
                    <div className="relative">
                      <KeyRound className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                      <Input 
                        id="password" 
                        type="password" 
                        className="pl-9" 
                        value={adminPass}
                        onChange={(e) => setAdminPass(e.target.value)}
                        required
                      />
                    </div>
                  </div>
                  <Button type="submit" className="w-full bg-slate-900 text-white hover:bg-slate-800" disabled={isPending}>
                    {isPending ? "Authenticating..." : "Login to Dashboard"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
