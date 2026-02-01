import { useUser } from "@/hooks/use-auth";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BarChart3, Bus, Wallet } from "lucide-react";
import { useLocation } from "wouter";

export default function BusOwnerPortal() {
  const { data: user, isLoading } = useUser();
  const [, setLocation] = useLocation();

  if (isLoading) return <div className="p-8">Loading...</div>;

  if (!user || user.role !== "bus_owner") {
    setLocation("/login");
    return null;
  }

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <header className="mb-8 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-display font-bold text-slate-900">Owner Dashboard</h1>
            <p className="text-slate-600">Welcome back, {user.name}</p>
          </div>
          <Button variant="outline">Settings</Button>
        </header>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-slate-500">Weekly Earnings</CardTitle>
              <Wallet className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">₹12,450</div>
              <p className="text-xs text-green-600 font-medium">+15% from last week</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-slate-500">Total Trips</CardTitle>
              <Bus className="h-4 w-4 text-blue-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">48</div>
              <p className="text-xs text-slate-500">This month</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-slate-500">Active Students</CardTitle>
              <BarChart3 className="h-4 w-4 text-accent" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">342</div>
              <p className="text-xs text-slate-500">Scanned this week</p>
            </CardContent>
          </Card>
        </div>

        {/* Content Area */}
        <div className="grid md:grid-cols-2 gap-6">
          <Card className="col-span-1">
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[1,2,3].map((i) => (
                  <div key={i} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg border">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-green-100 text-green-700 flex items-center justify-center font-bold text-xs">
                        PAY
                      </div>
                      <div>
                        <p className="font-medium text-sm">Payout Processed</p>
                        <p className="text-xs text-slate-500">Today, 10:00 AM</p>
                      </div>
                    </div>
                    <span className="font-bold text-sm">₹4,200</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="col-span-1 bg-primary/5 border-primary/20">
            <CardHeader>
              <CardTitle className="text-primary">Bus Status</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />
                <span className="font-medium text-slate-700">Active & Verified</span>
              </div>
              <p className="text-sm text-slate-600 mb-4">
                Your bus (DL 01 AB 1234) is currently active on the platform. Branding kit status: <span className="font-bold">Delivered</span>.
              </p>
              <Button variant="outline" className="w-full">View Bus Details</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
