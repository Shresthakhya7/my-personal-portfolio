export default function Experience() {
  const experiences = [
    {
      title: 'Junior Frontend Developer (Remote)',
      company: 'Neputer Tech',
      year: 'Dec 2025 - Nov 2026',
      projects: 'Medhey, Kailash Journey, Orrog',
      description: 'Built responsive and user-friendly web interfaces for project-based requirements.'
    },
    {
      title: 'Frontend Developer Intern',
      company: 'Cognix Insights',
      year: '22nd Jun 2025 - 23rd Nov 2025',
      projects: 'CI - NAASA, CI - KIEC',
      description: 'Build scalable Next.js + TypeScript applications with modern UI components, GraphQL integration, and dynamic user-focused features in collaboration with cross-functional teams.',
    },
    {
      title: 'Python Developer Intern',
      company: 'Quickfox Consulting',
      year: '27th Sep 2024 - 27th Dec 2024',
      projects: 'QuickRPA',
      description: 'Contributed to the QuickRPA project by building a React.js download feature with Django-based role control, integrating it smoothly into existing workflows',
    },
    {
      title: 'Frontend Developer Intern',
      company: 'Beetech Solutions Pvt. Ltd.',
      year: '16th Jun 2024 - 16th Sep 2024',
      projects: 'VoCare',
      description: 'Built responsive web interfaces and customized WordPress sites, contributing to high-quality project deliveries.',
    },

  ];

  return (
    <section id="experience" className="pt-20 lg:pt-24 px-4 sm:px-6 lg:px-8 bg-primary/5 border-y border-primary/10">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8 md:mb-12 lg:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-2 md:mb-4">Experience</h2>
          <p className="text-base md:text-lg text-muted-foreground">My professional journey</p>
        </div>


        <div className="space-y-4 sm:space-y-5 lg:space-y-6">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="group relative min-w-0 p-4 sm:p-5 md:p-6 lg:p-8 rounded-xl bg-background border border-cyan-500/20 hover:border-cyan-500/50 transition-all duration-300 overflow-hidden"
            >
              {/* Left Accent */}
              <div className="absolute top-0 left-0 w-1 h-full bg-linear-to-b from-cyan-500 to-blue-500 group-hover:w-1.5 transition-all duration-300"></div>

              <div className="pl-3 sm:pl-4 md:pl-5">
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 sm:gap-4 mb-4">
                  <div className="min-w-0">
                    <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-cyan-400 group-hover:text-cyan-300 transition-colors break-words">
                      {exp.title}
                    </h3>

                    <p className="text-base sm:text-lg text-foreground mt-1 break-words">
                      {exp.company}
                    </p>
                  </div>

                  <span className="text-xs sm:text-sm text-muted-foreground font-semibold shrink-0">
                    {exp.year}
                  </span>
                </div>

                {/* Projects */}
                {exp.projects && (
                  <p className="text-sm sm:text-base text-muted-foreground mb-2 break-words">
                    <span className="font-semibold text-foreground">Worked On:</span>{" "}
                    {exp.projects}
                  </p>
                )}

                {/* Description */}
                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed break-words">
                  {exp.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
