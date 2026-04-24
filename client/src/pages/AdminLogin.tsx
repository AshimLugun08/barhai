import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { useLogin, useUser } from "@/hooks/use-auth";
import { useLocation } from "wouter";
import { useState, useEffect } from "react";
import { Shield, KeyRound } from "lucide-react";

export default function AdminLogin() {
  const [, setLocation] = useLocation();
  const { mutate: login, isPending } = useLogin();
  const userQuery = useUser();

  const [adminEmail, setAdminEmail] = useState("");
  const [adminPass, setAdminPass] = useState("");

  useEffect(() => {
    if (userQuery.data && userQuery.data.role === "admin") {
      setLocation("/admin");
    }
  }, [userQuery.data, setLocation]);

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
          <h1 className="font-display font-bold text-3xl text-primary mb-2">Admin Login</h1>
          <p className="text-slate-600">Secure access for staff only</p>
        </div>

        <div className="flex justify-center">
          <Card className="border-t-4 border-t-slate-800 shadow-lg w-full">
            <CardHeader>
              <CardTitle>Admin Access</CardTitle>
              <CardDescription>Please enter your credentials</CardDescription>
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
        </div>
      </div>
    </div>
  );
}
