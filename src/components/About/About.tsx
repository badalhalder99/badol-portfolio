import { FiMapPin, FiPhone, FiMail, FiUser } from 'react-icons/fi';
import { HiSparkles } from 'react-icons/hi';
import { usePortfolio } from '../../context/PortfolioContext';

const About = () => {
  const { data } = usePortfolio();

  return (
    <section id="about" className="section-padding bg-white relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-primary-200 rounded-full blur-3xl opacity-20 animate-pulse"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-accent-lavender rounded-full blur-3xl opacity-15 animate-pulse" style={{ animationDelay: '1s' }}></div>

      <div className="container-custom relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16 animate-slide-up">
            <div className="inline-flex items-center justify-center mb-4">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-primary-500 to-accent-purple rounded-full blur-xl opacity-50 animate-pulse"></div>
                <div className="relative bg-gradient-to-br from-primary-500 to-accent-purple p-4 rounded-2xl shadow-lg transform hover:scale-110 transition-transform duration-300">
                  <FiUser className="w-8 h-8 text-white" />
                </div>
              </div>
            </div>

            <div className="flex items-center justify-center gap-3 mb-4">
              <HiSparkles className="w-6 h-6 text-primary-500 animate-pulse" />
              <h2 className="text-4xl lg:text-5xl font-display font-bold text-dark-900">
                About <span className="gradient-text">Me</span>
              </h2>
              <HiSparkles className="w-6 h-6 text-primary-500 animate-pulse" style={{ animationDelay: '0.5s' }} />
            </div>

            <div className="flex items-center justify-center gap-2">
              <div className="h-1 w-12 bg-gradient-to-r from-transparent to-primary-500 rounded-full animate-pulse"></div>
              <div className="h-1.5 w-24 bg-gradient-to-r from-primary-500 via-accent-purple to-primary-500 rounded-full"></div>
              <div className="h-1 w-12 bg-gradient-to-l from-transparent to-primary-500 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
            </div>

            <p className="mt-4 text-dark-600 max-w-2xl mx-auto">Get to know more about my journey and expertise</p>
          </div>

          {/* Content */}
          <div className="space-y-8">
            <div className="bg-gradient-to-br from-primary-50 to-white p-8 rounded-2xl shadow-lg">
              <p className="text-lg text-dark-700 leading-relaxed mb-6">
                {data.about}
              </p>
              <p className="text-lg text-dark-700 leading-relaxed">
                With over 3 years of experience in frontend development, I specialize in
                building modern, scalable web applications using React, Next.js, TypeScript,
                and Tailwind CSS. I'm passionate about creating intuitive user interfaces
                and writing clean, maintainable code.
              </p>
            </div>

            {/* Contact Info */}
            <div className="grid md:grid-cols-3 gap-6">
              <div className="flex items-center space-x-4 p-6 bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <FiMapPin className="w-6 h-6 text-primary-600" />
                </div>
                <div>
                  <p className="text-sm text-dark-500 font-medium">Location</p>
                  <p className="text-dark-800 font-semibold">{data.contact.location}</p>
                </div>
              </div>

              <div className="flex items-center space-x-4 p-6 bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <FiPhone className="w-6 h-6 text-primary-600" />
                </div>
                <div>
                  <p className="text-sm text-dark-500 font-medium">Phone</p>
                  <a
                    href={`tel:${data.contact.phone}`}
                    className="text-dark-800 font-semibold hover:text-primary-600 transition-colors"
                  >
                    {data.contact.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-center space-x-4 p-6 bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <FiMail className="w-6 h-6 text-primary-600" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm text-dark-500 font-medium">Email</p>
                  <a
                    href={`mailto:${data.contact.email}`}
                    className="text-dark-800 font-semibold hover:text-primary-600 transition-colors truncate block"
                  >
                    {data.contact.email}
                  </a>
                </div>
              </div>
            </div>

            {/* Education */}
            <div className="mt-12">
              <h3 className="text-2xl font-display font-bold text-dark-900 mb-6">
                Education & Training
              </h3>
              <div className="space-y-4">
                {data.education.map((edu) => (
                  <div
                    key={edu.id}
                    className="p-6 bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 border-l-4 border-primary-600"
                  >
                    <h4 className="text-lg font-semibold text-dark-800 mb-2">
                      {edu.degree}
                    </h4>
                    <p className="text-primary-600 font-medium mb-1">
                      {edu.institution}
                    </p>
                    <div className="flex justify-between items-center text-sm text-dark-600">
                      <span>{edu.period}</span>
                      {edu.cgpa && <span className="font-semibold">CGPA: {edu.cgpa}</span>}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
