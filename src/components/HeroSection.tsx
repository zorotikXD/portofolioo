import { Button } from "./ui/button";
import { Download } from "lucide-react";
import heroPortrait from "@/assets/hero-portrait.jpg";

const HeroSection = () => {
  return (
    <section id="home" className="min-h-screen flex items-center relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10" />
      <div className="absolute inset-0" style={{
        backgroundImage: `radial-gradient(circle at 20% 50%, hsl(271 100% 65% / 0.1) 0%, transparent 50%),
                          radial-gradient(circle at 80% 20%, hsl(142 76% 36% / 0.1) 0%, transparent 50%),
                          radial-gradient(circle at 40% 80%, hsl(271 100% 65% / 0.05) 0%, transparent 50%)`
      }} />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight">
                Find Joy In{" "}
                <span className="hero-text-gradient">Defending</span>
                <br />
                Rather Than Taking It Easy.
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl">
                Full Stack Developer with hands-on experience in building
                scaleable applications.
              </p>
              <p className="text-sm text-muted-foreground">
                It is a pleasure to have you visit my site. visitors count{" "}
                <span className="text-primary font-semibold">2136</span>.
              </p>
            </div>
            
            <a href="Pratik.Resumee (1).pdf" download>
              <Button size="lg" className="group glow-primary animate-pulse-glow">
                <Download className="mr-2 h-5 w-5 group-hover:animate-bounce" />
                Download Resume
              </Button>
            </a>
          </div>
          
          {/* Hero Image */}
          <div className="relative">
            <div className="relative animate-float">
              <img 
                src={heroPortrait} 
                alt="Pratik Nath - Software Developer"
                className="w-full max-w-lg mx-auto rounded-2xl"
              />
              <div className="absolute inset-0 bg-gradient-hero opacity-20 rounded-2xl" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;