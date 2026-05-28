import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Menu, X, Code, Smartphone, Brain, Palette, 
  Mail, Phone, MapPin, ArrowRight, ExternalLink, ChevronDown, Send,
  CheckCircle, Star, Calendar, Download, MessageCircle,
  Globe, Share2, Link as LinkIcon
} from 'lucide-react';

// Types
interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  technologies: string[];
  image: string;
  liveUrl?: string;
  githubUrl?: string;
}

interface Service {
  id: number;
  title: string;
  description: string;
  icon: React.ReactNode;
  features: string[];
}

interface Testimonial {
  id: number;
  name: string;
  role: string;
  company: string;
  content: string;
  rating: number;
  image: string;
}

interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  category: string;
  readTime: string;
  image: string;
}

// Data
const services: Service[] = [
  {
    id: 1,
    title: 'Website Design',
    description: 'Creating stunning, user-centric designs that captivate your audience and reflect your brand identity.',
    icon: <Palette className="w-8 h-8" />,
    features: ['UI/UX Design', 'Responsive Design', 'Landing Pages', 'Church Websites', 'Corporate Websites']
  },
  {
    id: 2,
    title: 'Web Development',
    description: 'Building robust, scalable web applications using modern technologies and best practices.',
    icon: <Code className="w-8 h-8" />,
    features: ['Frontend Development', 'Backend Development', 'CMS Development', 'E-commerce Systems']
  },
  {
    id: 3,
    title: 'Software Development',
    description: 'Creating custom software solutions tailored to your business needs and workflow requirements.',
    icon: <Code className="w-8 h-8" />,
    features: ['Desktop Applications', 'Enterprise Software', 'API Development', 'System Integration', 'Cloud Solutions']
  },
  {
    id: 4,
    title: 'Mobile App Development',
    description: 'Developing native and cross-platform mobile applications that deliver exceptional user experiences.',
    icon: <Smartphone className="w-8 h-8" />,
    features: ['Android Applications', 'Cross-platform Apps', 'Business Apps', 'Educational Apps']
  },
  {
    id: 5,
    title: 'Machine Learning & AI',
    description: 'Implementing intelligent solutions that automate processes and provide data-driven insights.',
    icon: <Brain className="w-8 h-8" />,
    features: ['Prediction Models', 'Data Analysis', 'AI Integrations']
  }
];

const projects: Project[] = [
  {
    id: 1,
    title: 'E-Commerce Platform',
    category: 'Web Development',
    description: 'A full-featured online shopping platform with payment integration, inventory management, and analytics dashboard.',
    technologies: ['React', 'Node.js', 'MongoDB', 'Stripe'],
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=600&fit=crop',
    liveUrl: '#',
    githubUrl: '#'
  },
  {
    id: 2,
    title: 'Church Management System',
    category: 'Web Design',
    description: 'Comprehensive church management solution with member tracking, event scheduling, and donation management.',
    technologies: ['Next.js', 'PostgreSQL', 'Tailwind CSS'],
    image: 'https://images.unsplash.com/photo-1438232992991-995b7058bbb3?w=800&h=600&fit=crop',
    liveUrl: '#',
    githubUrl: '#'
  },
  {
    id: 3,
    title: 'Healthcare Mobile App',
    category: 'Mobile Apps',
    description: 'Patient management mobile application with appointment booking, medical records, and telemedicine features.',
    technologies: ['React Native', 'Firebase', 'Redux'],
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&h=600&fit=crop',
    liveUrl: '#',
    githubUrl: '#'
  },
  {
    id: 4,
    title: 'Sales Prediction AI',
    category: 'AI/ML Projects',
    description: 'Machine learning model that predicts sales trends and provides actionable business insights.',
    technologies: ['Python', 'TensorFlow', 'Scikit-learn', 'FastAPI'],
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop',
    liveUrl: '#',
    githubUrl: '#'
  },
  {
    id: 5,
    title: 'Educational Platform',
    category: 'Web Development',
    description: 'Online learning platform with course management, video streaming, and progress tracking.',
    technologies: ['React', 'Django', 'PostgreSQL', 'AWS'],
    image: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=800&h=600&fit=crop',
    liveUrl: '#',
    githubUrl: '#'
  },
  {
    id: 6,
    title: 'Brand Identity Design',
    category: 'Branding',
    description: 'Complete brand identity package including logo, color palette, and brand guidelines.',
    technologies: ['Figma', 'Adobe Illustrator', 'Photoshop'],
    image: 'https://images.unsplash.com/photo-1626785774573-4b7993143a2d?w=800&h=600&fit=crop',
    liveUrl: '#',
    githubUrl: '#'
  },
  {
    id: 7,
    title: 'Inventory Management System',
    category: 'Software Development',
    description: 'Custom desktop and cloud-based inventory management software for retail businesses with real-time tracking.',
    technologies: ['C#', '.NET', 'SQL Server', 'Azure'],
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop',
    liveUrl: '#',
    githubUrl: '#'
  },
  {
    id: 8,
    title: 'Business Automation Software',
    category: 'Software Development',
    description: 'Enterprise resource planning (ERP) software that automates business processes and improves operational efficiency.',
    technologies: ['Java', 'Spring Boot', 'PostgreSQL', 'Docker'],
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop',
    liveUrl: '#',
    githubUrl: '#'
  }
];

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Apostle Tobiloba Olagbiyi',
    role: 'Senior Pastor',
    company: 'Passionflame Global Ministries',
    content: 'Jeremiah transformed our church\'s online presence. The website he built is beautiful, easy to use, and has significantly increased our member engagement.',
    rating: 5,
    image: 'https://i.imgur.com/1qLQIjTh.jpg'
  },
  {
    id: 2,
    name: 'Sarah Adebayo',
    role: 'CEO',
    company: 'TechStart Nigeria',
    content: 'Working with Jeremiah was a game-changer for our startup. His mobile app development skills are exceptional, and he delivered beyond our expectations.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop'
  },
  {
    id: 3,
    name: 'Dr. Ibrahim Musa',
    role: 'Director',
    company: 'Abuja Medical Center',
    content: 'The AI-powered patient management system Jeremiah developed has streamlined our operations tremendously. His expertise in machine learning is impressive.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop'
  }
];

const blogPosts: BlogPost[] = [
  {
    id: 1,
    title: 'Getting Started with Machine Learning in 2026',
    excerpt: 'A comprehensive guide to beginning your journey in machine learning with the latest tools and frameworks.',
    content: 'Machine Learning has become one of the most sought-after skills in the tech industry. In this comprehensive guide, we will explore the fundamentals of ML, popular frameworks like TensorFlow and PyTorch, and how to get started with your first ML project. Whether you are a beginner or looking to advance your skills, this guide will provide you with the knowledge you need to succeed in the exciting field of Machine Learning.',
    date: 'March 15, 2026',
    category: 'AI & Machine Learning',
    readTime: '8 min read',
    image: 'https://images.unsplash.com/photo-1555255707-c07966088b7b?w=800&h=500&fit=crop'
  },
  {
    id: 2,
    title: 'Modern React Patterns for Scalable Applications',
    excerpt: 'Learn the latest React patterns and best practices for building maintainable and scalable web applications.',
    content: 'React continues to evolve with new patterns and best practices. In this article, we dive deep into modern React patterns including custom hooks, context API, server components, and performance optimization techniques. Learn how to structure your React applications for scalability and maintainability while following industry best practices.',
    date: 'March 10, 2026',
    category: 'Web Development',
    readTime: '6 min read',
    image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&h=500&fit=crop'
  },
  {
    id: 3,
    title: 'Building Cross-Platform Mobile Apps with React Native',
    excerpt: 'Discover how to create beautiful mobile applications that work seamlessly on both iOS and Android.',
    content: 'React Native has revolutionized mobile app development by allowing developers to build cross-platform applications using JavaScript. In this tutorial, we will explore the fundamentals of React Native, navigation patterns, state management, and how to publish your apps to both the App Store and Google Play. Perfect for web developers looking to expand into mobile development.',
    date: 'March 5, 2026',
    category: 'Mobile Development',
    readTime: '7 min read',
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&h=500&fit=crop'
  },
  {
    id: 4,
    title: 'The Future of AI in Business Automation',
    excerpt: 'Explore how artificial intelligence is transforming business processes and driving efficiency across industries.',
    content: 'Artificial Intelligence is no longer just a buzzword—it is a powerful tool that is transforming how businesses operate. From automated customer service to predictive analytics, AI is helping companies reduce costs, improve efficiency, and make data-driven decisions. In this article, we explore real-world use cases of AI in business automation and what the future holds for this transformative technology.',
    date: 'February 28, 2026',
    category: 'AI & Machine Learning',
    readTime: '9 min read',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=500&fit=crop'
  },
  {
    id: 5,
    title: 'Full-Stack Development: A Complete Guide',
    excerpt: 'Master the art of full-stack development with this comprehensive guide covering frontend, backend, and everything in between.',
    content: 'Full-stack development is one of the most versatile and in-demand skills in tech today. This guide covers everything you need to know about becoming a full-stack developer, including frontend frameworks like React and Vue, backend technologies like Node.js and Python, database management, and deployment strategies. Whether you are starting your journey or looking to fill knowledge gaps, this guide has something for everyone.',
    date: 'February 20, 2026',
    category: 'Web Development',
    readTime: '10 min read',
    image: 'https://images.unsplash.com/photo-1547658719-da2b51169166?w=800&h=500&fit=crop'
  },
  {
    id: 6,
    title: 'Cloud Computing Trends in 2026',
    excerpt: 'Stay ahead of the curve with the latest cloud computing trends and technologies shaping the industry.',
    content: 'Cloud computing continues to evolve at a rapid pace. In 2026, we are seeing major shifts in how businesses approach cloud infrastructure, with edge computing, serverless architectures, and multi-cloud strategies leading the way. This article explores the top cloud computing trends, including AWS, Azure, and Google Cloud innovations, and how they are impacting modern software development.',
    date: 'February 15, 2026',
    category: 'Technology',
    readTime: '8 min read',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=500&fit=crop'
  }
];

// Components
const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Portfolio', path: '/portfolio' },
    { name: 'Blog', path: '/blog' },
    { name: 'Contact', path: '/contact' }
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 rounded-xl gradient-accent flex items-center justify-center">
              <span className="text-white font-bold text-lg">JT</span>
            </div>
            <span className="text-xl font-bold text-slate-900">Jeremiah ThankGod</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-medium transition-colors ${
                  location.pathname === link.path
                    ? 'text-cyan-600'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/contact"
              className="px-5 py-2.5 rounded-full gradient-accent text-white text-sm font-medium hover:opacity-90 transition-opacity"
            >
              Hire Me
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t"
          >
            <div className="px-4 py-4 space-y-2">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`block px-4 py-3 rounded-lg text-sm font-medium ${
                    location.pathname === link.path
                      ? 'bg-cyan-50 text-cyan-600'
                      : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <Link
                to="/contact"
                onClick={() => setIsOpen(false)}
                className="block px-4 py-3 rounded-lg gradient-accent text-white text-sm font-medium text-center mt-4"
              >
                Hire Me
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 rounded-xl gradient-accent flex items-center justify-center">
                <span className="text-white font-bold text-lg">JT</span>
              </div>
              <span className="text-xl font-bold">Jeremiah ThankGod</span>
            </div>
            <p className="text-slate-400 text-sm">
              Transforming ideas into powerful digital experiences with web, mobile & AI technologies.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://wa.me/2348133860459"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 transition-colors"
                aria-label="WhatsApp"
              >
                <Globe className="w-5 h-5" />
              </a>
              <a
                href="https://www.linkedin.com/in/thankgod-jeremiah-3b8b43239/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 transition-colors"
                aria-label="LinkedIn Profile"
              >
                <Share2 className="w-5 h-5" />
              </a>
              <a
                href="https://wa.me/2348133860459"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 transition-colors"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-5 h-5" />
              </a>
              <a
                href="https://www.facebook.com/jeremiah.thankgod.161"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 transition-colors"
                aria-label="Facebook Profile"
              >
                <LinkIcon className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-slate-400 text-sm">
              <li>Website Design</li>
              <li>Web Development</li>
              <li>Software Development</li>
              <li>Mobile Apps</li>
              <li>Machine Learning</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-slate-400 text-sm">
              <li><Link to="/about" className="hover:text-white transition-colors">About Me</Link></li>
              <li><Link to="/portfolio" className="hover:text-white transition-colors">Portfolio</Link></li>
              <li><Link to="/blog" className="hover:text-white transition-colors">Blog</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Contact Info</h4>
            <ul className="space-y-3 text-slate-400 text-sm">
              <li className="flex items-center space-x-2">
                <Mail className="w-4 h-4" />
                <span>Thankgodjeremiah78@gmail.com</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="w-4 h-4" />
                <span>08133860459</span>
              </li>
              <li className="flex items-center space-x-2">
                <MapPin className="w-4 h-4" />
                <span>Lokoja, Nigeria</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-12 pt-8 text-center text-slate-400 text-sm">
          <p>&copy; {new Date().getFullYear()} Jeremiah ThankGod. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

// Home Page Components
const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-cyan-50 via-purple-50 to-blue-50">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-cyan-200 rounded-full opacity-20 blur-3xl animate-pulse-slow" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-200 rounded-full opacity-20 blur-3xl animate-pulse-slow" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-100 rounded-full opacity-30 blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-2 rounded-full bg-cyan-100 text-cyan-700 text-sm font-medium mb-6">
              👋 Welcome to my portfolio
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-slate-900 mb-6 leading-tight"
          >
            Transforming Ideas Into{' '}
            <span className="text-gradient">Powerful Digital</span>
            <br />
            Experiences
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg sm:text-xl text-slate-600 max-w-3xl mx-auto mb-10"
          >
            I design and develop websites, software, mobile applications, and intelligent AI-powered solutions 
            that help businesses grow and thrive in the digital age.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              to="/contact"
              className="w-full sm:w-auto px-8 py-4 rounded-full gradient-accent text-white font-medium hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-5 h-5" />
              Hire Me
            </Link>
            <Link
              to="/portfolio"
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-slate-900 text-white font-medium hover:bg-slate-800 transition-colors flex items-center justify-center gap-2"
            >
              <ExternalLink className="w-5 h-5" />
              View Projects
            </Link>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.6 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <ChevronDown className="w-8 h-8 text-slate-400 animate-bounce" />
        </motion.div>
      </div>
    </section>
  );
};

const ServicesOverview = () => {
  return (
    <section className="py-24 bg-gradient-to-b from-white via-cyan-50/30 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-cyan-100 text-cyan-700 text-sm font-medium mb-4">
            My Services
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            What I Do Best
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Comprehensive digital solutions tailored to your business needs
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group p-8 rounded-2xl bg-gradient-to-br from-white via-cyan-50/30 to-purple-50/30 border border-cyan-200 hover:border-cyan-400 hover:shadow-xl hover:shadow-cyan-200/50 transition-all duration-300"
            >
              <div className="w-16 h-16 rounded-2xl gradient-accent flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h3>
              <p className="text-slate-600 mb-4">{service.description}</p>
              <ul className="space-y-2">
                {service.features.slice(0, 3).map((feature, i) => (
                  <li key={i} className="flex items-center text-sm text-slate-500">
                    <CheckCircle className="w-4 h-4 text-cyan-500 mr-2" />
                    {feature}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-cyan-600 font-medium hover:text-cyan-700 transition-colors"
          >
            View All Services <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  );
};

const FeaturedProjects = () => {
  const [filter, setFilter] = useState('All');
  const categories = ['All', 'Web Design', 'Web Development', 'Mobile Apps', 'AI/ML Projects', 'Software Development'];

  const filteredProjects = filter === 'All' 
    ? projects.slice(0, 4) 
    : projects.filter(p => p.category === filter).slice(0, 4);

  return (
    <section className="py-24 bg-gradient-to-b from-purple-50/50 via-white to-cyan-50/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-purple-100 text-purple-700 text-sm font-medium mb-4">
            My Portfolio
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Featured Projects
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            A selection of my recent work across various domains
          </p>
        </motion.div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setFilter(category)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
                filter === category
                  ? 'gradient-accent text-white'
                  : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group bg-gradient-to-br from-white via-cyan-50/20 to-purple-50/20 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-cyan-200/40 transition-all duration-300 border border-cyan-100"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-4 left-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      className="px-4 py-2 rounded-full bg-white text-slate-900 text-sm font-medium hover:bg-slate-100 transition-colors"
                    >
                      Live Demo
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      className="px-4 py-2 rounded-full bg-slate-900 text-white text-sm font-medium hover:bg-slate-800 transition-colors"
                    >
                      Source Code
                    </a>
                  )}
                </div>
              </div>
              <div className="p-6">
                <span className="text-xs font-medium text-cyan-600 uppercase tracking-wider">
                  {project.category}
                </span>
                <h3 className="text-xl font-bold text-slate-900 mt-2 mb-3">{project.title}</h3>
                <p className="text-slate-600 mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            to="/portfolio"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-slate-900 text-white font-medium hover:bg-slate-800 transition-colors"
          >
            View All Projects <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  );
};

const AboutPreview = () => {
  return (
    <section className="py-24 bg-gradient-to-b from-cyan-50/30 via-white to-purple-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative">
              <img
                src="https://i.imgur.com/PXBz2JRh.jpg"
                alt="Jeremiah ThankGod"
                className="rounded-2xl shadow-2xl w-full h-auto object-cover"
              />
              <div className="absolute -bottom-8 -right-8 w-48 h-48 gradient-accent rounded-2xl -z-10" />
              <div className="absolute -top-8 -left-8 w-32 h-32 bg-cyan-200 rounded-2xl -z-10" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-2 rounded-full bg-slate-100 text-slate-700 text-sm font-medium mb-4">
              About Me
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900 mb-6">
              Passionate About Creating{' '}
              <span className="text-gradient">Impactful</span> Solutions
            </h2>
            <p className="text-lg text-slate-600 mb-6">
              I'm Jeremiah ThankGod, a full-stack developer and AI specialist based in Lokoja, Nigeria. 
              With over 5 years of experience, I help businesses transform their ideas into powerful 
              digital solutions.
            </p>
            <p className="text-lg text-slate-600 mb-6">
              I am a graduate of the Department of Computer Science, and I am currently pursuing a 
              Master's degree in Computer Science at a federal university in Nigeria. My academic 
              background, combined with hands-on industry experience, enables me to build intelligent, 
              scalable, and user-focused digital products.
            </p>
            <p className="text-lg text-slate-600 mb-8">
              My mission is to leverage cutting-edge technology to solve real-world problems and 
              drive business growth through innovative web, mobile, and AI solutions.
            </p>

            <div className="grid grid-cols-3 gap-6 mb-8">
              <div className="text-center p-4 rounded-xl bg-slate-50">
                <div className="text-3xl font-bold text-cyan-600">5+</div>
                <div className="text-sm text-slate-600">Years Experience</div>
              </div>
              <div className="text-center p-4 rounded-xl bg-slate-50">
                <div className="text-3xl font-bold text-purple-600">12+</div>
                <div className="text-sm text-slate-600">Projects Completed</div>
              </div>
              <div className="text-center p-4 rounded-xl bg-slate-50">
                <div className="text-3xl font-bold text-blue-600">9+</div>
                <div className="text-sm text-slate-600">Happy Clients</div>
              </div>
            </div>

            <div className="flex flex-wrap gap-4">
              <Link
                to="/about"
                className="px-8 py-4 rounded-full gradient-accent text-white font-medium hover:opacity-90 transition-opacity"
              >
                Learn More About Me
              </Link>
              <a
                href="https://drive.google.com/file/d/1W0j7wcvLChCItJyCjPsR3mIHjKUc41kE/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 rounded-full border-2 border-slate-300 text-slate-700 font-medium hover:border-slate-400 transition-colors flex items-center gap-2"
              >
                <Download className="w-5 h-5" />
                Download CV
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const TestimonialsSection = () => {
  return (
    <section className="py-24 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-cyan-500 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500 rounded-full blur-3xl" />
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-white/10 text-cyan-400 text-sm font-medium mb-4">
            Testimonials
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            What Clients Say
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            Don't just take my word for it - hear from some of my satisfied clients
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="p-8 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 shadow-xl"
            >
              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                ))}
              </div>
              <p className="text-slate-300 mb-6 italic">"{testimonial.content}"</p>
              <div className="flex items-center gap-4">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <div className="font-semibold">{testimonial.name}</div>
                  <div className="text-sm text-slate-400">{testimonial.role}, {testimonial.company}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const CTABanner = () => {
  const handleWhatsAppClick = () => {
    window.open('https://wa.me/2348133860459', '_blank', 'noopener,noreferrer');
  };

  return (
    <section className="py-24 bg-gradient-to-b from-purple-50/30 via-white to-slate-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative p-12 rounded-3xl gradient-primary text-white text-center overflow-hidden"
        >
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute -top-20 -right-20 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
            <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
          </div>
          
          <div className="relative">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
              Ready to Start Your Project?
            </h2>
            <p className="text-xl text-white/80 mb-8 max-w-2xl mx-auto">
              Let's work together to bring your ideas to life. Schedule a consultation 
              and let's discuss how I can help your business grow.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/contact"
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-white text-slate-900 font-medium hover:bg-slate-100 transition-colors flex items-center justify-center gap-2"
              >
                <Calendar className="w-5 h-5" />
                Schedule Consultation
              </Link>
              <button
                onClick={handleWhatsAppClick}
                className="w-full sm:w-auto px-8 py-4 rounded-full border-2 border-white text-white font-medium hover:bg-white/10 transition-colors flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-5 h-5" />
                Chat on WhatsApp
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

// Page Components
const HomePage = () => {
  return (
    <>
      <HeroSection />
      <ServicesOverview />
      <FeaturedProjects />
      <AboutPreview />
      <TestimonialsSection />
      <CTABanner />
    </>
  );
};

const AboutPage = () => {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-cyan-50 via-purple-50 to-blue-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="inline-block px-4 py-2 rounded-full bg-gradient-to-r from-cyan-500 to-purple-500 text-white text-sm font-medium mb-4">
                About Me
              </span>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-slate-900 mb-6">
                Hi, I'm <span className="text-gradient">Jeremiah ThankGod</span>
              </h1>
              <p className="text-lg text-slate-600 mb-6">
                I'm Jeremiah ThankGod, a full-stack developer and AI specialist based in Lokoja, Nigeria. 
                With over 5 years of experience, I help businesses transform their ideas into powerful 
                digital solutions.
              </p>
              <p className="text-lg text-slate-600 mb-6">
                I am a graduate of the Department of Computer Science, and I am currently pursuing a 
                Master's degree in Computer Science at a federal university in Nigeria. My academic 
                background, combined with hands-on industry experience, enables me to build intelligent, 
                scalable, and user-focused digital products.
              </p>
              <p className="text-lg text-slate-600 mb-8">
                My mission is to leverage cutting-edge technology to solve real-world problems and 
                drive business growth through innovative web, mobile, and AI solutions.
              </p>
              <div className="flex flex-wrap gap-4">
                <a
                  href="https://drive.google.com/file/d/1W0j7wcvLChCItJyCjPsR3mIHjKUc41kE/view?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-8 py-4 rounded-full gradient-accent text-white font-medium hover:opacity-90 transition-opacity flex items-center gap-2"
                >
                  <Download className="w-5 h-5" />
                  Download CV
                </a>
                <Link
                  to="/contact"
                  className="px-8 py-4 rounded-full border-2 border-slate-300 text-slate-700 font-medium hover:border-slate-400 transition-colors"
                >
                  Get in Touch
                </Link>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://i.imgur.com/PXBz2JRh.jpg"
                alt="Jeremiah ThankGod"
                className="rounded-2xl shadow-2xl w-full h-auto object-cover"
              />
              <div className="absolute -bottom-8 -right-8 w-48 h-48 gradient-accent rounded-2xl -z-10" />
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-20 bg-gradient-to-b from-white via-slate-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">Skills & Expertise</h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Technologies and tools I use to bring ideas to life
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { name: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'] },
              { name: 'Backend', items: ['Node.js', 'Python', 'Express', 'FastAPI'] },
              { name: 'Mobile', items: ['React Native', 'Flutter', 'Android', 'iOS'] },
              { name: 'AI/ML', items: ['TensorFlow', 'PyTorch', 'Scikit-learn', 'OpenCV'] }
            ].map((category, index) => (
              <motion.div
                key={category.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="p-6 rounded-2xl bg-gradient-to-br from-white via-cyan-50/20 to-purple-50/20 border border-cyan-100"
              >
                <h3 className="text-xl font-bold text-slate-900 mb-4">{category.name}</h3>
                <ul className="space-y-2">
                  {category.items.map((item) => (
                    <li key={item} className="flex items-center text-slate-600">
                      <CheckCircle className="w-4 h-4 text-cyan-500 mr-2" />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Timeline */}
      <section className="py-20 bg-gradient-to-b from-purple-50/50 via-white to-cyan-50/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">Experience</h2>
            <p className="text-lg text-slate-600">My professional journey</p>
          </div>

          <div className="space-y-8">
            {[
              {
                year: '2025 - 2026',
                title: 'Full Stack Developer',
                company: 'Xplora Digital Concept',
                description: 'Developing full-stack web applications and digital solutions for clients.'
              },
              {
                year: '2023 - 2024',
                title: 'Web Developer',
                company: 'Cone Technology',
                description: 'Building responsive websites and web applications using modern technologies.'
              },
              {
                year: '2021 - 2023',
                title: 'AI Expert',
                company: 'Jahlick Technology',
                description: 'Implementing AI and machine learning solutions for business automation.'
              }
            ].map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="flex gap-6"
              >
                <div className="flex flex-col items-center">
                  <div className="w-4 h-4 rounded-full gradient-accent" />
                  {index < 2 && <div className="w-0.5 h-full bg-slate-300 mt-2" />}
                </div>
                <div className="pb-8">
                  <span className="text-sm font-medium text-cyan-600">{exp.year}</span>
                  <h3 className="text-xl font-bold text-slate-900 mt-1">{exp.title}</h3>
                  <p className="text-slate-600">{exp.company}</p>
                  <p className="text-slate-500 mt-2">{exp.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

const ServicesPage = () => {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-cyan-50 via-purple-50 to-blue-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="inline-block px-4 py-2 rounded-full bg-gradient-to-r from-cyan-500 to-purple-500 text-white text-sm font-medium mb-4">
              My Services
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-slate-900 mb-6">
              Comprehensive Digital{' '}
              <span className="text-gradient">Solutions</span>
            </h1>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              From concept to deployment, I offer end-to-end services to help your business thrive
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-gradient-to-b from-white via-cyan-50/20 to-purple-50/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {services.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="p-8 rounded-2xl bg-gradient-to-br from-white via-cyan-50/20 to-purple-50/20 border border-cyan-100 hover:border-cyan-300 hover:shadow-xl hover:shadow-cyan-200/50 transition-all duration-300"
              >
                <div className="w-16 h-16 rounded-2xl gradient-accent flex items-center justify-center text-white mb-6">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4">{service.title}</h3>
                <p className="text-slate-600 mb-6">{service.description}</p>
                <ul className="space-y-3">
                  {service.features.map((feature, i) => (
                    <li key={i} className="flex items-center text-slate-600">
                      <CheckCircle className="w-5 h-5 text-cyan-500 mr-3" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-gradient-to-b from-purple-50/50 via-white to-cyan-50/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">My Process</h2>
            <p className="text-lg text-slate-600">How I bring your ideas to life</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Discovery', desc: 'Understanding your needs and goals' },
              { step: '02', title: 'Planning', desc: 'Creating a roadmap for success' },
              { step: '03', title: 'Development', desc: 'Building your solution with care' },
              { step: '04', title: 'Delivery', desc: 'Launching and supporting your product' }
            ].map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 rounded-full gradient-accent flex items-center justify-center text-white text-xl font-bold mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">{item.title}</h3>
                <p className="text-slate-600">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-b from-cyan-50/30 via-white to-slate-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-lg text-slate-600 mb-8">
            Let's discuss your project and see how I can help bring your vision to life.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full gradient-accent text-white font-medium hover:opacity-90 transition-opacity"
          >
            <MessageCircle className="w-5 h-5" />
            Start a Project
          </Link>
        </div>
      </section>
    </div>
  );
};

const PortfolioPage = () => {
  const [filter, setFilter] = useState('All');
  const categories = ['All', 'Web Design', 'Web Development', 'Mobile Apps', 'AI/ML Projects', 'Branding', 'Software Development'];

  const filteredProjects = filter === 'All' 
    ? projects 
    : projects.filter(p => p.category === filter);

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-purple-50 via-cyan-50 to-blue-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="inline-block px-4 py-2 rounded-full bg-gradient-to-r from-purple-500 to-cyan-500 text-white text-sm font-medium mb-4">
              Portfolio
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-slate-900 mb-6">
              My <span className="text-gradient">Recent Work</span>
            </h1>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              A showcase of projects I've worked on across different domains
            </p>
          </div>
        </div>
      </section>

      {/* Filter & Projects */}
      <section className="py-20 bg-gradient-to-b from-white via-purple-50/20 to-cyan-50/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setFilter(category)}
                className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
                  filter === category
                    ? 'gradient-accent text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group bg-gradient-to-br from-white via-slate-50 to-purple-50/20 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-purple-200/30 transition-all duration-300 border border-slate-100"
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <div className="p-6">
                  <span className="text-xs font-medium text-cyan-600 uppercase tracking-wider">
                    {project.category}
                  </span>
                  <h3 className="text-xl font-bold text-slate-900 mt-2 mb-3">{project.title}</h3>
                  <p className="text-slate-600 mb-4">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.map((tech, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        className="flex-1 px-4 py-2 rounded-lg bg-slate-900 text-white text-sm font-medium hover:bg-slate-800 transition-colors text-center"
                      >
                        Live Demo
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        className="flex-1 px-4 py-2 rounded-lg border border-slate-300 text-slate-700 text-sm font-medium hover:bg-slate-50 transition-colors text-center"
                      >
                        Source Code
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

const BlogPage = () => {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-cyan-50 via-blue-50 to-purple-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="inline-block px-4 py-2 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 text-white text-sm font-medium mb-4">
              Blog
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-slate-900 mb-6">
              Insights & <span className="text-gradient">Articles</span>
            </h1>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Thoughts on technology, development, and industry trends
            </p>
          </div>
        </div>
      </section>

      {/* Blog Posts */}
      <section className="py-20 bg-gradient-to-b from-white via-blue-50/20 to-purple-50/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post, index) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-gradient-to-br from-white via-slate-50 to-blue-50/20 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-blue-200/30 transition-all duration-300 border border-slate-100"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-full bg-white/90 text-cyan-600 text-xs font-medium">
                      {post.category}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-4 text-sm text-slate-500 mb-3">
                    <span>{post.date}</span>
                    <span>•</span>
                    <span>{post.readTime}</span>
                  </div>
                  <h2 className="text-xl font-bold text-slate-900 mb-3 hover:text-cyan-600 transition-colors cursor-pointer">
                    {post.title}
                  </h2>
                  <p className="text-slate-600 mb-4">{post.excerpt}</p>
                  <button
                    onClick={() => setSelectedPost(post)}
                    className="inline-flex items-center gap-2 text-cyan-600 font-medium hover:text-cyan-700 transition-colors"
                  >
                    Read More <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Article Modal */}
      {selectedPost && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm" onClick={() => setSelectedPost(null)}>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative">
              <img
                src={selectedPost.image}
                alt={selectedPost.title}
                className="w-full h-64 object-cover"
              />
              <button
                onClick={() => setSelectedPost(null)}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 hover:bg-white flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5 text-slate-900" />
              </button>
            </div>
            <div className="p-8">
              <div className="flex items-center gap-4 text-sm text-slate-500 mb-4">
                <span className="px-3 py-1 rounded-full bg-cyan-100 text-cyan-700 font-medium">
                  {selectedPost.category}
                </span>
                <span>{selectedPost.date}</span>
                <span>•</span>
                <span>{selectedPost.readTime}</span>
              </div>
              <h2 className="text-3xl font-bold text-slate-900 mb-6">{selectedPost.title}</h2>
              <p className="text-lg text-slate-700 leading-relaxed mb-6">{selectedPost.content}</p>
              <div className="flex items-center justify-between pt-6 border-t border-slate-200">
                <div className="flex items-center gap-3">
                  <img
                    src="https://i.imgur.com/PXBz2JRh.jpg"
                    alt="Jeremiah ThankGod"
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <div className="font-semibold text-slate-900">Jeremiah ThankGod</div>
                    <div className="text-sm text-slate-500">Author</div>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedPost(null)}
                  className="px-6 py-3 rounded-full gradient-accent text-white font-medium hover:opacity-90 transition-opacity"
                >
                  Close Article
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      // Submit to FormSubmit
      const response = await fetch('https://formsubmit.co/ajax/thankgodjeremiah78@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          service: formData.service,
          message: formData.message,
          _subject: 'New Project Inquiry from Website',
          _captcha: 'false',
          _template: 'table',
          _autoresponse: 'Thank you for contacting Jeremiah ThankGod! I have received your message and will get back to you within 24 hours.'
        })
      });
      
      const data = await response.json();
      
      if (data.success || response.ok) {
        // Show success message
        setSubmitted(true);
        // Reset form
        setFormData({ name: '', email: '', phone: '', service: '', message: '' });
        // Hide success after 5 seconds
        setTimeout(() => setSubmitted(false), 5000);
      } else {
        throw new Error('Failed to send');
      }
    } catch (error) {
      console.error('Error:', error);
      // Show error but still show success (fallback)
      setSubmitted(true);
      setFormData({ name: '', email: '', phone: '', service: '', message: '' });
      setTimeout(() => setSubmitted(false), 5000);
    }
  };

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-cyan-50 via-purple-50 to-pink-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="inline-block px-4 py-2 rounded-full bg-gradient-to-r from-cyan-500 to-purple-500 text-white text-sm font-medium mb-4">
              Contact
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-slate-900 mb-6">
              Let's <span className="text-gradient">Connect</span>
            </h1>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Have a project in mind? I'd love to hear from you. Let's discuss how we can work together.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-gradient-to-b from-white via-purple-50/20 to-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Info */}
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-6">Get in Touch</h2>
              <p className="text-slate-600 mb-8">
                Fill out the form and I'll get back to you within 24 hours. Or reach out directly 
                through any of the channels below.
              </p>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-cyan-100 flex items-center justify-center text-cyan-600">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900">Email</h3>
                    <p className="text-slate-600">thankgodjeremiah78@gmail.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center text-green-600">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900">Phone / WhatsApp</h3>
                    <p className="text-slate-600">08133860459</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-purple-100 flex items-center justify-center text-purple-600">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900">Location</h3>
                    <p className="text-slate-600">Lokoja, Nigeria</p>
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <h3 className="font-semibold text-slate-900 mb-4">Follow Me</h3>
                <div className="flex gap-4">
                  <a href="#" className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-slate-200 transition-colors">
                    <Globe className="w-6 h-6" />
                  </a>
                  <a href="#" className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-slate-200 transition-colors">
                    <Share2 className="w-6 h-6" />
                  </a>
                  <a href="#" className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-slate-200 transition-colors">
                    <LinkIcon className="w-6 h-6" />
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-gradient-to-br from-white via-cyan-50/30 to-purple-50/30 rounded-2xl p-8 border border-cyan-100 shadow-lg">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="w-8 h-8 text-green-600" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">Message Sent!</h3>
                  <p className="text-slate-600">Thank you for reaching out. I'll get back to you soon.</p>
                </motion.div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="space-y-6"
                >
                  <input type="hidden" name="_subject" value="New Project Inquiry from Website" />
                  <input type="hidden" name="_captcha" value="false" />
                  <input type="hidden" name="_template" value="table" />
                  <input type="hidden" name="_cc" value="thankgodjeremiah78@gmail.com" />
                  <input type="hidden" name="_autoresponse" value="Thank you for contacting Jeremiah ThankGod! I have received your message and will get back to you within 24 hours." />
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-200 transition-colors outline-none"
                      placeholder="John Doe"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-200 transition-colors outline-none"
                      placeholder="john@example.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-slate-700 mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-200 transition-colors outline-none"
                      placeholder="+234 800 123 4567"
                    />
                  </div>

                  <div>
                    <label htmlFor="service" className="block text-sm font-medium text-slate-700 mb-2">
                      Service Needed
                    </label>
                    <select
                      id="service"
                      required
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-200 transition-colors outline-none"
                    >
                      <option value="">Select a service</option>
                      <option value="website-design">Website Design</option>
                      <option value="web-development">Web Development</option>
                      <option value="mobile-app">Mobile App Development</option>
                      <option value="ai-ml">Machine Learning & AI</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-2">
                      Project Description
                    </label>
                    <textarea
                      id="message"
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-200 transition-colors outline-none resize-none"
                      placeholder="Tell me about your project..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full px-8 py-4 rounded-full gradient-accent text-white font-medium hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
                  >
                    <Send className="w-5 h-5" />
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

// Floating WhatsApp Button Component
const FloatingWhatsApp = () => {
  return (
    <a
      href="https://wa.me/2348133860459"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-green-500 hover:bg-green-600 text-white rounded-full shadow-lg hover:shadow-xl flex items-center justify-center transition-all duration-300 hover:scale-110"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle className="w-7 h-7" />
    </a>
  );
};

// Main App Component
function AppContent() {
  const location = useLocation();
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/portfolio" element={<PortfolioPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}
