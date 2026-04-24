import { useUser } from "@/hooks/use-auth";
import { useBusRegistrations } from "@/hooks/use-registrations";
import { useLocation } from "wouter";
import { useState, useEffect } from "react";

export default function AdminPortal() {
  const { data: user, isLoading: userLoading } = useUser();
  const { data: registrations, isLoading: regLoading } = useBusRegistrations();
  const [, setLocation] = useLocation();

  // ✅ Hooks always at top-level
  const sections = [
    "Dashboard",
    "Approval Requests",
    "Owner Management",
    "Bus Management",
    "Conductor Management",
    "Student Management",
    "Payment & Settlement",
    "Fare&Route Management",
    "Compliance & Security",
    "Support & Analytics",
    "Reports & Analytics",
    "Profile& Settings",
  ];

  const [activeSection, setActiveSection] = useState(sections[0]);

  useEffect(() => {
    if (!userLoading) {
      if (user === null) {
        // User logged out, redirect to admin login
        setLocation("/admin-login");
      } else if (user && user.role !== "admin") {
        // Not an admin, redirect to main login
        setLocation("/login");
      }
    }
  }, [user, userLoading, setLocation]);

  // ✅ Guard clauses
  if (userLoading) {
    return <div className="p-8">Loading...</div>;
  }

  if (!user) {
    return null;
  }

  if (user.role !== "admin") {
    return null;
  }

  return (
    <div className="min-h-screen bg-slate-100 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-200 p-4">
        <nav className="space-y-2">
          {sections.map((sec) => (
            <button
              key={sec}
              onClick={() => setActiveSection(sec)}
              className={`w-full text-left px-3 py-2 rounded-md transition-colors ${
                sec === activeSection
                  ? "bg-primary text-white"
                  : "text-slate-700 hover:bg-primary/10 hover:text-primary"
              }`}
            >
              {sec}
            </button>
          ))}
        </nav>
      </aside>

      {/* Main content */}
      <main className="flex-grow p-8">
        <header className="mb-6">
          <h1 className="text-2xl font-display font-bold text-slate-900">
            {activeSection}
          </h1>
        </header>

        {/* Section content */}
        <section className="space-y-4">
          {activeSection === "Dashboard" && (
            <p className="text-slate-600">
              🛡️ Dashboard overview with stats cards, alerts, quick actions and graphs.
            </p>
          )}
          {activeSection === "Approval Requests" && (
            <p className="text-slate-600">
              Centralized list of pending owner, bus, conductor, student requests.
            </p>
          )}
          {activeSection === "Owner Management" && (
            <p className="text-slate-600">
              View and manage owners – profile, buses, KYC, actions.
            </p>
          )}
          {activeSection === "Bus Management" && (
            <p className="text-slate-600">
              Lists of buses, approvals, documents, expiry trackers.
            </p>
          )}
          {activeSection === "Conductor Management" && (
            <p className="text-slate-600">Manage conductors and verify details.</p>
          )}
          {activeSection === "Student Management" && (
            <p className="text-slate-600">Student profiles, passes and refunds.</p>
          )}
          {activeSection === "Payment & Settlement" && (
            <p className="text-slate-600">Escrow dashboard, settlement reports.</p>
          )}
          {activeSection === "Fare & Route Management" && (
            <p className="text-slate-600">Set fares, concessions and audit changes.</p>
          )}
          {activeSection === "Compliance & Security" && (
            <p className="text-slate-600">Track permits, insurance and fraud alerts.</p>
          )}
          {activeSection === "Support & Analytics" && (
            <p className="text-slate-600">
              Ticket management, communication and announcements.
            </p>
          )}
          {activeSection === "Reports & Analytics" && (
            <p className="text-slate-600">
              Ridership, revenue, district expansion and CSR reports.
            </p>
          )}
          {activeSection === "Profile& Settings" && (
            <p className="text-slate-600">
              Profile , setting ,password change .
            </p>
          )}
        </section>
      </main>
    </div>
  );
}
