import { Link } from "wouter";
import { Facebook, Instagram, Twitter, MessageCircle, Linkedin } from "lucide-react";
import logo from "@assets/logo.png";

export function Footer() {
  return (
    <footer className="bg-slate-900 text-white pt-16 pb-8">
      <div className="container px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <img src={logo} alt="Bargahi" className="h-14 w-auto bg-white rounded p-1" />
              <span className="font-display text-2xl font-bold">Bargahi</span>
            </div>
            <p className="text-slate-400 text-sm max-w-xs">
              Trusted Student Travel Partner. Making daily commutes affordable, safe, and efficient for everyone.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display font-bold text-lg mb-4 text-primary">Quick Links</h3>
            <ul className="space-y-2 text-slate-400">
              <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link href="/students" className="hover:text-white transition-colors">Student Pass</Link></li>
              <li><Link href="/owners" className="hover:text-white transition-colors">Bus Owners</Link></li>
              <li><Link href="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="/admin-login" className="hover:text-white transition-colors">Admin Login</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-display font-bold text-lg mb-4 text-primary">Support</h3>
            <ul className="space-y-2 text-slate-400">
              <li><Link href="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
              <li><Link href="/faq" className="hover:text-white transition-colors">FAQs</Link></li>
              <li><Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-white transition-colors">Terms & Conditions</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display font-bold text-lg mb-4 text-primary">Connect</h3>
            <p className="text-slate-400 text-sm mb-2">support@bargahi.com</p>
            <p className="text-slate-400 text-xs mb-4">Satna, Madhya Pradesh, India</p>
            <div className="flex gap-4">
              <a href="https://www.facebook.com/bargahipass" target="_blank" rel="noopener noreferrer" className="bg-white/10 p-2 rounded-full hover:bg-primary hover:text-white transition-all">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="https://www.instagram.com/bargahipass" target="_blank" rel="noopener noreferrer" className="bg-white/10 p-2 rounded-full hover:bg-primary hover:text-white transition-all">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="https://x.com/Bargahipass" target="_blank" rel="noopener noreferrer" className="bg-white/10 p-2 rounded-full hover:bg-primary hover:text-white transition-all">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="https://www.linkedin.com/company/bargahipass" target="_blank" rel="noopener noreferrer" className="bg-white/10 p-2 rounded-full hover:bg-primary hover:text-white transition-all">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href="https://wa.me/917459836736" target="_blank" rel="noopener noreferrer" className="bg-white/10 p-2 rounded-full hover:bg-green-500 hover:text-white transition-all">
                <MessageCircle className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-sm">
            © {new Date().getFullYear()} Bargahi Services Pvt. Ltd. All rights reserved.
          </p>
          <p className="font-display font-bold text-slate-300 tracking-wider text-sm">
            BARGAHI – NEXT STEP TOGETHER
          </p>
        </div>
      </div>
    </footer>
  );
}
