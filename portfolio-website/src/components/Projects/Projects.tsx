import { FiExternalLink, FiGithub, FiFolder } from 'react-icons/fi';
import { HiSparkles, HiStar } from 'react-icons/hi';
import { usePortfolio } from '../../context/PortfolioContext';

const Projects = () => {
  const { data } = usePortfolio();

  return (
    <section id="projects" className="section-padding bg-gradient-to-br from-dark-50 to-white relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute top-0 left-10 w-96 h-96 bg-primary-300 rounded-full blur-3xl opacity-20 animate-float"></div>
      <div className="absolute bottom-0 right-10 w-80 h-80 bg-accent-light rounded-full blur-3xl opacity-15 animate-float" style={{ animationDelay: '1.5s' }}></div>

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 animate-slide-up">
          <div className="inline-flex items-center justify-center mb-4">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-primary-500 to-accent-purple rounded-full blur-xl opacity-50 animate-pulse"></div>
              <div className="relative bg-gradient-to-br from-primary-500 to-accent-purple p-4 rounded-2xl shadow-lg transform hover:scale-110 hover:rotate-12 transition-all duration-300">
                <FiFolder className="w-8 h-8 text-white" />
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center gap-3 mb-4">
            <HiStar className="w-6 h-6 text-primary-500 animate-spin-slow" />
            <h2 className="text-4xl lg:text-5xl font-display font-bold text-dark-900">
              Featured <span className="gradient-text">Projects</span>
            </h2>
            <HiSparkles className="w-6 h-6 text-primary-500 animate-pulse" />
          </div>

          <div className="flex items-center justify-center gap-2">
            <div className="h-1 w-12 bg-gradient-to-r from-transparent to-primary-500 rounded-full animate-pulse"></div>
            <div className="h-1.5 w-24 bg-gradient-to-r from-primary-500 via-accent-purple to-primary-500 rounded-full"></div>
            <div className="h-1 w-12 bg-gradient-to-l from-transparent to-primary-500 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
          </div>

          <p className="mt-6 text-lg text-dark-600 max-w-2xl mx-auto">
            A selection of projects I've worked on
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {data.projects.map((project, index) => (
            <div
              key={project.id}
              className="card overflow-hidden group animate-scale-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Project Image/Placeholder */}
              <div className="relative h-48 bg-gradient-to-br from-primary-400 to-primary-600 overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-white text-6xl font-bold opacity-20">
                    {project.title.charAt(0)}
                  </div>
                </div>
                {/* Overlay */}
                <div className="absolute inset-0 bg-dark-900/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-4">
                  {project.liveUrl && project.liveUrl !== '#' && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-12 h-12 bg-white rounded-full flex items-center justify-center hover:bg-primary-600 hover:text-white transition-colors transform hover:scale-110"
                      aria-label="View Live Project"
                    >
                      <FiExternalLink className="w-6 h-6" />
                    </a>
                  )}
                  {project.githubUrl && project.githubUrl !== '#' && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-12 h-12 bg-white rounded-full flex items-center justify-center hover:bg-primary-600 hover:text-white transition-colors transform hover:scale-110"
                      aria-label="View GitHub Repository"
                    >
                      <FiGithub className="w-6 h-6" />
                    </a>
                  )}
                </div>
              </div>

              {/* Project Info */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-dark-900 mb-3 group-hover:text-primary-600 transition-colors">
                  {project.title}
                </h3>
                <p className="text-dark-600 mb-4 line-clamp-3">{project.description}</p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2">
                  {project.technologies.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-primary-50 text-primary-700 rounded-full text-xs font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 3 && (
                    <span className="px-3 py-1 bg-dark-100 text-dark-700 rounded-full text-xs font-medium">
                      +{project.technologies.length - 3} more
                    </span>
                  )}
                </div>
              </div>

              {/* Bottom Border */}
              <div className="h-1 bg-gradient-to-r from-primary-600 to-primary-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
            </div>
          ))}
        </div>

        {/* View More */}
        <div className="text-center mt-12">
          <a
            href={data.contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2 btn-outline"
          >
            <FiGithub className="w-5 h-5" />
            <span>View More on GitHub</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;
