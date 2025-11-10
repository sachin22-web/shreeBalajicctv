import { Link } from "react-router-dom";
import { Shield, Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Shield className="w-6 h-6" />
              <span className="font-bold text-lg">Shri Balaji CCTV</span>
            </div>
            <p className="text-sm text-primary-foreground/80 mb-3">
              Shri Balaji CCTV - Your trusted partner for complete CCTV and security solutions in Rohtak. Authorized dealer for HIKVISION, CP PLUS, and more.
            </p>
            <p className="text-sm text-primary-foreground/80 mb-2 font-semibold">
              Main Office: Babra Mohalla near Mata Darwaja, Babra Chowk near Old Sabji Mandi, Rohtak, Haryana 124001
            </p>
            <p className="text-sm text-primary-foreground/80">
              Branch Office: Mandir Wali Gali, Kharanti Chowk near Choubsi Hotel, Meham
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/products" className="hover:text-secondary transition-colors">Products</Link></li>
              <li><Link to="/installation" className="hover:text-secondary transition-colors">Installation</Link></li>
              <li><Link to="/services" className="hover:text-secondary transition-colors">Services</Link></li>
              <li><Link to="/about" className="hover:text-secondary transition-colors">About Us</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Support</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/contact" className="hover:text-secondary transition-colors">Contact Us</Link></li>
              <li><Link to="/blog" className="hover:text-secondary transition-colors">Blog</Link></li>
              <li><Link to="/gallery" className="hover:text-secondary transition-colors">Gallery</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Contact Info</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <Phone className="w-4 h-4 mt-1 flex-shrink-0" />
                <div>
                  <div>098127 27859</div>
                  <div className="text-primary-foreground/70">Jaideep: 9728457254</div>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="w-4 h-4 mt-1 flex-shrink-0" />
                <span>shribalajicctvcamera@gmail.com</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-1 flex-shrink-0" />
                <span>Babra Mohalla near Mata Darwaja, Rohtak | Kharanti Chowk, Meham</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center text-sm text-primary-foreground/60">
          <p>&copy; 2025 Shri Balaji CCTV - Leading CCTV Camera Dealer in Rohtak. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
