import { FiArrowRight, FiExternalLink, FiEdit } from 'react-icons/fi';
import { SiMedium } from 'react-icons/si';
import { HiSparkles, HiPencil } from 'react-icons/hi';
import { usePortfolio } from '../../context/PortfolioContext';

const Blog = () => {
  const { data } = usePortfolio();

  return (
    <section id="blog" className="section-padding bg-white relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-primary-200 rounded-full blur-3xl opacity-20 animate-pulse"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-accent-lavender rounded-full blur-3xl opacity-15 animate-pulse" style={{ animationDelay: '1s' }}></div>

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 animate-slide-up">
          <div className="inline-flex items-center justify-center mb-4">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-primary-500 to-accent-purple rounded-full blur-xl opacity-50 animate-pulse"></div>
              <div className="relative bg-gradient-to-br from-primary-500 to-accent-purple p-4 rounded-2xl shadow-lg transform hover:scale-110 hover:-rotate-12 transition-all duration-300">
                <FiEdit className="w-8 h-8 text-white" />
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center gap-3 mb-4">
            <HiPencil className="w-6 h-6 text-primary-500 animate-bounce" />
            <h2 className="text-4xl lg:text-5xl font-display font-bold text-dark-900">
              Latest <span className="gradient-text">Blog Posts</span>
            </h2>
            <HiSparkles className="w-6 h-6 text-primary-500 animate-pulse" />
          </div>

          <div className="flex items-center justify-center gap-2">
            <div className="h-1 w-12 bg-gradient-to-r from-transparent to-primary-500 rounded-full animate-pulse"></div>
            <div className="h-1.5 w-24 bg-gradient-to-r from-primary-500 via-accent-purple to-primary-500 rounded-full"></div>
            <div className="h-1 w-12 bg-gradient-to-l from-transparent to-primary-500 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
          </div>

          <p className="mt-6 text-lg text-dark-600 max-w-2xl mx-auto">
            Sharing my thoughts and knowledge about web development
          </p>
        </div>

        {/* Blog Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {data.blogs.map((blog, index) => (
            <a
              key={blog.id}
              href={blog.url}
              target="_blank"
              rel="noopener noreferrer"
              className="card overflow-hidden group animate-scale-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Card Header with Gradient */}
              <div className="relative h-40 bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center overflow-hidden">
                <SiMedium className="w-20 h-20 text-white/20 absolute" />
                <div className="relative z-10 text-white text-center p-6">
                  <div className="w-16 h-16 mx-auto bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mb-3">
                    <SiMedium className="w-8 h-8" />
                  </div>
                  {blog.date && (
                    <span className="text-sm font-medium bg-white/20 px-3 py-1 rounded-full backdrop-blur-sm">
                      {blog.date}
                    </span>
                  )}
                </div>
                {/* Overlay */}
                <div className="absolute inset-0 bg-dark-900/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>

              {/* Card Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-dark-900 mb-3 group-hover:text-primary-600 transition-colors line-clamp-2">
                  {blog.title}
                </h3>
                <p className="text-dark-600 mb-4 line-clamp-3">{blog.excerpt}</p>

                {/* Read More */}
                <div className="flex items-center text-primary-600 font-semibold group-hover:translate-x-2 transition-transform duration-300">
                  <span className="mr-2">Read More</span>
                  <FiArrowRight className="w-5 h-5" />
                </div>
              </div>

              {/* Bottom Border */}
              <div className="h-1 bg-gradient-to-r from-primary-600 to-primary-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
            </a>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <div className="inline-block bg-gradient-to-r from-primary-50 to-primary-100 rounded-2xl p-8 shadow-lg">
            <div className="flex items-center justify-center mb-4">
              <SiMedium className="w-12 h-12 text-primary-600" />
            </div>
            <h3 className="text-2xl font-bold text-dark-900 mb-3">
              Follow Me on Medium
            </h3>
            <p className="text-dark-600 mb-6 max-w-md">
              Get notified about my latest articles on React, TypeScript, and modern web
              development
            </p>
            <a
              href="https://medium.com/@badalchandrahalder99"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 btn-primary"
            >
              <SiMedium className="w-5 h-5" />
              <span>Visit My Medium Profile</span>
              <FiExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Blog Stats */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center p-6 bg-gradient-to-br from-primary-50 to-white rounded-xl shadow-md">
            <div className="text-4xl font-bold text-primary-600 mb-2">
              {data.blogs.length}+
            </div>
            <p className="text-dark-600 font-medium">Articles Published</p>
          </div>
          <div className="text-center p-6 bg-gradient-to-br from-primary-50 to-white rounded-xl shadow-md">
            <div className="text-4xl font-bold text-primary-600 mb-2">React</div>
            <p className="text-dark-600 font-medium">Primary Focus</p>
          </div>
          <div className="text-center p-6 bg-gradient-to-br from-primary-50 to-white rounded-xl shadow-md">
            <div className="text-4xl font-bold text-primary-600 mb-2">Web Dev</div>
            <p className="text-dark-600 font-medium">Content Category</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Blog;
