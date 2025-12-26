import React, { useState, useEffect } from "react";
import {
  Instagram,
  MessageCircle,
  Code,
  Sparkles,
  Zap,
  DollarSign,
  Clock,
  Wrench,
  CheckCircle,
  ArrowRight,
  Menu,
  X,
} from "lucide-react";

export default function Portfolio() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const projects = [
    {
      title: "Engagement Ceremony Website",
      description:
        "Beautiful and elegant engagement ceremony website with RSVP functionality, photo gallery, event timeline, and digital invitation. Perfect for making your special day memorable with a stunning online presence.",
      features: [
        "Digital invitations",
        "RSVP management",
        "Photo gallery",
        "Event countdown",
      ],
      icon: <Sparkles className="w-8 h-8" />,
      gradient: "from-pink-500 to-rose-500",
      link: "https://engagement-ceremony-alpha.vercel.app/", // ✅ UPDATED
    },
    {
      title: "Professional Business Website",
      description:
        "Complete business website with service showcases, client testimonials, contact forms, and SEO optimization. Designed to boost your online presence and attract more customers with modern, professional design.",
      features: [
        "Service pages",
        "Contact integration",
        "SEO optimized",
        "Mobile responsive",
      ],
      icon: <Code className="w-8 h-8" />,
      gradient: "from-blue-500 to-cyan-500",
      link: "https://jk-fancy-store.netlify.app/", // ✅ UPDATED
    },
  ];

  const skills = [
    "React.js",
    "Next.js",
    "Vue.js",
    "TypeScript",
    "Node.js",
    "Express",
    "MongoDB",
    "PostgreSQL",
    "React Native",
    "Flutter",
    "Swift",
    "Kotlin",
    "Tailwind CSS",
    "Material UI",
    "Figma",
    "Adobe XD",
    "AWS",
    "Firebase",
    "Docker",
    "Git",
  ];

  const features = [
    {
      icon: <DollarSign className="w-12 h-12" />,
      title: "Affordable Pricing",
      description:
        "Premium quality at budget-friendly rates. Get enterprise-level solutions without breaking the bank.",
    },
    {
      icon: <Clock className="w-12 h-12" />,
      title: "Quick Turnaround",
      description:
        "Fast delivery without compromising on quality. Most projects completed within 2-4 weeks.",
    },
    {
      icon: <Sparkles className="w-12 h-12" />,
      title: "Custom Designs",
      description:
        "Unique, tailored solutions that perfectly match your brand identity and business goals.",
    },
    {
      icon: <Wrench className="w-12 h-12" />,
      title: "Ongoing Support",
      description:
        "Comprehensive maintenance, updates, and technical support whenever you need it.",
    },
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "CEO, TechStart",
      content:
        "Mehek Naaz IT Team delivered an exceptional e-commerce platform. The quality exceeded our expectations!",
      rating: 5,
    },
    {
      name: "Ahmed Khan",
      role: "Founder, GrowthHub",
      content:
        "Professional, affordable, and incredibly fast. Our new website has increased conversions by 200%.",
      rating: 5,
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
      {/* Navigation */}
      <nav
        className={`fixed w-full z-50 transition-all duration-300 ${
          scrolled
            ? "bg-slate-900/95 backdrop-blur-lg shadow-lg"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                <Code className="w-6 h-6" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Mehek Naaz IT
              </span>
            </div>

            <div className="hidden md:flex space-x-8">
              <a
                href="#home"
                className="hover:text-purple-400 transition-colors"
              >
                Home
              </a>
              <a
                href="#services"
                className="hover:text-purple-400 transition-colors"
              >
                Services
              </a>
              <a
                href="#projects"
                className="hover:text-purple-400 transition-colors"
              >
                Projects
              </a>
              <a
                href="#contact"
                className="hover:text-purple-400 transition-colors"
              >
                Contact
              </a>
            </div>

            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden"
            >
              {isMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-slate-900/95 backdrop-blur-lg">
            <div className="px-4 pt-2 pb-4 space-y-2">
              <a
                href="#home"
                className="block py-2 hover:text-purple-400 transition-colors"
              >
                Home
              </a>
              <a
                href="#services"
                className="block py-2 hover:text-purple-400 transition-colors"
              >
                Services
              </a>
              <a
                href="#projects"
                className="block py-2 hover:text-purple-400 transition-colors"
              >
                Projects
              </a>
              <a
                href="#contact"
                className="block py-2 hover:text-purple-400 transition-colors"
              >
                Contact
              </a>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center space-y-8 animate-fade-in">
            <div className="inline-block">
              <h1 className="text-5xl md:text-7xl font-bold mb-4 bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent animate-gradient">
                Mehek Naaz IT Team
              </h1>
              <div className="h-1 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"></div>
            </div>

            <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto">
              Transforming Ideas Into Powerful Digital Solutions
            </p>

            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
              Professional web and mobile development services that bring your
              vision to life with cutting-edge technology and stunning design
            </p>

            <div className="flex flex-wrap justify-center gap-4 pt-4">
              <a
                href="#contact"
                className="px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full font-semibold hover:shadow-2xl hover:scale-105 transition-all duration-300 flex items-center space-x-2"
              >
                <span>Get Started</span>
                <ArrowRight className="w-5 h-5" />
              </a>
              <a
                href="#projects"
                className="px-8 py-4 bg-white/10 backdrop-blur-sm rounded-full font-semibold hover:bg-white/20 transition-all duration-300 border border-white/20"
              >
                View Projects
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Special Offer Banner */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 rounded-3xl p-8 md:p-12 shadow-2xl">
            <div className="text-center space-y-6">
              <div className="flex justify-center">
                <div className="bg-yellow-400 text-purple-900 px-6 py-2 rounded-full font-bold text-sm">
                  🔥 LIMITED TIME OFFER
                </div>
              </div>
              <h2 className="text-3xl md:text-5xl font-bold">
                Special Pricing for New Clients!
              </h2>
              <p className="text-xl md:text-2xl">
                Get premium websites & apps at{" "}
                <span className="font-bold text-yellow-300 text-3xl">
                  UNBEATABLE PRICES
                </span>
              </p>
              <div className="flex flex-wrap justify-center gap-4 text-lg">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-6 h-6 text-green-300" />
                  <span>Custom Solutions</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-6 h-6 text-green-300" />
                  <span>Fast Delivery</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-6 h-6 text-green-300" />
                  <span>Premium Quality</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Example Projects
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              These are 2 demo examples showcasing our work. I can create
              similar professional websites for your needs at affordable prices.
              More projects available upon request!
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {projects.map((project, index) => (
              <div
                key={index}
                className="group bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10 hover:border-purple-500/50 transition-all duration-300 hover:transform hover:scale-105 hover:shadow-2xl"
              >
                <div
                  className={`w-16 h-16 bg-gradient-to-r ${project.gradient} rounded-xl flex items-center justify-center mb-4 group-hover:rotate-6 transition-transform`}
                >
                  {project.icon}
                </div>
                <h3 className="text-2xl font-bold mb-3">{project.title}</h3>
                <p className="text-gray-400 mb-4">{project.description}</p>
                <div className="space-y-2 mb-6">
                  {project.features.map((feature, i) => (
                    <div
                      key={i}
                      className="flex items-center space-x-2 text-sm text-gray-300"
                    >
                      <CheckCircle className="w-4 h-4 text-green-400" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-white/10">
                  <span className="inline-block bg-gradient-to-r from-green-400 to-emerald-400 text-slate-900 px-4 py-2 rounded-full text-sm font-bold">
                    DEMO #{index + 1}
                  </span>
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-2 text-purple-400 hover:text-purple-300 transition-colors"
                  >
                    <span className="text-sm font-semibold">View Demo</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="services" className="py-20 px-4 sm:px-6 lg:px-8 bg-black/20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Technical Expertise
            </h2>
            <p className="text-xl text-gray-400">
              Cutting-edge technologies for modern solutions
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {skills.map((skill, index) => (
              <div
                key={index}
                className="bg-white/5 backdrop-blur-lg rounded-xl p-4 text-center border border-white/10 hover:border-purple-500/50 hover:bg-white/10 transition-all duration-300 hover:transform hover:scale-110"
              >
                <span className="font-semibold">{skill}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Why Choose Mehek Naaz IT?
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="text-center space-y-4 p-6 bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10 hover:border-purple-500/50 transition-all duration-300"
              >
                <div className="flex justify-center text-purple-400">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold">{feature.title}</h3>
                <p className="text-gray-400">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-black/20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Client Success Stories
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-white/10"
              >
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="text-yellow-400 text-2xl">
                      ★
                    </span>
                  ))}
                </div>
                <p className="text-lg text-gray-300 mb-6 italic">
                  "{testimonial.content}"
                </p>
                <div>
                  <p className="font-bold">{testimonial.name}</p>
                  <p className="text-sm text-gray-400">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Let's Build Something Amazing
          </h2>
          <p className="text-xl text-gray-400 mb-12">
            Ready to transform your digital presence? Get in touch for a custom
            quote!
          </p>

          <div className="flex flex-wrap justify-center gap-6">
            <a
              href="https://www.instagram.com/mehek_naaz_00?igsh=eWFkNXFpZ214cnVq"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-3 px-8 py-4 bg-gradient-to-r from-pink-500 to-rose-500 rounded-full font-semibold hover:shadow-2xl hover:scale-105 transition-all duration-300"
            >
              <Instagram className="w-6 h-6" />
              <span>Instagram</span>
            </a>
            <a
              href="https://www.snapchat.com/add/meheknaaz2240?share_id=DHWn1Sn9D18&locale=en-IN"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-3 px-8 py-4 bg-gradient-to-r from-yellow-400 to-yellow-500 text-slate-900 rounded-full font-semibold hover:shadow-2xl hover:scale-105 transition-all duration-300"
            >
              <MessageCircle className="w-6 h-6" />
              <span>Snapchat</span>
            </a>
          </div>

          <p className="mt-8 text-gray-400">
            Available for projects • Fast response time • Free consultation
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 sm:px-6 lg:px-8 bg-black/30 border-t border-white/10">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex justify-center items-center space-x-2 mb-4">
            <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
              <Code className="w-5 h-5" />
            </div>
            <span className="text-xl font-bold">Mehek Naaz IT Team</span>
          </div>
          <p className="text-gray-400 mb-4">
            Professional Web & App Development Services
          </p>
          <p className="text-sm text-gray-500">
            © 2024 Mehek Naaz IT Team. All rights reserved.
          </p>
        </div>
      </footer>

      <style jsx>{`
        @keyframes gradient {
          0%,
          100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }
        .animate-gradient {
          background-size: 200% 200%;
          animation: gradient 3s ease infinite;
        }
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in {
          animation: fade-in 1s ease-out;
        }
      `}</style>
    </div>
  );
}
