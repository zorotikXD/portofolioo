import { ExternalLink } from "lucide-react";
import { Button } from "./ui/button";

const ProjectsSection = () => {
  const projects = [
    {
      title: "E-Commerce Platform",
      description: "Full-stack MERN application with payment integration",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=300&fit=crop",
      liveUrl: "#",
      codeUrl: "#"
    },
    {
      title: "Task Management App",
      description: "React-based productivity app with real-time updates",
      image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400&h=300&fit=crop",
      liveUrl: "#",
      codeUrl: "#"
    },
    {
      title: "Weather Dashboard",
      description: "Interactive weather app using external APIs",
      image: "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?w=400&h=300&fit=crop",
      liveUrl: "#",
      codeUrl: "#"
    },
    {
      title: "Social Media App",
      description: "Full-featured social platform with real-time chat",
      image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=400&h=300&fit=crop",
      liveUrl: "#",
      codeUrl: "#"
    },
    {
      title: "Portfolio Website",
      description: "Responsive portfolio built with React and Tailwind",
      image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=400&h=300&fit=crop",
      liveUrl: "#",
      codeUrl: "#"
    },
    {
      title: "Coming Soon",
      description: "Exciting new project in development",
      image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=400&h=300&fit=crop",
      liveUrl: "#",
      codeUrl: "#"
    }
  ];

  return (
    <section id="projects" className="py-20 relative">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Projects</h2>
          <p className="text-xl hero-text-gradient font-semibold mb-2">
            Build your thoughts using code
          </p>
          <p className="text-muted-foreground italic">
            Mastery comes from living the experience and excelling in execution.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="project-card card-glass rounded-2xl overflow-hidden group"
            >
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-hero opacity-0 group-hover:opacity-40 transition-opacity duration-300" />
              </div>
              
              <div className="p-6 space-y-4">
                <h3 className="text-xl font-semibold group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {project.description}
                </p>
                
                <div className="flex gap-3">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="flex-1 group-hover:border-primary group-hover:text-primary transition-colors"
                  >
                    <ExternalLink className="mr-2 h-4 w-4" />
                    Live
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="flex-1 group-hover:border-accent group-hover:text-accent transition-colors"
                  >
                    Code
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;