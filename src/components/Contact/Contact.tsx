import { useState } from 'react';
import { FiMail, FiPhone, FiMapPin, FiSend, FiUser, FiMessageSquare } from 'react-icons/fi';
import { FiGithub, FiLinkedin } from 'react-icons/fi';
import { SiMedium } from 'react-icons/si';
import { HiSparkles, HiMail } from 'react-icons/hi';
import { usePortfolio } from '../../context/PortfolioContext';

const Contact = () => {
  const { data } = usePortfolio();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Create mailto link with form data
    const subject = encodeURIComponent(`Portfolio Contact from ${formData.name}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    );
    window.location.href = `mailto:${data.contact.email}?subject=${subject}&body=${body}`;
  };

  const contactInfo = [
    {
      icon: <FiMail className="w-6 h-6" />,
      title: 'Email',
      value: data.contact.email,
      link: `mailto:${data.contact.email}`,
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: <FiPhone className="w-6 h-6" />,
      title: 'Phone',
      value: data.contact.phone,
      link: `tel:${data.contact.phone}`,
      color: 'from-green-500 to-emerald-500',
    },
    {
      icon: <FiMapPin className="w-6 h-6" />,
      title: 'Location',
      value: data.contact.location,
      link: '#',
      color: 'from-purple-500 to-pink-500',
    },
  ];

  const socialLinks = [
    {
      icon: <FiGithub className="w-6 h-6" />,
      url: data.contact.github,
      label: 'GitHub',
      color: 'hover:bg-gray-800',
    },
    {
      icon: <FiLinkedin className="w-6 h-6" />,
      url: data.contact.linkedin,
      label: 'LinkedIn',
      color: 'hover:bg-blue-600',
    },
    {
      icon: <SiMedium className="w-6 h-6" />,
      url: 'https://medium.com/@badalchandrahalder99',
      label: 'Medium',
      color: 'hover:bg-black',
    },
  ];

  return (
    <section id="contact" className="section-padding bg-gradient-to-br from-primary-50 to-white relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-primary-300 rounded-full blur-3xl opacity-20 animate-float"></div>
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-accent-light rounded-full blur-3xl opacity-15 animate-float" style={{ animationDelay: '1.5s' }}></div>

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 animate-slide-up">
          <div className="inline-flex items-center justify-center mb-4">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-primary-500 to-accent-purple rounded-full blur-xl opacity-50 animate-pulse"></div>
              <div className="relative bg-gradient-to-br from-primary-500 to-accent-purple p-4 rounded-2xl shadow-lg transform hover:scale-110 hover:rotate-12 transition-all duration-300">
                <HiMail className="w-8 h-8 text-white" />
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center gap-3 mb-4">
            <HiSparkles className="w-6 h-6 text-primary-500 animate-pulse" />
            <h2 className="text-4xl lg:text-5xl font-display font-bold text-dark-900">
              Get In <span className="gradient-text">Touch</span>
            </h2>
            <HiSparkles className="w-6 h-6 text-primary-500 animate-pulse" style={{ animationDelay: '0.5s' }} />
          </div>

          <div className="flex items-center justify-center gap-2">
            <div className="h-1 w-12 bg-gradient-to-r from-transparent to-primary-500 rounded-full animate-pulse"></div>
            <div className="h-1.5 w-24 bg-gradient-to-r from-primary-500 via-accent-purple to-primary-500 rounded-full"></div>
            <div className="h-1 w-12 bg-gradient-to-l from-transparent to-primary-500 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
          </div>

          <p className="mt-6 text-lg text-dark-600 max-w-2xl mx-auto">
            Have a project in mind or want to collaborate? Feel free to reach out!
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Information */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-dark-900 mb-6">
                Let's work together!
              </h3>
              <p className="text-dark-600 leading-relaxed mb-8">
                I'm currently available for freelance work and full-time opportunities. If
                you have a project that you want to get started, think you need my help
                with something, or just fancy saying hey, then get in touch.
              </p>
            </div>

            {/* Contact Cards */}
            <div className="space-y-4">
              {contactInfo.map((info) => (
                <a
                  key={info.title}
                  href={info.link}
                  className={`flex items-center space-x-4 p-6 bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 group ${
                    info.link === '#' ? 'cursor-default' : ''
                  }`}
                >
                  <div
                    className={`w-14 h-14 bg-gradient-to-br ${info.color} rounded-lg flex items-center justify-center text-white flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}
                  >
                    {info.icon}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm text-dark-500 font-medium mb-1">{info.title}</p>
                    <p className="text-dark-800 font-semibold break-all">{info.value}</p>
                  </div>
                </a>
              ))}
            </div>

            {/* Social Links */}
            <div>
              <h4 className="text-lg font-bold text-dark-900 mb-4">Follow Me</h4>
              <div className="flex gap-4">
                {socialLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-14 h-14 rounded-lg bg-dark-800 text-white flex items-center justify-center transition-all duration-300 transform hover:scale-110 hover:shadow-lg ${link.color}`}
                    aria-label={link.label}
                  >
                    {link.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h3 className="text-2xl font-bold text-dark-900 mb-6">Send Me a Message</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name Field */}
              <div>
                <label htmlFor="name" className="block text-sm font-semibold text-dark-700 mb-2">
                  Your Name
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <FiUser className="text-dark-400" />
                  </div>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full pl-12 pr-4 py-3 border-2 border-dark-200 rounded-lg focus:border-primary-500 focus:outline-none transition-colors"
                    placeholder="John Doe"
                  />
                </div>
              </div>

              {/* Email Field */}
              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-dark-700 mb-2">
                  Your Email
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <FiMail className="text-dark-400" />
                  </div>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full pl-12 pr-4 py-3 border-2 border-dark-200 rounded-lg focus:border-primary-500 focus:outline-none transition-colors"
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              {/* Message Field */}
              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-dark-700 mb-2">
                  Your Message
                </label>
                <div className="relative">
                  <div className="absolute top-3 left-0 pl-4 pointer-events-none">
                    <FiMessageSquare className="text-dark-400" />
                  </div>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full pl-12 pr-4 py-3 border-2 border-dark-200 rounded-lg focus:border-primary-500 focus:outline-none transition-colors resize-none"
                    placeholder="Tell me about your project..."
                  />
                </div>
              </div>

              {/* Submit Button */}
              <button type="submit" className="w-full btn-primary flex items-center justify-center space-x-2">
                <span>Send Message</span>
                <FiSend className="w-5 h-5" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
