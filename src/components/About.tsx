import { Code, BookOpen, Zap, Heart } from "lucide-react";

const About = () => {
  const highlights = [
    {
      icon: Code,
      title: "Clean Code",
      description: "I prioritize writing maintainable, readable, and scalable code."
    },
    {
      icon: Zap,
      title: "Performance",
      description: "I optimize every project for speed and efficiency."
    },
    {
      icon: BookOpen,
      title: "Continuous Learning",
      description: "I keep growing by planning, building, and deploying independent projects from start to finish."
    },
    {
      icon: Heart,
      title: "User-Centric",
      description: "I design experiences that are intuitive and loved by users."
    }
  ];

  return (
    <section id="about" className="relative">
      <div className="section-container">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left content */}
          <div>
            <span className="text-primary text-sm font-semibold tracking-wider uppercase mb-4 block">
              About Me
            </span>
            <h2 className="section-title">
            Building complete web applications, from interface to API
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
              I am a self-taught Full-Stack Developer with a strong foundation in HTML, CSS, and JavaScript. I build applications with React and Next.js, and I have spent the past two years learning by designing, building, and shipping my own projects.
              </p>
              <p>
              On the frontend, I focus on clean, readable code and responsive, user-friendly interfaces built from reusable components. On the backend, I have worked with Next.js API routes, user authentication with Kinde, and Appwrite as a cloud backend and database.
              </p>
              <p>
              My projects connect to real data through third-party APIs such as TMDB, Open-Meteo, and DummyJSON, and they are deployed on Vercel and GitHub Pages. All of them are available on GitHub.
              </p>
              <p>
              I am currently seeking an entry-level or junior full-stack developer role where I can grow professionally, gain real-world experience, and contribute to a collaborative team.
              </p>
            </div>
          </div>

          {/* Right content - Highlights grid */}
          <div className="grid sm:grid-cols-2 gap-4">
            {highlights.map((item, index) => (
              <div 
                key={item.title}
                className="card-glass rounded-xl p-6 hover-lift group"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <item.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
