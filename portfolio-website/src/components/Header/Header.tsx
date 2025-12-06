import { HiMenu, HiX } from 'react-icons/hi';
import { usePortfolio } from '../../context/PortfolioContext';

const Header = () => {
  const { data, activeSection, setActiveSection, isMenuOpen, setIsMenuOpen } = usePortfolio();
//   const [scrolled, setScrolled] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'experience', label: 'Experience' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'blog', label: 'Blog' },
    { id: 'contact', label: 'Contact' },
  ];

//   useEffect(() => {
//     const handleScroll = () => {
//       setScrolled(window.scrollY > 50);
//     };

//     window.addEventListener('scroll', handleScroll);
//     return () => window.removeEventListener('scroll', handleScroll);
//   }, []);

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
      setActiveSection(sectionId);
      setIsMenuOpen(false);
    }
  };

  return (
    <header>
      <nav className={`container-custom section-padding !py-[8px] rounded-full fixed top-[10px] left-0 right-0 z-50 transition-all duration-500 bg-[#d6d6ffc9] backdrop-blur-xl`}>
        <div className="flex items-center justify-between">
          {/* Logo/Profile Image */}
          <div
            className="flex items-center space-x-3 cursor-pointer group"
            onClick={() => scrollToSection('home')}
          >
            <div className="w-12 h-12 rounded-full overflow-hidden ring-2 ring-primary-500 group-hover:ring-4 transition-all duration-300">
              <img
                src={data.profileImage}
                alt={data.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="hidden sm:block">
              <h1 className="text-xl font-bold text-dark-800 group-hover:text-primary-600 transition-colors">
                {data.name}
              </h1>
              <p className="text-xs text-dark-500">{data.title}</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <ul className="hidden lg:flex items-center space-x-1">
            {navItems.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => scrollToSection(item.id)}
                  className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                    activeSection === item.id
                      ? 'text-primary-600 bg-primary-50'
                      : 'text-dark-600 hover:text-primary-600 hover:bg-primary-50'
                  }`}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 rounded-lg hover:bg-primary-50 transition-colors"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? (
              <HiX className="w-6 h-6 text-dark-700" />
            ) : (
              <HiMenu className="w-6 h-6 text-dark-700" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden absolute top-full left-0 right-0 bg-white shadow-xl mt-2 rounded-lg mx-4 overflow-hidden animate-slide-down">
            <ul className="py-4">
              {navItems.map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => scrollToSection(item.id)}
                    className={`w-full text-left px-6 py-3 font-medium transition-all duration-300 ${
                      activeSection === item.id
                        ? 'text-primary-600 bg-primary-50 border-l-4 border-primary-600'
                        : 'text-dark-600 hover:text-primary-600 hover:bg-primary-50 border-l-4 border-transparent'
                    }`}
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
