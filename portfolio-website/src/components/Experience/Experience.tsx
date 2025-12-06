import { FiBriefcase, FiCalendar, FiMapPin } from 'react-icons/fi';
import { HiSparkles, HiTrendingUp } from 'react-icons/hi';
import { usePortfolio } from '../../context/PortfolioContext';

const Experience = () => {
  const { data } = usePortfolio();

  return (
    <section id="experience" className="section-padding bg-gradient-to-br from-primary-50 to-white relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary-300 rounded-full blur-3xl opacity-20 animate-float"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent-light rounded-full blur-3xl opacity-15 animate-float" style={{ animationDelay: '1.5s' }}></div>

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 animate-slide-up">
          <div className="inline-flex items-center justify-center mb-4">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-primary-500 to-accent-purple rounded-full blur-xl opacity-50 animate-pulse"></div>
              <div className="relative bg-gradient-to-br from-primary-500 to-accent-purple p-4 rounded-2xl shadow-lg transform hover:scale-110 hover:rotate-6 transition-all duration-300">
                <FiBriefcase className="w-8 h-8 text-white" />
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center gap-3 mb-4">
            <HiTrendingUp className="w-6 h-6 text-primary-500 animate-bounce" />
            <h2 className="text-4xl lg:text-5xl font-display font-bold text-dark-900">
              Work <span className="gradient-text">Experience</span>
            </h2>
            <HiSparkles className="w-6 h-6 text-primary-500 animate-pulse" />
          </div>

          <div className="flex items-center justify-center gap-2">
            <div className="h-1 w-12 bg-gradient-to-r from-transparent to-primary-500 rounded-full animate-pulse"></div>
            <div className="h-1.5 w-24 bg-gradient-to-r from-primary-500 via-accent-purple to-primary-500 rounded-full"></div>
            <div className="h-1 w-12 bg-gradient-to-l from-transparent to-primary-500 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
          </div>

          <p className="mt-6 text-lg text-dark-600 max-w-2xl mx-auto">
            My professional journey in frontend development
          </p>
        </div>

        {/* Experience Timeline */}
        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-primary-200 hidden md:block"></div>

            {/* Experience Items */}
            <div className="space-y-12">
              {data.experiences.map((exp, index) => (
                <div
                  key={exp.id}
                  className="relative animate-slide-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  {/* Timeline Dot */}
                  <div className="absolute left-8 -translate-x-1/2 w-4 h-4 bg-primary-600 rounded-full border-4 border-white shadow-lg hidden md:block"></div>

                  {/* Content Card */}
                  <div className="md:ml-20 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group">
                    <div className="p-8">
                      {/* Header */}
                      <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                        <div className="flex-1">
                          <h3 className="text-2xl font-bold text-dark-900 mb-2 group-hover:text-primary-600 transition-colors">
                            {exp.title}
                          </h3>
                          <div className="flex items-center space-x-2 text-primary-600 font-semibold mb-3">
                            <FiBriefcase className="w-5 h-5" />
                            <span>{exp.company}</span>
                          </div>
                        </div>
                      </div>

                      {/* Meta Info */}
                      <div className="flex flex-wrap gap-4 mb-6 text-sm text-dark-600">
                        <div className="flex items-center space-x-2">
                          <FiCalendar className="w-4 h-4 text-primary-500" />
                          <span>{exp.period}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <FiMapPin className="w-4 h-4 text-primary-500" />
                          <span>{exp.location}</span>
                        </div>
                      </div>

                      {/* Description */}
                      <ul className="space-y-3 mb-6">
                        {exp.description.map((desc, idx) => (
                          <li key={idx} className="flex items-start space-x-3 text-dark-700">
                            <span className="text-primary-600 mt-1.5 flex-shrink-0">▪</span>
                            <span>{desc}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Technologies */}
                      <div className="flex flex-wrap gap-2">
                        {exp.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-4 py-2 bg-primary-50 text-primary-700 rounded-full text-sm font-medium hover:bg-primary-100 transition-colors"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Decorative Border */}
                    <div className="h-1 bg-gradient-to-r from-primary-600 to-primary-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
