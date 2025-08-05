const SkillsSection = () => {
  const frontendSkills = [
    { name: "HTML5", icon: "🌐" },
    { name: "CSS3", icon: "🎨" },
    { name: "React", icon: "⚛️" },
    { name: "JavaScript", icon: "📜" },
    { name: "TypeScript", icon: "📘" },
  ];

  const backendSkills = [
    { name: "C++", icon: "⚡" },
    { name: "Java", icon: "☕" },
    { name: "Node.js", icon: "🟢" },
    { name: "MySQL", icon: "📊" },
    { name: "Python", icon: "🐍" },
  ];

  const miscSkills = [
    { name: "GitHub", icon: "🐙" },
    { name: "VS Code", icon: "📝" },
    { name: "Netlify", icon: "🌱" },
    { name: "Git", icon: "📊" },
    { name: "AWS", icon: "☁️" },
  ];

  const SkillCategory = ({ title, skills }: { title: string; skills: typeof frontendSkills }) => (
    <div className="space-y-6">
      <h4 className="text-xl font-semibold text-center hero-text-gradient">{title}</h4>
      <div className="flex flex-wrap justify-center gap-4">
        {skills.map((skill, index) => (
          <div
            key={index}
            className="skill-icon card-glass rounded-xl p-4 w-24 h-24 flex flex-col items-center justify-center cursor-pointer group"
          >
            <div className="text-2xl mb-1 group-hover:scale-125 transition-transform duration-300">
              {skill.icon}
            </div>
            <span className="text-xs font-medium text-center leading-tight">
              {skill.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <section id="skills" className="py-20 relative">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Skills</h2>
          <p className="text-xl hero-text-gradient font-semibold mb-2">
            This is just about your efforts
          </p>
          <p className="text-muted-foreground italic">
            it's ok to don't remember everything, but the foundation must remain solid.
          </p>
        </div>

        <div className="space-y-16">
          <SkillCategory title="Frontend Skills" skills={frontendSkills} />
          <SkillCategory title="Backend Skills" skills={backendSkills} />
          <SkillCategory title="Miscellaneous Skills" skills={miscSkills} />
        </div>

        {/* Decorative Elements */}
        <div className="absolute top-10 right-10 w-32 h-32 bg-primary/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-10 left-10 w-24 h-24 bg-accent/10 rounded-full blur-2xl animate-pulse" />
      </div>
    </section>
  );
};

export default SkillsSection;