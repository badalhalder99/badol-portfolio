import { FiGithub, FiLinkedin, FiMail, FiDownload } from 'react-icons/fi';
import { SiMedium } from 'react-icons/si';
import { HiSparkles, HiCode, HiLightningBolt } from 'react-icons/hi';
import { usePortfolio } from '../../context/PortfolioContext';

const Hero = () => {
  const { data } = usePortfolio();

  const socialLinks = [
    {
      icon: <FiGithub className="w-5 h-5" />,
      url: data.contact.github,
      label: 'GitHub',
    },
    {
      icon: <FiLinkedin className="w-5 h-5" />,
      url: data.contact.linkedin,
      label: 'LinkedIn',
    },
    {
      icon: <SiMedium className="w-5 h-5" />,
      url: 'https://medium.com/@badalchandrahalder99',
      label: 'Medium',
    },
    {
      icon: <FiMail className="w-5 h-5" />,
      url: `mailto:${data.contact.email}`,
      label: 'Email',
    },
  ];

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 bg-gradient-mesh"
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="blur-blob w-96 h-96 bg-primary-400 top-10 -left-20 animate-float"></div>
        <div className="blur-blob w-80 h-80 bg-accent-lavender top-1/3 -right-20 animate-float" style={{ animationDelay: '1s' }}></div>
        <div className="blur-blob w-64 h-64 bg-accent-light bottom-20 left-1/3 animate-float" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="container-custom section-padding relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8 animate-slide-up">
            <div className="space-y-6">
              <div className="inline-flex items-center space-x-2">
                <span className="relative inline-flex items-center gap-2 text-primary-600 font-semibold text-lg bg-gradient-to-r from-primary-100 to-accent-background px-6 py-3 rounded-full shadow-lg">
                  <HiSparkles className="w-5 h-5 animate-pulse" />
                  <span>Hello, I'm</span>
                </span>
              </div>

              <h1 className="text-5xl lg:text-7xl font-display font-bold text-dark-900 leading-tight">
                {data.name.split(' ')[0]}{' '}
                <span className="gradient-text animate-gradient-x">{data.name.split(' ')[1]}</span>
              </h1>

              <div className="flex items-center space-x-0">
                <h2 className="text-2xl lg:text-3xl text-dark-700 font-medium font-display">
                  {data.title}
                </h2>
              </div>

              <p className="text-lg text-dark-600 leading-relaxed max-w-xl">
                {data.about}
              </p>
            </div>

            {/* Social Links */}
            <div className="flex flex-wrap gap-4">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500 to-accent-purple text-white transition-all duration-500 transform hover:scale-110 hover:rotate-6 shadow-lg hover:shadow-2xl overflow-hidden"
                  aria-label={link.label}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-accent-lavender to-accent-light opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <span className="relative z-10">{link.icon}</span>
                </a>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4">
              <button
                onClick={scrollToContact}
                className="btn-primary flex items-center space-x-2 shadow-xl"
              >
                <span>Get In Touch</span>
                <FiMail className="w-5 h-5" />
              </button>
              <a
                href={data.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline flex items-center space-x-2"
              >
                <span>View Resume</span>
                <FiDownload className="w-5 h-5" />
              </a>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8">
              {[
                { value: '3+', label: 'Years Experience', icon: HiLightningBolt, delay: '0s' },
                { value: `15+`, label: 'Projects Done', icon: HiCode, delay: '0.1s' },
                { value: `${data.blogs.length}+`, label: 'Blog Articles', icon: HiSparkles, delay: '0.2s' },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="relative group animate-scale-in"
                  style={{ animationDelay: stat.delay }}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-primary-500/20 to-accent-purple/20 rounded-xl blur-xl group-hover:blur-2xl transition-all duration-500"></div>
                  <div className="relative bg-white/80 backdrop-blur-sm p-4 rounded-xl border border-primary-200 group-hover:border-primary-400 transition-all duration-500">
                    <stat.icon className="w-6 h-6 text-primary-500 mb-2" />
                    <h3 className="text-3xl font-bold bg-gradient-to-r from-primary-600 to-accent-purple bg-clip-text text-transparent">
                      {stat.value}
                    </h3>
                    <p className="text-dark-600 text-sm font-medium">{stat.label}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Content - Profile Image with Enhanced Design */}
          <div className="relative animate-scale-in lg:animate-fade-in">
            <div className="relative z-10">
              {/* Main Image Container */}
              <div className="relative w-full max-w-lg mx-auto aspect-square">
                {/* Outer Rotating Gradient Border */}
                <div className="absolute inset-0 rounded-full animate-spin-slow">
                  <div className="absolute inset-0 bg-gradient-to-r from-primary-500 via-accent-purple to-accent-lavender rounded-full blur-2xl opacity-75"></div>
                </div>

                {/* Middle Rotating Ring */}
                <div className="absolute inset-4 rounded-full animate-spin-slow" style={{ animationDuration: '12s', animationDirection: 'reverse' }}>
                  <div className="absolute inset-0 bg-gradient-to-l from-accent-lavender via-accent-light to-primary-400 rounded-full blur-xl opacity-60"></div>
                </div>

                {/* Image with Float Animation */}
                <div className="relative rounded-full overflow-hidden shadow-2xl ring-4 ring-white/50 animate-float">
                  <img
                    src={data.profileImage}
                    alt={data.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary-900/20 to-transparent"></div>
                </div>

                {/* Decorative Floating Elements */}
                <div className="absolute -top-8 -right-8 w-32 h-32 bg-gradient-to-br from-primary-400 to-accent-purple rounded-full blur-3xl opacity-60 animate-pulse"></div>
                <div className="absolute -bottom-8 -left-8 w-40 h-40 bg-gradient-to-br from-accent-lavender to-accent-light rounded-full blur-3xl opacity-40 animate-pulse" style={{ animationDelay: '1s' }}></div>
              </div>
            </div>

            {/* Floating Badge */}
            <div className="absolute top-10 -left-4 bg-white rounded-2xl shadow-2xl p-4 animate-float hidden md:block border-2 border-primary-200">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-emerald-500 rounded-xl flex items-center justify-center">
                  <span className="text-2xl">✨</span>
                </div>
                <div>
                  <p className="text-xs text-dark-500 font-medium">Available for</p>
                  <p className="font-bold text-dark-900">Freelance Work</p>
                </div>
              </div>
            </div>

            {/* Another Floating Badge */}
            <div className="absolute bottom-10 -right-4 bg-gradient-to-br from-primary-500 to-accent-purple text-white rounded-2xl shadow-2xl p-4 animate-bounce-slow hidden lg:block">
              <div className="text-center">
                <p className="text-3xl font-bold">{data.experiences.length}</p>
                <p className="text-sm font-medium">Companies</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
