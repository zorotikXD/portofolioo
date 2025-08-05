import { Github, Linkedin, Twitter, Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t border-border/50 py-12">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-8 items-center">
          {/* Logo */}
          <div>
            <h3 className="text-2xl font-bold hero-text-gradient mb-2">Pratik Nath</h3>
            <p className="text-muted-foreground text-sm">
              Full Stack Developer passionate about creating amazing digital experiences.
            </p>
          </div>

          {/* Social Links */}
          <div className="flex justify-center space-x-6">
            <a 
              href="https://github.com/zorotikXD"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 bg-card rounded-full flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-all duration-300 hover:scale-110"
          >
            <Github className="h-5 w-5" />
          </a>
            <a 
              href="https://www.linkedin.com/in/pratiknathop/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 bg-card rounded-full flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-all duration-300 hover:scale-110"
            >
              <Linkedin className="h-5 w-5" />
            </a>
            <a 
              href="https://x.com/Prtk82052300"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 bg-card rounded-full flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-all duration-300 hover:scale-110"
            >
              <Twitter className="h-5 w-5" />
            </a>
            <a 
              href="mailto:pratiknath10@gmail.com"
              className="w-10 h-10 bg-card rounded-full flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-all duration-300 hover:scale-110"
          >
            <Mail className="h-5 w-5" />
          </a>
          </div>

          {/* Copyright */}
          <div className="text-center md:text-right">
            <p className="text-muted-foreground text-sm">
              © 2024 Pratik Nath. All rights reserved.
            </p>
            <p className="text-muted-foreground text-xs mt-1">
              Built with React & Tailwind CSS
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;