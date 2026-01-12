import { Phone, Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-background py-12 px-6 md:px-12 lg:px-24">
      {/* Top border accent */}
      <div className="h-px bg-gradient-to-r from-transparent via-border to-transparent mb-12" />
      
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          {/* Logo / Brand */}
          <div className="text-center md:text-left">
            <h3 className="font-display text-2xl font-semibold mb-2">
              Sony <span className="text-gradient">Showcase</span>
            </h3>
            <p className="text-muted-foreground text-sm">
              Experience professional imaging excellence.
            </p>
          </div>
          
          {/* Contact Info */}
          <div className="flex flex-col sm:flex-row items-center gap-6 text-sm">
            <a 
              href="tel:0694784176" 
              className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors duration-300"
            >
              <Phone className="w-4 h-4" />
              <span>0694784176</span>
            </a>
            
            <a 
              href="mailto:sberechou@gmail.com" 
              className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors duration-300"
            >
              <Mail className="w-4 h-4" />
              <span>sberechou@gmail.com</span>
            </a>
          </div>
        </div>
        
        {/* Copyright */}
        <div className="mt-12 pt-8 border-t border-border/50 text-center">
          <p className="text-muted-foreground text-sm">
            © 2026 Sony Showcase. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
