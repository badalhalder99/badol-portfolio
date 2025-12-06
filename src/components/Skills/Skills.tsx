import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiJavascript,
  SiTailwindcss,
  SiBootstrap,
  SiHtml5,
  SiCss3,
  SiRedux,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiMysql,
  SiGit,
  SiGithub,
  SiFigma
} from 'react-icons/si';
import { HiSparkles, HiLightningBolt } from 'react-icons/hi';
import { FiCode } from 'react-icons/fi';
import { usePortfolio } from '../../context/PortfolioContext';

const Skills = () => {
  const { data } = usePortfolio();

  const skillIcons: { [key: string]: React.JSX.Element } = {
    'React.js': <SiReact className="w-8 h-8" />,
    'Next.js': <SiNextdotjs className="w-8 h-8" />,
    'TypeScript': <SiTypescript className="w-8 h-8" />,
    'JavaScript': <SiJavascript className="w-8 h-8" />,
    'Tailwind CSS': <SiTailwindcss className="w-8 h-8" />,
    'Bootstrap': <SiBootstrap className="w-8 h-8" />,
    'HTML5': <SiHtml5 className="w-8 h-8" />,
    'CSS3': <SiCss3 className="w-8 h-8" />,
    'Redux': <SiRedux className="w-8 h-8" />,
    'Node.js': <SiNodedotjs className="w-8 h-8" />,
    'Express.js': <SiExpress className="w-8 h-8" />,
    'MongoDB': <SiMongodb className="w-8 h-8" />,
    'MySQL': <SiMysql className="w-8 h-8" />,
    'Git': <SiGit className="w-8 h-8" />,
    'GitHub': <SiGithub className="w-8 h-8" />,
    'Figma': <SiFigma className="w-8 h-8" />,
  };

  const categories = {
    frontend: {
      title: 'Frontend Development',
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'bg-blue-50',
    },
    backend: {
      title: 'Backend Development',
      color: 'from-green-500 to-emerald-500',
      bgColor: 'bg-green-50',
    },
    tools: {
      title: 'Tools & Technologies',
      color: 'from-purple-500 to-pink-500',
      bgColor: 'bg-purple-50',
    },
  };

  const groupedSkills = {
    frontend: data.skills.filter((s) => s.category === 'frontend'),
    backend: data.skills.filter((s) => s.category === 'backend'),
    tools: data.skills.filter((s) => s.category === 'tools'),
  };

  return (
    <section id="skills" className="section-padding bg-white relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute top-10 right-20 w-80 h-80 bg-primary-200 rounded-full blur-3xl opacity-20 animate-pulse"></div>
      <div className="absolute bottom-10 left-20 w-96 h-96 bg-accent-lavender rounded-full blur-3xl opacity-15 animate-pulse" style={{ animationDelay: '1s' }}></div>

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 animate-slide-up">
          <div className="inline-flex items-center justify-center mb-4">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-primary-500 to-accent-purple rounded-full blur-xl opacity-50 animate-pulse"></div>
              <div className="relative bg-gradient-to-br from-primary-500 to-accent-purple p-4 rounded-2xl shadow-lg transform hover:scale-110 hover:-rotate-6 transition-all duration-300">
                <FiCode className="w-8 h-8 text-white" />
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center gap-3 mb-4">
            <HiLightningBolt className="w-6 h-6 text-primary-500 animate-bounce" />
            <h2 className="text-4xl lg:text-5xl font-display font-bold text-dark-900">
              Skills & <span className="gradient-text">Technologies</span>
            </h2>
            <HiSparkles className="w-6 h-6 text-primary-500 animate-pulse" />
          </div>

          <div className="flex items-center justify-center gap-2">
            <div className="h-1 w-12 bg-gradient-to-r from-transparent to-primary-500 rounded-full animate-pulse"></div>
            <div className="h-1.5 w-24 bg-gradient-to-r from-primary-500 via-accent-purple to-primary-500 rounded-full"></div>
            <div className="h-1 w-12 bg-gradient-to-l from-transparent to-primary-500 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
          </div>

          <p className="mt-6 text-lg text-dark-600 max-w-2xl mx-auto">
            Technologies and tools I use to bring ideas to life
          </p>
        </div>

        {/* Skills Grid */}
        <div className="space-y-12">
          {Object.entries(groupedSkills).map(([category, skills]) => (
            <div key={category}>
              <div className="mb-8">
                <h3 className="text-2xl font-display font-bold text-dark-900 mb-2">
                  {categories[category as keyof typeof categories].title}
                </h3>
                <div
                  className={`h-1 w-32 bg-gradient-to-r ${
                    categories[category as keyof typeof categories].color
                  } rounded-full`}
                ></div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
                {skills.map((skill, index) => (
                  <div
                    key={skill.name}
                    className="group animate-scale-in"
                    style={{ animationDelay: `${index * 0.05}s` }}
                  >
                    <div
                      className={`card p-6 ${
                        categories[category as keyof typeof categories].bgColor
                      } hover:bg-gradient-to-br ${
                        categories[category as keyof typeof categories].color
                      } hover:text-white`}
                    >
                      <div className="flex flex-col items-center space-y-3">
                        <div className="text-primary-600 group-hover:text-white transition-colors group-hover:scale-110 transform duration-300">
                          {skillIcons[skill.name] || (
                            <div className="w-8 h-8 bg-primary-200 rounded-full flex items-center justify-center font-bold">
                              {skill.name.charAt(0)}
                            </div>
                          )}
                        </div>
                        <span className="text-sm font-semibold text-center text-dark-800 group-hover:text-white transition-colors">
                          {skill.name}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-16 text-center">
          <div className="inline-block bg-gradient-to-r from-primary-50 to-primary-100 rounded-2xl p-8 shadow-lg">
            <p className="text-lg text-dark-700 mb-4">
              <span className="font-bold text-primary-600">Always Learning:</span> Currently
              exploring backend technologies and expanding my full-stack capabilities
            </p>
            <div className="flex justify-center gap-4 text-sm text-dark-600">
              <span className="px-4 py-2 bg-white rounded-full shadow">Node.js</span>
              <span className="px-4 py-2 bg-white rounded-full shadow">Express.js</span>
              <span className="px-4 py-2 bg-white rounded-full shadow">MongoDB</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
