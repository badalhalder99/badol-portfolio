import { FiGithub, FiLinkedin, FiMail, FiHeart, FiArrowUp, FiMapPin } from 'react-icons/fi';
import { SiMedium } from 'react-icons/si';
import { usePortfolio } from '../../context/PortfolioContext';

const Footer = () => {
  const { data } = usePortfolio();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const quickLinks = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'experience', label: 'Experience' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'blog', label: 'Blog' },
    { id: 'contact', label: 'Contact' },
  ];

  const socialLinks = [
    { icon: <FiGithub className="w-5 h-5" />, url: data.contact.github, label: 'GitHub' },
    { icon: <FiLinkedin className="w-5 h-5" />, url: data.contact.linkedin, label: 'LinkedIn' },
    { icon: <SiMedium className="w-5 h-5" />, url: 'https://medium.com/@badalchandrahalder99', label: 'Medium' },
    { icon: <FiMail className="w-5 h-5" />, url: `mailto:${data.contact.email}`, label: 'Email' },
  ];

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <footer className="bg-dark-900 text-white relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary-500 rounded-full blur-3xl opacity-10 animate-float"></div>
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-accent-purple rounded-full blur-3xl opacity-10 animate-float" style={{ animationDelay: '1.5s' }}></div>
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-accent-lavender rounded-full blur-3xl opacity-5 animate-pulse"></div>
      </div>

      {/* Main Footer Content */}
      <div className="container-custom section-padding relative z-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* About Section */}
          <div className="lg:col-span-2 animate-slide-up">
            <div className="flex items-center space-x-3 mb-4 group">
              <div className="w-12 h-12 rounded-full overflow-hidden ring-2 ring-primary-500 group-hover:ring-4 transition-all duration-300 animate-float">
                <img
                  src={data.profileImage}
                  alt={data.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h3 className="text-xl font-bold bg-gradient-to-r from-white to-primary-300 bg-clip-text text-transparent">{data.name}</h3>
                <p className="text-dark-400 text-sm">{data.title}</p>
              </div>
            </div>
            <p className="text-dark-300 leading-relaxed mb-6 max-w-md">
              {data.about}
            </p>
            <div className="flex gap-3">
              {socialLinks.map((link, index) => (
                <a
                  key={link.label}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg bg-gradient-to-br from-dark-800 to-dark-700 hover:from-primary-600 hover:to-primary-700 flex items-center justify-center transition-all duration-300 transform hover:scale-110 hover:-rotate-6 shadow-lg hover:shadow-primary-500/50 animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                  aria-label={link.label}
                >
                  {link.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="animate-slide-up" style={{ animationDelay: '0.1s' }}>
            <h4 className="text-lg font-bold mb-4 bg-gradient-to-r from-white to-primary-300 bg-clip-text text-transparent">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <li key={link.id} className="animate-fade-in" style={{ animationDelay: `${0.2 + index * 0.05}s` }}>
                  <button
                    onClick={() => scrollToSection(link.id)}
                    className="text-dark-300 hover:text-primary-400 transition-all duration-300 inline-flex items-center group"
                  >
                    <span className="w-0 h-0.5 bg-primary-400 group-hover:w-4 transition-all duration-300 mr-0 group-hover:mr-2"></span>
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <h4 className="text-lg font-bold mb-4 bg-gradient-to-r from-white to-primary-300 bg-clip-text text-transparent">Contact</h4>
            <ul className="space-y-3 text-dark-300">
              <li className="animate-fade-in" style={{ animationDelay: '0.3s' }}>
                <a
                  href={`mailto:${data.contact.email}`}
                  className="hover:text-primary-400 transition-all duration-300 break-all inline-flex items-center group"
                >
                  <FiMail className="w-4 h-4 mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                  {data.contact.email}
                </a>
              </li>
              <li className="animate-fade-in" style={{ animationDelay: '0.35s' }}>
                <a
                  href={`tel:${data.contact.phone}`}
                  className="hover:text-primary-400 transition-all duration-300 inline-flex items-center group"
                >
                  <FiMail className="w-4 h-4 mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                  {data.contact.phone}
                </a>
              </li>
              <li className="animate-fade-in inline-flex items-center" style={{ animationDelay: '0.4s' }}>
                <FiMapPin className="w-4 h-4 mr-2 text-primary-400" />
                {data.contact.location}
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-dark-700 to-transparent mb-8 animate-glow"></div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 animate-fade-in" style={{ animationDelay: '0.5s' }}>
          <div className="text-dark-400 text-sm text-center md:text-left">
            <p className="flex items-center justify-center md:justify-start gap-2">
              © {new Date().getFullYear()} {data.name}. Made with{' '}
              <FiHeart className="text-red-500 inline animate-pulse" /> using React & Tailwind CSS
            </p>
          </div>

          <div className="text-dark-400 text-sm">
            <p className="bg-gradient-to-r from-dark-400 to-primary-300 bg-clip-text text-transparent">Designed & Developed by {data.name}</p>
          </div>
        </div>
      </div>

      {/* Scroll to Top Button */}
      <button
        onClick={scrollToTop}
        className="fixed bottom-8 right-8 w-12 h-12 bg-gradient-to-br from-primary-600 to-primary-700 hover:from-primary-500 hover:to-primary-600 text-white rounded-full shadow-lg hover:shadow-primary-500/50 flex items-center justify-center transition-all duration-300 transform hover:scale-110 hover:-rotate-12 z-40 animate-bounce-slow group"
        aria-label="Scroll to top"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-primary-400 to-accent-purple rounded-full blur-lg opacity-0 group-hover:opacity-75 transition-opacity duration-300 animate-pulse"></div>
        <FiArrowUp className="w-6 h-6 relative z-10 group-hover:animate-bounce" />
      </button>
    </footer>
  );
};

export default Footer;
