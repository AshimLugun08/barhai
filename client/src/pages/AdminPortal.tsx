import { useUser } from "@/hooks/use-auth";
import { useBusRegistrations } from "@/hooks/use-registrations";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useLocation } from "wouter";

export default function AdminPortal() {
  const { data: user, isLoading: userLoading } = useUser();
  const { data: registrations, isLoading: regLoading } = useBusRegistrations();
  const [, setLocation] = useLocation();

  if (userLoading) return <div className="p-8">Loading...</div>;

  if (!user || user.role !== "admin") {
    setLocation("/login");
    return null;
  }

  return (
    <div className="min-h-screen bg-slate-100 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="mb-8">
          <h1 className="text-3xl font-display font-bold text-slate-900">Admin Console</h1>
          <p className="text-slate-600">Manage bus registrations and system status</p>
        </header>

        <Card>
          <CardHeader>
            <CardTitle>Bus Registrations</CardTitle>
          </CardHeader>
          <CardContent>
            {regLoading ? (
              <div>Loading registrations...</div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Owner Name</TableHead>
                    <TableHead>Mobile</TableHead>
                    <TableHead>Bus Number</TableHead>
                    <TableHead>Route</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {registrations?.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={6} className="text-center py-8 text-slate-500">
                        No registrations found.
                      </TableCell>
                    </TableRow>
                  ) : (
                    registrations?.map((reg) => (
                      <TableRow key={reg.id}>
                        <TableCell className="font-medium">{reg.ownerName}</TableCell>
                        <TableCell>{reg.mobileNumber}</TableCell>
                        <TableCell>{reg.busNumber}</TableCell>
                        <TableCell className="max-w-xs truncate" title={reg.routeInfo}>
                          {reg.routeInfo}
                        </TableCell>
                        <TableCell>
                          <Badge variant={
                            reg.status === 'approved' ? 'default' : 
                            reg.status === 'rejected' ? 'destructive' : 'secondary'
                          }>
                            {reg.status}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            <Button size="sm" variant="outline" className="text-green-600 hover:text-green-700 hover:bg-green-50">
                              Approve
                            </Button>
                            <Button size="sm" variant="outline" className="text-red-600 hover:text-red-700 hover:bg-red-50">
                              Reject
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
