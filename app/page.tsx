"use client";
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Github, Mail, MapPin, Phone, ExternalLink, Code,
  Layers, Shield, Terminal, Cpu, Globe, Server,
  ChevronRight, Sparkles, Zap, Award, Briefcase,
  Users, TrendingUp, Code2, Smartphone, Database,
  Cloud, Cpu as CpuIcon, Network,
  Sun, Moon
} from 'lucide-react';
import { TypeAnimation } from 'react-type-animation';

const ModernPortfolio = () => {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    // Check for saved theme preference
    const savedTheme = localStorage.getItem('portfolio-theme');
    if (savedTheme === 'dark') {
      setDarkMode(true);
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, []);

  const toggleDarkMode = () => {
    if (darkMode) {
      setDarkMode(false);
      document.documentElement.classList.remove('dark');
      localStorage.setItem('portfolio-theme', 'light');
    } else {
      setDarkMode(true);
      document.documentElement.classList.add('dark');
      localStorage.setItem('portfolio-theme', 'dark');
    }
  };

  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  const projects = [
    {
      title: "E-Commerce Platform",
      description: "Full-stack e-commerce solution with Next.js & Laravel",
      tags: ["Next.js", "Laravel", "Stripe", "PostgreSQL"],
      imageColor: "from-blue-500 to-cyan-500"
    },
    {
      title: "Real-time Dashboard",
      description: "Analytics dashboard with live data visualization",
      tags: ["React", "TypeScript", "WebSocket", "Chart.js"],
      imageColor: "from-purple-500 to-pink-500"
    },
    {
      title: "IoT Management System",
      description: "Microcontroller monitoring and control interface",
      tags: ["Vue.js", "Python", "MQTT", "Raspberry Pi"],
      imageColor: "from-emerald-500 to-teal-500"
    }
  ];

  const stats = [
    { label: "Projects Completed", value: "25+", icon: <Code2 className="w-5 h-5" /> },
    { label: "Years Experience", value: "4+", icon: <TrendingUp className="w-5 h-5" /> },
    { label: "Happy Clients", value: "15+", icon: <Users className="w-5 h-5" /> },
    { label: "Code Commits", value: "1.2k+", icon: <Github className="w-5 h-5" /> }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-gray-950 dark:via-black dark:to-gray-900 text-gray-800 dark:text-gray-100 selection:bg-blue-500/30 overflow-x-hidden transition-colors duration-300">

      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/5 dark:bg-blue-500/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/5 dark:bg-purple-500/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-3/4 left-3/4 w-64 h-64 bg-emerald-500/5 dark:bg-emerald-500/5 rounded-full blur-3xl animate-pulse delay-2000"></div>
      </div>

      {/* Floating Navigation */}
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="fixed top-4 left-1/2 -translate-x-1/2 w-[95%] max-w-6xl z-50 rounded-2xl bg-white/80 dark:bg-white/5 backdrop-blur-xl border border-gray-200/50 dark:border-white/10"
      >
        <div className="container mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full animate-pulse"></div>
            <span className="font-bold text-xl tracking-tighter text-gray-900 dark:text-white">Mr.com<span className="text-blue-500 dark:text-blue-400">.</span></span>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-8">
              <a href="#about" className="text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-white transition-all hover:scale-105">About</a>
              <a href="#skills" className="text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-white transition-all hover:scale-105">Skills</a>
              <a href="#projects" className="text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-white transition-all hover:scale-105">Projects</a>
              <a href="#experience" className="text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-white transition-all hover:scale-105">Experience</a>
              <a href="#contact" className="text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-white transition-all hover:scale-105">Contact</a>
            </div>

            {/* Dark Mode Toggle */}
            <motion.button
              onClick={toggleDarkMode}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-10 h-10 rounded-xl bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 flex items-center justify-center hover:bg-gray-200 dark:hover:bg-white/10 transition-all"
              aria-label="Toggle dark mode"
            >
              {darkMode ? (
                <Sun className="w-5 h-5 text-yellow-500" />
              ) : (
                <Moon className="w-5 h-5 text-gray-700" />
              )}
            </motion.button>

            <motion.a
              href="mailto:muazu0024@gmail.com"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-2.5 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-xl text-sm font-bold text-white hover:shadow-[0_0_30px_rgba(37,99,235,0.3)] transition-all"
            >
              <span className="flex items-center gap-2">
                <Mail size={16} />
                Get In Touch
              </span>
            </motion.a>
          </div>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 pb-32 overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="lg:w-1/2"
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-blue-500/20 to-cyan-500/20 border border-blue-500/30 mb-8"
              >
                <Sparkles className="w-4 h-4 text-blue-500 dark:text-blue-400" />
                <span className="text-sm font-medium text-blue-600 dark:text-blue-300">Fullstack Developer</span>
              </motion.div>


              <motion.img
                src="/me.jpg"
                alt="Muazu Ibrahim Ahmad"
                initial={{ opacity: 0, y: 20, scale: 0.8 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: 0.3, duration: 0.6 }}
                className="w-70 h-70 md:w-86 md:h-86 lg:w-94 lg:h-94 rounded-full object-cover shadow-xl shadow-blue-200/40 mx-auto"
              />
              <br />

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-xl md:text-2xl text-gray-600 dark:text-gray-400 mb-4 h-12"
              >
                <TypeAnimation
                  sequence={[
                    'Building modern web applications',
                    2000,
                    'Crafting seamless user experiences',
                    2000,
                    'Developing scalable backend systems',
                    2000,
                    'Securing digital infrastructure',
                    2000,
                  ]}
                  wrapper="span"
                  speed={50}
                  repeat={Infinity}
                  className="font-medium"
                />
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="text-lg text-gray-600 dark:text-gray-400 mb-10 max-w-2xl leading-relaxed"
              >
                Specializing in <span className="text-gray-900 dark:text-white font-semibold">Next.js</span>, <span className="text-gray-900 dark:text-white font-semibold">React</span>, and <span className="text-gray-900 dark:text-white font-semibold">Laravel</span> development.
                Currently pursuing BSc in Cyber Security at Nigerian Army University Biu.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="flex flex-wrap gap-4 mb-12"
              >
                {stats.map((stat, index) => (
                  <div key={index} className="flex items-center gap-3 bg-white dark:bg-white/5 rounded-xl px-4 py-3 border border-gray-200 dark:border-white/10 shadow-sm">
                    <div className="text-blue-500 dark:text-blue-400">
                      {stat.icon}
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</div>
                      <div className="text-xs text-gray-500 dark:text-gray-400">{stat.label}</div>
                    </div>
                  </div>
                ))}
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                className="flex flex-wrap gap-4"
              >
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="group relative px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-xl font-bold text-white overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <span className="relative flex items-center gap-2">
                    View Projects
                    <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </motion.button>

                <motion.a
                  href="https://drive.google.com/uc?export=download&id=1xArBdG_SZgqyg6LuY9NSVnz40vQmxBWl"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-white dark:bg-white/5 rounded-xl font-bold border border-gray-200 dark:border-white/10 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-white/10 transition-all shadow-sm inline-block cursor-pointer"
                >
                  Download CV
                </motion.a>
              </motion.div>
            </motion.div>

            {/* Right Content - Animated Visual */}
            <motion.div
              initial={{ opacity: 0, x: 50, rotate: 5 }}
              animate={{ opacity: 1, x: 0, rotate: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="lg:w-1/2 relative"
            >
              <div className="relative w-full max-w-2xl mx-auto">
                {/* Floating Elements */}
                <motion.div
                  animate={{ y: [0, -20, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="absolute -top-10 -left-10 w-40 h-40 bg-gradient-to-br from-blue-500/20 to-transparent rounded-3xl rotate-12"
                />

                <motion.div
                  animate={{ y: [0, 20, 0] }}
                  transition={{ duration: 4, repeat: Infinity, delay: 0.5 }}
                  className="absolute -bottom-10 -right-10 w-48 h-48 bg-gradient-to-br from-cyan-500/20 to-transparent rounded-3xl -rotate-12"
                />

                {/* Main Card */}
                <div className="relative bg-gradient-to-br from-white to-gray-50 dark:from-gray-900 dark:to-black rounded-[2rem] p-8 border border-gray-200 dark:border-white/10 shadow-sm">
                  <div className="absolute top-4 right-4 flex gap-2">
                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  </div>

                  <div className="mt-8 space-y-6">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center">
                        <Terminal className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="font-bold text-gray-900 dark:text-white">Fullstack Developer</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Muazu Ibrahim Ahmad</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-gray-50 dark:bg-white/5 rounded-xl p-4">
                        <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">8+</div>
                        <div className="text-xs text-gray-500 dark:text-gray-400">Tech Stacks</div>
                      </div>
                      <div className="bg-gray-50 dark:bg-white/5 rounded-xl p-4">
                        <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">4+</div>
                        <div className="text-xs text-gray-500 dark:text-gray-400">Years Experience</div>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600 dark:text-gray-400">Frontend</span>
                        <span className="text-sm font-bold text-blue-500 dark:text-blue-400">95%</span>
                      </div>
                      <div className="h-2 bg-gray-200 dark:bg-white/10 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: "95%" }}
                          transition={{ duration: 1, delay: 1 }}
                          className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full"
                        />
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600 dark:text-gray-400">Backend</span>
                        <span className="text-sm font-bold text-emerald-500 dark:text-emerald-400">90%</span>
                      </div>
                      <div className="h-2 bg-gray-200 dark:bg-white/10 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: "90%" }}
                          transition={{ duration: 1, delay: 1.2 }}
                          className="h-full bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 relative">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 mb-4">
              <Briefcase className="w-4 h-4" />
              <span className="text-sm font-medium">Portfolio</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
              Featured <span className="bg-gradient-to-r from-blue-500 to-cyan-500 dark:from-blue-400 dark:to-cyan-400 bg-clip-text text-transparent">Projects</span>
            </h2>
            <p className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto">
              Showcasing my recent work in web development and fullstack applications
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                whileHover={{ y: -10 }}
                className="group relative bg-gradient-to-b from-white to-gray-50 dark:from-white/5 dark:to-transparent rounded-2xl border border-gray-200 dark:border-white/10 overflow-hidden shadow-sm dark:shadow-lg hover:shadow-lg transition-all duration-300"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                <div className={`h-48 ${project.imageColor} relative overflow-hidden`}>
                  <div className="absolute inset-0 bg-black/20"></div>
                  <div className="absolute top-4 right-4">
                    <ExternalLink className="w-5 h-5 text-white/50 group-hover:text-white transition-colors" />
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">{project.title}</h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">{project.description}</p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag, tagIndex) => (
                      <span
                        key={tagIndex}
                        className="px-3 py-1 bg-gray-100 dark:bg-white/5 rounded-lg text-xs text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-white/10"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <motion.button
                    whileHover={{ x: 5 }}
                    className="text-blue-500 dark:text-blue-400 text-sm font-medium flex items-center gap-1 group-hover:text-blue-600 dark:group-hover:text-blue-300 transition-colors"
                  >
                    View Details
                    <ChevronRight className="w-4 h-4" />
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-24 relative">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 mb-4">
              <Zap className="w-4 h-4" />
              <span className="text-sm font-medium">Expertise</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
              Technical <span className="bg-gradient-to-r from-blue-500 to-cyan-500 dark:from-blue-400 dark:to-cyan-400 bg-clip-text text-transparent">Skills</span>
            </h2>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="bg-gradient-to-b from-white to-gray-50 dark:from-white/5 dark:to-transparent rounded-2xl border border-gray-200 dark:border-white/10 p-8 shadow-sm"
            >
              <div className="w-14 h-14 bg-gradient-to-br from-blue-500/20 to-blue-600/20 dark:from-blue-500/20 dark:to-blue-600/20 rounded-2xl flex items-center justify-center mb-6">
                <Globe className="w-7 h-7 text-blue-500 dark:text-blue-400" />
              </div>
              <h3 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">Frontend Development</h3>
              <div className="space-y-4">
                {['Next.js', 'React.js', 'Vue.js', 'TypeScript', 'Tailwind CSS', 'JavaScript'].map((skill, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <span className="text-gray-700 dark:text-gray-300">{skill}</span>
                    <div className="w-24 h-2 bg-gray-200 dark:bg-white/10 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${85 + index * 2}%` }}
                        transition={{ duration: 1, delay: index * 0.1 }}
                        className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="bg-gradient-to-b from-white to-gray-50 dark:from-white/5 dark:to-transparent rounded-2xl border border-gray-200 dark:border-white/10 p-8 shadow-sm"
            >
              <div className="w-14 h-14 bg-gradient-to-br from-emerald-500/20 to-emerald-600/20 dark:from-emerald-500/20 dark:to-emerald-600/20 rounded-2xl flex items-center justify-center mb-6">
                <Server className="w-7 h-7 text-emerald-500 dark:text-emerald-400" />
              </div>
              <h3 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">Backend Development</h3>
              <div className="space-y-4">
                {['Laravel', 'PHP', 'REST APIs', 'MySQL', 'PostgreSQL', 'Node.js'].map((skill, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <span className="text-gray-700 dark:text-gray-300">{skill}</span>
                    <div className="w-24 h-2 bg-gray-200 dark:bg-white/10 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${80 + index * 3}%` }}
                        transition={{ duration: 1, delay: index * 0.1 }}
                        className="h-full bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="bg-gradient-to-b from-white to-gray-50 dark:from-white/5 dark:to-transparent rounded-2xl border border-gray-200 dark:border-white/10 p-8 shadow-sm"
            >
              <div className="w-14 h-14 bg-gradient-to-br from-purple-500/20 to-purple-600/20 dark:from-purple-500/20 dark:to-purple-600/20 rounded-2xl flex items-center justify-center mb-6">
                <Shield className="w-7 h-7 text-purple-500 dark:text-purple-400" />
              </div>
              <h3 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">Tools & Others</h3>
              <div className="space-y-4">
                {['Git/GitHub', 'Docker', 'AWS', 'Cyber Security', 'Networking', 'Microcontrollers'].map((skill, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <span className="text-gray-700 dark:text-gray-300">{skill}</span>
                    <div className="w-24 h-2 bg-gray-200 dark:bg-white/10 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${75 + index * 4}%` }}
                        transition={{ duration: 1, delay: index * 0.1 }}
                        className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-24 relative">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 mb-4">
              <Award className="w-4 h-4" />
              <span className="text-sm font-medium">Journey</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
              Work <span className="bg-gradient-to-r from-blue-500 to-cyan-500 dark:from-blue-400 dark:to-cyan-400 bg-clip-text text-transparent">Experience</span>
            </h2>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            {/* Current Role */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="relative pl-8 pb-12 last:pb-0 group"
            >
              <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500/50 via-blue-400/50 to-transparent"></div>
              <div className="absolute left-[-4px] top-0 w-3 h-3 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500"></div>

              <div className="bg-gradient-to-b from-white to-gray-50 dark:from-white/5 dark:to-transparent rounded-2xl border border-gray-200 dark:border-white/10 p-8 ml-4 hover:border-blue-500/30 transition-all duration-300 shadow-sm">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">Software Developer</h3>
                    <p className="text-blue-500 dark:text-blue-400 font-medium">Human Capital Managers</p>
                  </div>
                  <span className="px-4 py-2 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 text-blue-600 dark:text-blue-300 border border-blue-500/30 rounded-xl text-sm font-bold inline-flex items-center gap-2">
                    <div className="w-2 h-2 bg-blue-500 dark:bg-blue-400 rounded-full animate-pulse"></div>
                    2024 - Present
                  </span>
                </div>
                <ul className="space-y-3 text-gray-600 dark:text-gray-400">
                  <li className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-2"></div>
                    <span>Develop and maintain full-stack applications using REST APIs</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-2"></div>
                    <span>Collaborate with cross-functional teams to deliver scalable systems</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-2"></div>
                    <span>Ensure code quality and reliable API integrations across projects</span>
                  </li>
                </ul>
              </div>
            </motion.div>

            {/* Previous Role */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="relative pl-8 pb-12 last:pb-0 group"
            >
              <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-gradient-to-b from-gray-400/50 via-gray-300/50 to-transparent dark:from-gray-600/50 dark:via-gray-500/50 to-transparent"></div>
              <div className="absolute left-[-4px] top-0 w-3 h-3 rounded-full bg-gradient-to-r from-gray-400 to-gray-500 dark:from-gray-500 dark:to-gray-600"></div>

              <div className="bg-gradient-to-b from-white to-gray-50 dark:from-white/5 dark:to-transparent rounded-2xl border border-gray-200 dark:border-white/10 p-8 ml-4 hover:border-gray-400/30 dark:hover:border-gray-500/30 transition-all duration-300 shadow-sm">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">Software Developer</h3>
                    <p className="text-gray-600 dark:text-gray-400 font-medium">Briatek Computers</p>
                  </div>
                  <span className="px-4 py-2 bg-gray-100 dark:bg-gray-500/10 text-gray-600 dark:text-gray-400 border border-gray-300 dark:border-gray-500/20 rounded-xl text-sm font-bold">
                    2021 - 2023
                  </span>
                </div>
                <ul className="space-y-3 text-gray-500 dark:text-gray-500">
                  <li className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-gray-400 dark:bg-gray-500 mt-2"></div>
                    <span>Mastered Laravel, PHP, and Tailwind CSS through hands-on development</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-gray-400 dark:bg-gray-500 mt-2"></div>
                    <span>Supported engineering team in building user-focused web systems</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-gray-400 dark:bg-gray-500 mt-2"></div>
                    <span>Gained practical experience in full-stack development workflows</span>
                  </li>
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 relative">
        <div className="container mx-auto px-6">
          <div className="bg-gradient-to-br from-white to-gray-50 dark:from-gray-900 dark:to-black rounded-[2.5rem] border border-gray-200 dark:border-white/10 p-12 relative overflow-hidden shadow-sm">
            <div className="absolute top-0 right-0 p-12 opacity-5 dark:opacity-10">
              <Terminal size={200} />
            </div>

            <div className="text-center relative z-10">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-blue-500/20 to-cyan-500/20 border border-blue-500/30 mb-6"
              >
                <Mail className="w-4 h-4 text-blue-500 dark:text-blue-400" />
                <span className="text-sm font-medium text-blue-600 dark:text-blue-300">Get In Touch</span>
              </motion.div>

              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-4xl md:text-5xl font-bold mb-6 text-gray-900 dark:text-white"
              >
                Let's Build Something <span className="bg-gradient-to-r from-blue-500 to-cyan-500 dark:from-blue-400 dark:to-cyan-400 bg-clip-text text-transparent">Amazing</span>
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-gray-600 dark:text-gray-400 text-lg mb-10 max-w-2xl mx-auto"
              >
                Currently based in Gombe State, Nigeria. Available for freelance projects and remote jobs.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="flex flex-wrap justify-center gap-6 mb-12"
              >
                <a href="mailto:muazu0024@gmail.com" className="flex items-center gap-3 bg-white dark:bg-white/5 rounded-xl px-6 py-4 border border-gray-200 dark:border-white/10 hover:border-blue-500/30 transition-all group shadow-sm">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-xl flex items-center justify-center">
                    <Mail className="w-5 h-5 text-blue-500 dark:text-blue-400" />
                  </div>
                  <div className="text-left">
                    <div className="text-sm text-gray-500 dark:text-gray-400">Email</div>
                    <div className="font-bold text-gray-900 dark:text-white group-hover:text-blue-500 dark:group-hover:text-blue-300 transition-colors">
                      muazu0024@gmail.com
                    </div>
                  </div>
                </a>

                <a href="tel:+2348129882382" className="flex items-center gap-3 bg-white dark:bg-white/5 rounded-xl px-6 py-4 border border-gray-200 dark:border-white/10 hover:border-emerald-500/30 transition-all group shadow-sm">
                  <div className="w-12 h-12 bg-gradient-to-r from-emerald-500/20 to-teal-500/20 rounded-xl flex items-center justify-center">
                    <Phone className="w-5 h-5 text-emerald-500 dark:text-emerald-400" />
                  </div>
                  <div className="text-left">
                    <div className="text-sm text-gray-500 dark:text-gray-400">Phone</div>
                    <div className="font-bold text-gray-900 dark:text-white group-hover:text-emerald-500 dark:group-hover:text-emerald-300 transition-colors">
                      +234 81 2988 2382
                    </div>
                  </div>
                </a>

                <div className="flex items-center gap-3 bg-white dark:bg-white/5 rounded-xl px-6 py-4 border border-gray-200 dark:border-white/10 shadow-sm">
                  <div className="w-12 h-12 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-xl flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-purple-500 dark:text-purple-400" />
                  </div>
                  <div className="text-left">
                    <div className="text-sm text-gray-500 dark:text-gray-400">Location</div>
                    <div className="font-bold text-gray-900 dark:text-white">Gombe State, Nigeria</div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="flex justify-center"
              >
                <motion.a
                  href="mailto:muazu0024@gmail.com"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-10 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-xl font-bold text-lg text-white hover:shadow-[0_0_40px_rgba(37,99,235,0.4)] transition-all"
                >
                  Start a Conversation
                </motion.a>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <footer className="py-12 text-center border-t border-gray-200 dark:border-white/5 bg-white/50 dark:bg-transparent">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full"></div>
              <span className="font-bold text-xl text-gray-900 dark:text-white">MUAZU<span className="text-blue-500 dark:text-blue-400">.</span></span>
            </div>

            <div className="flex items-center gap-6 text-gray-600 dark:text-gray-400">
              <a href="https://github.com" className="hover:text-gray-900 dark:hover:text-white transition-colors">
                <Github className="w-5 h-5" />
              </a>
              <a href="mailto:muazu0024@gmail.com" className="hover:text-gray-900 dark:hover:text-white transition-colors">
                <Mail className="w-5 h-5" />
              </a>
              <a href="tel:+2348129882382" className="hover:text-gray-900 dark:hover:text-white transition-colors">
                <Phone className="w-5 h-5" />
              </a>
            </div>

            <div className="text-sm text-gray-500 dark:text-gray-500">
              © 2026 Muazu Ibrahim Ahmad. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default ModernPortfolio;