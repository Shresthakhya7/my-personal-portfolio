
export default function Education() {
  const education = [
    {
      school: 'Bhaktapur Multiple Campus',
      degree: 'BSc. CSIT',
      institute: 'Tribhuvan University',
      year: 'Passed Year: 2023',
      description: 'Percentage: 80.90%',
    },
    {
      school: 'Khwopa Secondary School',
      degree: '10+2',
      institute: 'NEB',
      year: 'Passed Year: 2019',
      description: 'CGPA: 3.24',
    },
  ];

  return (
    <section
      id="education"
      className="scroll-mt-20 pt-16 sm:pt-20 lg:pt-24 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8 sm:mb-10 lg:mb-14">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-2 sm:mb-3">
            Education
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-muted-foreground">
            My academic background
          </p>
        </div>

        <div className="space-y-4 sm:space-y-5 lg:space-y-6">
          {education.map((edu, index) => (
            <div
              key={index}
              className="group relative min-w-0 p-4 sm:p-5 md:p-6 lg:p-8 rounded-xl bg-primary/10 border border-cyan-500/20 hover:border-cyan-500/50 transition-all duration-300 hover:bg-primary/20"
            >
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 sm:gap-4 mb-4">
                <div className="min-w-0">
                  <h3 className="text-xl sm:text-2xl font-bold text-cyan-400 group-hover:text-cyan-300 transition-colors break-words">
                    {edu.degree}
                  </h3>

                  <p className="text-base sm:text-lg text-foreground mt-1 sm:mt-2 break-words">
                    {edu.school}
                  </p>

                  <p className="text-sm sm:text-base text-muted-foreground mt-1">
                    {edu.institute}
                  </p>
                </div>

                <span className="inline-flex w-fit max-w-full px-3 sm:px-4 py-2 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs sm:text-sm font-semibold">
                  {edu.year}
                </span>
              </div>

              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                {edu.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
