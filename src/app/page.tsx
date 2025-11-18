'use client';
import React, { useState } from 'react';
import {
  Mail,
  Phone,
  Globe,
  User,
  Menu,
  X,
  Camera,
  Book,
  Bike,
  Gamepad2,
  Crown,
  Film
} from 'lucide-react';

// Marquee Component
const Marquee = ({ children, speed = 70 }: { children: React.ReactNode, speed?: number }) => {
  return (
    <div className="relative overflow-hidden bg-gray-100 py-8">
      {/* Gradient fades */}
      <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-gray-100 to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-gray-100 to-transparent z-10 pointer-events-none" />

      {/* Marquee content - duplicated for seamless loop */}
      <div
        className="flex gap-8 animate-scroll hover:pause"
        style={{
          animation: `scroll ${speed}s linear infinite`,
        }}
      >
        {children}
        {children}
      </div>

      <style>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        
        .animate-scroll {
          animation: scroll ${speed}s linear infinite;
        }
        
        .animate-scroll:hover {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  );
};

// Client Logo Component
const ClientLogo = ({ name, imageSrc }: { name: string, imageSrc?: string }) => (
  <div className="flex flex-col items-center justify-center min-w-[200px] px-4">
    <div className="w-32 h-32 rounded-full bg-white shadow-lg flex items-center justify-center overflow-hidden">
      {imageSrc ? (
        <img src={imageSrc} alt={name} className="w-full h-full object-cover" />
      ) : (
        <div className="text-4xl font-bold text-blue-600">{name.charAt(0)}</div>
      )}
    </div>
    <span className="mt-3 text-sm font-medium text-gray-700">{name}</span>
  </div>
);

// Main Portfolio Component
export default function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Education', href: '#education' },
    { label: 'Experience', href: '#experience' },
    { label: 'Portfolio', href: '#portfolio' },
    { label: 'Contact', href: '#contact' },
  ];

  const hobbies = [
    { icon: Camera, label: "Photography" },
    { icon: Book, label: "Books" },
    { icon: Bike, label: "Cycling" },
    { icon: Gamepad2, label: "Video Games" },
    { icon: Crown, label: "Chess" },
    { icon: Film, label: "Movies" },
  ];

  const skills = [
    { label: "Photoshop", level: 95 },
    { label: "Premiere Pro", level: 90 },
    { label: "Illustrator", level: 85 },
    { label: "After Effects", level: 80 },
    { label: "Cinema 4D", level: 75 },
  ];

  const clients = [
    { name: 'Debonairs Pizza' },
    { name: 'Jacobs Coffee' },
    { name: "Baizel's Shoe Care" },
    { name: 'All White Picnic' },
    { name: 'Kwandebeli School' },
    { name: 'Mr. Mabitsi' },
    { name: 'Siyabuswa' },
    { name: 'Newcastle' },
  ];

  const handleSubmit = () => {
    alert(`Thanks ${formData.name}! Message received (demo mode)`);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      {/* Header */}
      <header className="sticky top-0 bg-white shadow-sm z-50">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Hamburger menu icon */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="p-2 hover:bg-gray-100 rounded transition"
            >
              <div className="w-6 h-5 flex flex-col justify-between">
                <span className="w-full h-0.5 bg-cyan-400"></span>
                <span className="w-full h-0.5 bg-cyan-400"></span>
                <span className="w-full h-0.5 bg-cyan-400"></span>
              </div>
            </button>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <a href="#home" className="text-gray-900 hover:text-cyan-400 transition-colors duration-200 font-medium">
                Home
              </a>
              <a href="#about" className="text-gray-600 hover:text-cyan-400 transition-colors duration-200">
                About
              </a>
              <a href="#skills" className="text-gray-600 hover:text-cyan-400 transition-colors duration-200">
                Service
              </a>
              <a href="#contact" className="text-gray-600 hover:text-cyan-400 transition-colors duration-200">
                Contact
              </a>
            </nav>

            {/* Decorative dots */}
            <div className="grid grid-cols-3 gap-1.5">
              {[...Array(9)].map((_, i) => (
                <div key={i} className="w-1.5 h-1.5 bg-gray-800 rounded-sm"></div>
              ))}
            </div>
          </div>

          {/* Mobile Menu */}
          {menuOpen && (
            <nav className="md:hidden mt-4 pb-4 space-y-2 border-t border-gray-200 pt-4">
              <a
                href="#home"
                onClick={() => setMenuOpen(false)}
                className="block py-2 px-4 text-gray-900 hover:bg-gray-100 rounded transition"
              >
                Home
              </a>
              <a
                href="#about"
                onClick={() => setMenuOpen(false)}
                className="block py-2 px-4 text-gray-600 hover:bg-gray-100 rounded transition"
              >
                About
              </a>
              <a
                href="#skills"
                onClick={() => setMenuOpen(false)}
                className="block py-2 px-4 text-gray-600 hover:bg-gray-100 rounded transition"
              >
                Service
              </a>
              <a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="block py-2 px-4 text-gray-600 hover:bg-gray-100 rounded transition"
              >
                Contact
              </a>
            </nav>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="relative bg-black text-white overflow-hidden min-h-[600px] flex items-center">
        {/* Diagonal cyan accent */}
        <div className="absolute left-0 top-0 bottom-0 w-1/2 flex items-center justify-end">
          <div className="relative w-full h-full">
            <div
              className="absolute right-0 top-0 bottom-0 w-32 bg-cyan-400"
              style={{
                clipPath: 'polygon(0 0, 100% 0, 100% 100%, 40% 100%)',
              }}
            />
          </div>
        </div>

        <div className="relative w-full max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center">
          {/* Left side - Image */}
          <div className="w-full md:w-1/2 flex justify-center md:justify-start mb-8 md:mb-0 z-10">
            <div className="relative">
              <div className="w-72 h-96 md:w-96 md:h-[500px] bg-gradient-to-br from-gray-800 to-gray-900 flex items-end justify-center overflow-hidden">
                {/* Placeholder for profile image */}
                <div className="w-full h-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-8xl font-bold">
                  M
                </div>
        {/* Mobile dropdown */}
        {menuOpen && (
          <div className="md:hidden bg-blue-600/95 border-t border-blue-700">
            <div className="max-w-7xl mx-auto px-4 py-3 flex flex-col">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="py-2 px-2 rounded hover:bg-blue-700/40"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* Add padding-top so anchored sections don't hide under the sticky header */}
      <main className="pt-0">
        {/* Hero */}
        <section id="home" className="bg-blue-500 text-white py-12 md:py-20">
          <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center gap-8">
            <Image
              src="/images/profile-photo.jpg"
              alt="Mduduzi Masemula"
              className="w-40 h-40 md:w-48 md:h-48 rounded-full object-cover flex-shrink-0"
            />
            <div>
              <h1 className="text-3xl md:text-4xl font-bold">Mduduzi Masemula</h1>
              <p className="text-lg md:text-xl mt-2">Self-Taught Graphic Designer</p>
              <p className="mt-1">Pretoria / Johannesburg</p>
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="py-12 pt-20 md:py-16 text-gray-800">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center">About Me</h2>
            <span className="text-sm font-pacifico md:text-xl">A passionate, Self-Taught, and detail-oriented Graphic/Digital Designer from Johannesburg, South Africa. I
              specialize in 2D and 3D designs, brand identity, and digital media. With over 8 years of hands-on experience,
              I help businesses communicate visually and build memorable brands.
              My work is inspired by movement, emotion, and purpose because great design moves people
            </span>
            <div className="grid md:grid-cols-2 gap-8">
              {/* <div>
                <h3 className="text-xl font-semibold mb-2">Profile</h3>
                <ul className="list-disc pl-5 space-y-1 text-sm md:text-base">
                  <li>Date of Birth: 30 March 2001</li>
                  <li>Gender: Male</li>
                  <li>Nationality: African</li>
                  <li>Marital Status: Single</li>
                  <li>Religion: Christianity</li>
                  <li>Health Status: Good</li>
                  <li>Criminal Record: None</li>
                  <li>License: Code 10</li>
                </ul>
              </div> */}

              <div>

              </div>
            </div>
          </div>

          {/* Right side - Text */}
          <div className="w-full md:w-1/2 bg-gray-900 p-8 md:p-12 z-10">
            <div className="text-sm text-gray-400 mb-2 tracking-wider">Graphic / Digital Designer</div>
            <h1 className="text-5xl md:text-7xl font-bold mb-4">
              PORT<span className="text-cyan-400">FOLIO</span>
            </h1>
            <div className="w-32 h-0.5 bg-white mb-6"></div>
            <p className="text-gray-300 mb-6">3D Designer Specialist. Designs In Motion</p>

            <div className="absolute bottom-8 right-8 text-right text-sm text-gray-400">
              <div>Present By: <span className="text-white font-semibold">Mduduzi Masemula</span></div>
            </div>
          </div>
        </div>

        {/* Decorative dots in top right */}
        <div className="absolute top-8 right-8 grid grid-cols-3 gap-2">
          {[...Array(9)].map((_, i) => (
            <div key={i} className="w-2 h-2 bg-gray-700 rounded-sm"></div>
          ))}
        </div>

        {/* Section number */}
        <div className="absolute bottom-8 left-8 text-6xl font-bold text-gray-800">01</div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-8 text-gray-800">About Me</h2>
          <div className="max-w-3xl mx-auto">
            <p className="text-lg text-gray-700 leading-relaxed text-center italic font-light">
              "A passionate, Self-Taught, and detail-oriented Graphic/Digital Designer from Johannesburg, South Africa.
              I specialize in 2D and 3D designs, brand identity, and digital media. With over 8 years of hands-on experience,
              I help businesses communicate visually and build memorable brands. My work is inspired by movement, emotion,
              and purpose because great design moves people."
            </p>
          </div>

          {/* Hobbies */}
          <div className="mt-16">
            <h3 className="text-3xl font-bold text-center mb-8 text-gray-800">Hobbies & Interests</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
              {hobbies.map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 p-6 flex flex-col items-center gap-3 hover:-translate-y-1"
                >
                  <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center">
                    <Icon className="w-8 h-8 text-blue-600" />
                  </div>
                  <span className="text-sm font-medium text-gray-700 text-center">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="bg-gray-100 py-20">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">Professional Skills</h2>
          <div className="max-w-3xl mx-auto space-y-6">
            {skills.map(({ label, level }) => (
              <div key={label} className="bg-white rounded-lg p-6 shadow-md">
                <div className="flex justify-between mb-3">
                  <span className="font-semibold text-gray-800">{label}</span>
                  <span className="text-blue-600 font-bold">{level}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-blue-500 to-blue-600 h-full rounded-full transition-all duration-1000"
                    style={{ width: `${level}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Clients Marquee */}
      <section id="clients" className="py-16">
        <h2 className="text-4xl font-bold text-center mb-8 text-gray-800">Trusted By</h2>
        <Marquee speed={24}>
          {clients.map((client, index) => (
            <ClientLogo key={index} name={client.name} />
          ))}
        </Marquee>
      </section>

      {/* Contact Section */}
      <section id="contact" className="bg-gradient-to-br from-blue-600 to-blue-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12">Get in Touch</h2>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Contact Info */}
            <div className="space-y-6">
              <h3 className="text-2xl font-semibold mb-6">Contact Information</h3>

              <div className="flex items-center gap-4 bg-white/10 rounded-lg p-4">
                <Phone className="w-6 h-6" />
                <div>
                  <div className="text-sm text-blue-200">Phone</div>
                  <div className="font-medium">+27 82 832 5262</div>
                </div>
              </div>

              <div className="flex items-center gap-4 bg-white/10 rounded-lg p-4">
                <Mail className="w-6 h-6" />
                <div>
                  <div className="text-sm text-blue-200">Email</div>
                  <div className="font-medium">info@duzzydesigns.com</div>
                </div>
              </div>

              <div className="flex items-center gap-4 bg-white/10 rounded-lg p-4">
                <Globe className="w-6 h-6" />
                <div>
                  <div className="text-sm text-blue-200">Website</div>
                  <div className="font-medium">www.duzzydesigns.com</div>
                </div>
              </div>

              <div className="flex items-center gap-4 bg-white/10 rounded-lg p-4">
                <User className="w-6 h-6" />
                <div>
                  <div className="text-sm text-blue-200">Social</div>
                  <div className="font-medium">@DuzzyDesigns</div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white rounded-xl shadow-2xl p-8">
              <div className="space-y-6">
                <div>
                  <label className="block text-gray-700 font-medium mb-2">Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition text-gray-800"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-medium mb-2">Email</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition text-gray-800"
                    placeholder="you@example.com"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-medium mb-2">Message</label>
                  <textarea
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition resize-none text-gray-800"
                    placeholder="Write your message here..."
                  />
                </div>

                <button
                  onClick={handleSubmit}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition-colors duration-200"
                >
                  Send Message
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-8">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p>&copy; {new Date().getFullYear()} Mduduzi Masemula. All rights reserved.</p>
        </div>
      </footer>
        </section>

    </div>
  );
}
