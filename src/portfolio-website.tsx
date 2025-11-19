import React, { useState, useEffect, type JSX } from 'react';
import { Menu, X, Mail, Briefcase, User, Phone } from 'lucide-react';

interface Project {
  id: number;
  title: string;
  category: string;
  image: string;
  description: string;
  tech: string[];
  link: string;
}

type SectionId = 'home' | 'about' | 'portfolio' | 'skill' | 'contact';

export default function Portfolio(): JSX.Element {
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeSection, setActiveSection] = useState<SectionId>('home');

  useEffect(() => {
    const handleScroll = (): void => {
      const sections: SectionId[] = ['home', 'about', 'portfolio', 'skill', 'contact'];
      const scrollPosition: number = window.scrollY + 100;

      for (const section of sections) {
        const element: HTMLElement | null = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: SectionId): void => {
    const element: HTMLElement | null = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  const projects: Project[] = [
    {
      id: 1,
      title: 'Timesheet Platform',
      category: 'Full Stack',
      image: '/iggleave.png',
      description: 'สร้างระบบสำหรับกรอกเวลาและเนื้อหางาน(Timesheet) และระบบการลาของพนักงาน',
      tech: ['Nuxt.js', 'Tailwind CSS', 'Golang', 'MySQL'],
      link: '#'
    },
    {
      id: 2,
      title: 'Laos Free Wifi Airport',
      category: 'Frontend',
      image: '/airport.png',
      description: 'เว็บสำหรับใช้งานไวไฟสนามบินประเทศลาว',
      tech: ['React', 'Tailwind CSS'],
      link: '#'
    }
  ];

  const menuItems: { id: SectionId; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About me' },
    { id: 'portfolio', label: 'Portfolio' },
    { id: 'skill', label: 'Skills'},
    { id: 'contact', label: 'Contract' }
  ];

  return (
    <div className="bg-gradient-to-br from-slate-950 via-blue-950 to-slate-950 text-white min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-slate-950/80 backdrop-blur-md z-50 border-b border-blue-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Portfolio
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`capitalize transition-colors ${
                    activeSection === item.id
                      ? 'text-cyan-400'
                      : 'text-gray-300 hover:text-cyan-400'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden text-white"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {isMenuOpen && (
          <div className="md:hidden bg-slate-900/95 backdrop-blur-lg border-t border-blue-900/30">
            <div className="px-4 py-4 space-y-3">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="block w-full text-left px-4 py-2 rounded-lg hover:bg-blue-900/30 transition-colors capitalize"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Home Section */}
      <section id="home" className="min-h-screen flex items-center justify-center px-4 pt-16">
        <div className="text-center max-w-4xl mx-auto">
          <div className="mb-6 relative inline-block">
            <div className="w-40 h-40 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 p-1 animate-pulse">
              <div className="w-full h-full rounded-full bg-slate-900 flex items-center justify-center">
                <User size={80} className="text-cyan-400" />
              </div>
            </div>
          </div>
          <h1 className="text-5xl md:text-7xl h-24 font-bold mb-4 bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-400 bg-clip-text text-transparent">
            Hi! I'm Kong Kantapong
          </h1>
          <p className='mb-8 text-2xl bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-400 bg-clip-text text-transparent'>
            My name is Kantapong Surimueng.
            is seeking an organization role as a Front-end or Back end developer. Experience in web 
            development, user interface design, and full-stack development, has the ability to 
            build applications, and collaborate effectively in teams.
          </p>
          <div className="flex justify-center gap-4">
            <button
              onClick={() => scrollToSection('contact')}
              className="bg-gradient-to-r from-blue-600 to-cyan-600 px-8 py-3 rounded-full font-semibold hover:scale-105 transition-transform"
            >
              Contract me
            </button>
            <button
              onClick={() => scrollToSection('portfolio')}
              className="border-2 border-cyan-500 px-8 py-3 rounded-full font-semibold hover:bg-cyan-500/10 transition-colors"
            >
              My Portfolio
            </button>
          </div>
        </div>
      </section>

      {/* About Me Section */}
      <section id="about" className="min-h-screen flex items-center justify-center px-4 py-20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl h-24 font-bold text-center mb-12 bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
            About me
          </h2>
          <div className="items-center">
            <div className="bg-gradient-to-br from-blue-900/30 to-slate-900/30 p-8 rounded-2xl border border-blue-800/30 backdrop-blur-sm hover:scale-105 transition-transform">
              <Briefcase className="text-cyan-400 mb-4" size={48} />
              <h3 className="text-2xl font-bold mb-4">
                Experience
              </h3>
              <div  className="text-gray-300 leading-relaxed">
                <p>
                  1 year internship experience in web application development, Full stack developer.
                </p>
                <p>
                  Have experience working on the frontend of Airport Free Wi-Fi website in Laos.
                </p>
                <p>
                  Can collaborate effectively in teams.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="min-h-screen px-4 py-20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl h-24 font-bold text-center mb-12 bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
            My Portfolio
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project: Project) => (
              <div
                key={project.id}
                onClick={() => setSelectedProject(project)}
                className="group cursor-pointer bg-gradient-to-br from-blue-900/20 to-slate-900/20 rounded-2xl overflow-hidden border border-blue-800/30 hover:border-cyan-500/50 transition-all hover:scale-105"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 bg-cyan-500 text-slate-950 px-3 py-1 rounded-full text-sm font-semibold">
                    {project.category}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 group-hover:text-cyan-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-gray-400 text-sm mb-4">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech: string, index: number) => (
                      <span
                        key={index}
                        className="text-xs bg-blue-900/40 px-3 py-1 rounded-full border border-blue-700/50"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skill Section */}
      <section id="skill" className="min-h-screen flex items-center justify-center px-4 py-20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl h-24 font-bold text-center mb-12 bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
            Skill
          </h2>
          <div className="items-center">
            <div className="bg-gradient-to-br from-blue-900/30 to-slate-900/30 p-8 rounded-2xl border border-blue-800/30 backdrop-blur-sm hover:scale-105 transition-transform">
              <h3 className="text-2xl font-bold mb-4">
                TECHNICAL SKILL
              </h3>
              <div className="text-gray-300 leading-relaxed">
                <p>
                   Front-End: HTML, CSS, VueJS, NuxtJS, React, NextJS + Vite, Tailwind, Bootstrap5
                </p>
                <p>
                  Back-End: NodeJS(Express), Golang, C#.NET(practice)
                </p>
                <p>
                  Database: MongDB, MySQL
                </p>
                <p>
                  Programming language: Javascript, Typescript, Python
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="min-h-screen flex items-center justify-center px-4 py-20">
        <div className="max-w-4xl mx-auto w-full">
          <h2 className="text-4xl md:text-5xl h-24 font-bold text-center mb-12 bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
            Contract
          </h2>
          <div>
            <div className="space-y-6">
              <div className="bg-gradient-to-br from-blue-900/20 to-slate-900/20 p-6 rounded-xl border border-blue-800/30 hover:border-cyan-500/50 transition-colors">
                <Mail className="text-cyan-400 mb-2" size={32} />
                <h3 className="font-semibold mb-1">Email</h3>
                <p className="text-gray-400">plome11170@gmail.com</p>
              </div>
              <div className="bg-gradient-to-br from-blue-900/20 to-slate-900/20 p-6 rounded-xl border border-blue-800/30 hover:border-cyan-500/50 transition-colors">
                <Phone className="text-cyan-400 mb-2" size={32} />
                <h3 className="font-semibold mb-1">Phone</h3>
                <p className="text-gray-400">+66 88 156 7012</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Project Popup Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="bg-gradient-to-br from-slate-900 to-blue-950 rounded-2xl max-w-3xl w-full border border-cyan-500/30 overflow-hidden animate-scaleIn"
            onClick={(e: React.MouseEvent<HTMLDivElement>) => e.stopPropagation()}
          >
            <div className="relative">
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                className="w-full h-64 object-cover"
              />
            </div>
            <div className="p-8">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-3xl font-bold mb-2">{selectedProject.title}</h3>
                  <span className="bg-cyan-500/20 text-cyan-400 px-3 py-1 rounded-full text-sm">
                    {selectedProject.category}
                  </span>
                </div>
              </div>
              <p className="text-gray-300 mb-6 leading-relaxed">{selectedProject.description}</p>
              <div className="mb-6">
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tech.map((tech: string, index: number) => (
                    <span
                      key={index}
                      className="bg-blue-900/40 px-4 py-2 rounded-lg border border-blue-700/50"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-slate-950 border-t border-blue-900/30 py-8 text-center text-gray-400">
        <p>© 2024 Portfolio. Made with ❤️ and React</p>
      </footer>
    </div>
  );
}