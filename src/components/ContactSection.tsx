import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Mail, MessageCircle, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import profilePhoto from "@/assets/profile-photo.jpg";

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Thank You!",
      description: "Your message has been sent successfully. Please check your email.",
    });
    setFormData({ name: "", email: "", message: "" });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <section id="contact" className="py-20 relative">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Contact or Feedback</h2>
          <p className="text-xl hero-text-gradient font-semibold mb-2">
            let's get in touch
          </p>
          <p className="text-muted-foreground">
            Hire me or wanna give me some feedback.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Contact Info */}
          <div className="space-y-8">
            {/* Gmail */}
            <div className="card-glass rounded-2xl p-6 flex items-center space-x-4 group hover:glow-primary transition-all duration-300">
              <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center">
                <Mail className="h-8 w-8 text-primary" />
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-1">Gmail</h3>
                <a href="mailto:pratiknath10@gmail.com" target="_blank" rel="noopener noreferrer">
                  <Button variant="link" className="p-0 h-auto text-primary">
                    Click for mail
                  </Button>
                </a>
              </div>
            </div>

            {/* WhatsApp */}
            <div className="card-glass rounded-2xl p-6 flex items-center space-x-4 group hover:glow-accent transition-all duration-300">
              <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center">
                <MessageCircle className="h-8 w-8 text-accent" />
            </div>
          <div>
            <h3 className="text-lg font-semibold mb-1">WhatsApp</h3>
            <a href="https://wa.me/+918050650354" target="_blank" rel="noopener noreferrer">
              <Button variant="link" className="p-0 h-auto text-accent">
                Tap for msg
              </Button>
            </a>
          </div>
        </div>

            {/* Developer Info */}
            <div className="card-glass rounded-2xl p-6">
              <h3 className="text-lg font-semibold mb-4 text-center">Developer</h3>
              <div className="flex items-center space-x-4">
                <img 
                  src={profilePhoto} 
                  alt="Pratik Nath"
                  className="w-16 h-16 rounded-full object-cover"
                />
                <div>
                  <h4 className="font-semibold">Pratik Nath</h4>
                  <p className="text-muted-foreground text-sm">Full Stack Developer</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="card-glass rounded-2xl p-8">
            <h3 className="text-2xl font-bold mb-6 hero-text-gradient text-center">
              Your Feedback
            </h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Input
                  name="name"
                  placeholder="Name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="bg-background/50 border-border/50"
                />
              </div>
              
              <div>
                <Input
                  name="email"
                  type="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="bg-background/50 border-border/50"
                />
              </div>
              
              <div>
                <Textarea
                  name="message"
                  placeholder="Message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="bg-background/50 border-border/50 resize-none"
                />
              </div>
              
              <Button 
                type="submit" 
                className="w-full glow-primary"
                size="lg"
              >
                <Send className="mr-2 h-5 w-5" />
                Send Message
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;