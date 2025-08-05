import aboutCodeBg from "@/assets/about-code-bg.jpg";
import profilePhoto from "@/assets/profile-photo.jpg";

const AboutSection = () => {
  return (
    <section id="about" className="py-20 relative overflow-hidden">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">About</h2>
          <h3 className="text-2xl md:text-3xl hero-text-gradient font-semibold mb-4">
            Passionate Software Developer
          </h3>
          <p className="text-lg text-muted-foreground italic">
            Just Love Your Work Your Work Will Live Your Dream .
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-6">
            <div className="card-glass rounded-2xl p-8 relative overflow-hidden">
              <div 
                className="absolute inset-0 opacity-10"
                style={{
                  backgroundImage: `url(${aboutCodeBg})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center'
                }}
              />
              <div className="relative z-10">
                <h4 className="text-2xl font-bold mb-6 hero-text-gradient">About</h4>
                <div className="space-y-4 text-foreground/90 leading-relaxed">
                  <p>
                    I'm a software developer who enjoys building intelligent and practical solutions
                    using modern technologies. With over 3 years of focused learning and hands-on experience, 
                    I specialize in Python, Java, and full-stack development. I've worked on real-world projects in AI/ML,
                    computer vision, and stock forecasting, and contributed to scalable systems using tools like Spring Boot, 
                    Streamlit, and MySQL. My background in robotics and data-driven applications reflects my passion for 
                    solving real-world problems through efficient, clean code.
                  </p>
                  <p>
                    I enjoy challenging myself on platforms like LeetCode and HackerRank,
                    constantly improving my problem-solving skills. I've also worked on exciting
                    projects, from creating a live stock trading platform to building IoT
                    solutions during hackathons.
                  </p>
                  <p>
                    For me, technology isn't just about writing code—it's about creating tools
                    that make life easier, solving problems, and turning ideas into reality. I'm
                    curious, passionate, and always eager to learn and grow.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Profile Image */}
          <div className="relative">
            <div className="relative group">
              <img 
                src={profilePhoto} 
                alt="Pratik Nath"
                className="w-full max-w-md mx-auto rounded-2xl shadow-2xl transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-hero opacity-0 group-hover:opacity-20 rounded-2xl transition-opacity duration-500" />
              <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-primary/20 rounded-full blur-2xl animate-pulse" />
              <div className="absolute -top-4 -left-4 w-24 h-24 bg-accent/20 rounded-full blur-xl animate-pulse" />
            </div>
            
            <div className="text-center mt-8">
              <h5 className="text-xl font-semibold">Pratik Nath</h5>
              <p className="text-muted-foreground">Software Developer</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;