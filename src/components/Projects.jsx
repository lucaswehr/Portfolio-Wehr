import { portfolioData } from '../data/portfolio';

export default function Projects() {
  return (
    <section id="projects" className="py-24 border-t border-gray-200">
      <div className="max-w-4xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-gray-900 mb-16">Projects</h2>
        
        <div className="space-y-8">
          {portfolioData.projects.map((project) => (
            <article
              key={project.id}
              className={project.featured
                ? "p-6 sm:p-8 bg-gray-100 border border-gray-200"
                : "pb-8 border-b border-gray-200 last:border-0"}
            >
              <div className="flex flex-col sm:flex-row gap-6 sm:gap-8">
                <div className="hidden sm:flex items-center justify-center flex-shrink-0 w-40 h-40">
                  {project.isImage ? (
                    <div 
                      className="sprite-animation"
                      style={{ backgroundImage: `url(${project.image})` }}
                    />
                  ) : (
                    <div className="text-5xl text-gray-300">{project.image}</div>
                  )}
                </div>
                <div className="flex-1">
                  {project.featured && (
                    <p className="text-xs font-semibold uppercase tracking-wide text-gray-500 mb-2">Featured project</p>
                  )}
                  <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 mb-3">
                    <h3 className={`font-bold text-gray-900 ${project.featured ? "text-3xl" : "text-2xl"}`}>{project.title}</h3>
                    {project.period && <span className="text-sm text-gray-500">{project.period}</span>}
                  </div>
                  {project.subtitle && <p className="font-medium text-gray-700 mb-4">{project.subtitle}</p>}
                  <p className="text-gray-700 mb-6 leading-relaxed">
                    {Array.isArray(project.description)
                      ? project.description.map((part, index) => part.bold
                        ? <strong key={index} className="font-semibold text-gray-900">{part.text}</strong>
                        : part.text)
                      : project.description}
                  </p>

                  {project.bullets && (
                    <ul className="list-disc pl-5 mb-6 space-y-2 text-gray-700 leading-relaxed">
                      {project.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  )}

                  {project.highlights && (
                    <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
                      {project.highlights.map((highlight) => (
                        <li key={highlight} className="border-l-2 border-gray-900 pl-3 py-1 text-sm font-semibold text-gray-900">
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  )}
                  
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.technologies.map((tech) => (
                      <span key={tech} className="text-xs bg-gray-200 text-gray-700 px-2.5 py-1 font-medium hover:scale-110 transition hover:bg-gray-300">
                        {tech}
                      </span>
                    ))}
                  </div>
                  
                  {(project.link || project.github) && (
                    <div className="flex gap-4 flex-wrap">
                      {project.link && (
                        <a href={project.link} className="text-gray-900 hover:text-gray-600 transition font-medium underline underline-offset-2 hover:no-underline">
                          View Project
                        </a>
                      )}
                      {project.github && (
                        <a href={project.github} className="text-gray-900 hover:text-gray-600 transition font-medium underline underline-offset-2 hover:no-underline">
                          Source Code
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
