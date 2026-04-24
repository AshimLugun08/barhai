import { Link, useLocation } from "wouter";
import { useUser, useLogout } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, LogOut, User, Smartphone } from "lucide-react"; // ✅ Smartphone icon import
import logo from "@assets/logo.png";
import { useState } from "react";

export function Header() {
  const [location] = useLocation();
  const { data: user } = useUser();
  const { mutate: logout } = useLogout();
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { label: "Home", path: "/" },
    { label: "Students", path: "/students" },
    { label: "Bus Owners", path: "/owners" },
    { label: "About Us", path: "/about" },
    { label: "Contact", path: "/contact" },
  ];

  return (
    <header className="fixed top-0 left-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <img src={logo} alt="Bargahi Logo" className="h-14 w-auto object-contain" />
          <span className="hidden md:inline-block font-display text-2xl font-bold text-primary">
            Bargahi
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6">
          {navItems.map((item) => (
            <Link 
              key={item.path} 
              href={item.path}
              className={`text-sm font-medium transition-colors hover:text-primary ${
                location === item.path ? "text-primary" : "text-muted-foreground"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-4">
          {user ? (
            <div className="flex items-center gap-4">
              <Link href={user.role === 'admin' ? '/admin' : '/portal'}>
                <Button variant="ghost" className="gap-2">
                  <User className="h-4 w-4" />
                  Dashboard
                </Button>
              </Link>
              <Button variant="outline" size="sm" onClick={() => logout()}>
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            </div>
          ) : (
            <>
              {/* ✅ Download App First with Icon */}
              <a 
  href="/download/app.apk" 
  target="_blank" 
  rel="noopener noreferrer"
>
  <Button 
    className="relative font-semibold gap-2 px-4 py-2 
               rounded-lg bg-gradient-to-r from-primary to-indigo-600 
               text-white shadow-[0_3px_0_0_rgba(0,0,0,0.3)] 
               hover:translate-y-[1px] hover:shadow-[0_2px_0_0_rgba(0,0,0,0.3)] 
               active:translate-y-[2px] active:shadow-[0_0px_0_0_rgba(0,0,0,0.3)] 
               transition-all duration-200 ease-out text-sm
               hover:brightness-110 hover:shadow-lg hover:shadow-indigo-400/50"
  >
    <Smartphone className="h-4 w-4" />
    Download App Now
    {/* Glow layer */}
    <span className="absolute inset-0 rounded-lg bg-indigo-500/20 blur-md opacity-0 hover:opacity-100 transition-opacity duration-300"></span>
  </Button>
</a>

              <Link href="/login">
                <Button className="font-semibold shadow-lg shadow-primary/20">
                  Login
                </Button>
              </Link>
            </>
          )}
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden">
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <div className="flex flex-col gap-6 mt-6">
                <Link href="/" onClick={() => setIsOpen(false)} className="flex items-center gap-2">
                  <img src={logo} alt="Bargahi" className="h-8 w-auto" />
                  <span className="font-display font-bold text-lg text-primary">Bargahi</span>
                </Link>
                <nav className="flex flex-col gap-4">
                  {navItems.map((item) => (
                    <Link
                      key={item.path}
                      href={item.path}
                      onClick={() => setIsOpen(false)}
                      className={`text-lg font-medium transition-colors ${
                        location === item.path ? "text-primary" : "text-foreground/80"
                      }`}
                    >
                      {item.label}
                    </Link>
                  ))}
                </nav>
                <div className="mt-4 pt-4 border-t">
                  {user ? (
                    <div className="flex flex-col gap-3">
                      <Link href={user.role === 'admin' ? '/admin' : '/portal'} onClick={() => setIsOpen(false)}>
                        <Button className="w-full justify-start" variant="ghost">
                          <User className="h-4 w-4 mr-2" />
                          Dashboard
                        </Button>
                      </Link>
                      <Button variant="destructive" className="w-full" onClick={() => { logout(); setIsOpen(false); }}>
                        Logout
                      </Button>
                    </div>
                  ) : (
                    <div className="flex flex-col gap-3">
                      {/* ✅ Mobile Download App First with Icon */}
                      <a href="/download/app.apk" target="_blank" rel="noopener noreferrer" onClick={() => setIsOpen(false)}>
                        <Button className="w-full gap-2">
                          <Smartphone className="h-4 w-4" />
                          Download App
                        </Button>
                      </a>
                      <Link href="/login" onClick={() => setIsOpen(false)}>
                        <Button className="w-full">Login</Button>
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
