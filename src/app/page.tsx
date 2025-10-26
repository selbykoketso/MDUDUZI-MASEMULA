'use client';

import { useState } from 'react';
import {
  EnvelopeIcon,
  PhoneIcon,
  GlobeAltIcon,
  UserIcon,
} from '@heroicons/react/24/solid';
import ClientMarquee from '../components/ClientMarquee'; // ensure this file exists at src/components/ClientMarquee.tsx
import { SiAdobephotoshop, SiAdobeillustrator, SiCinema4D, SiAdobepremierepro, SiAdobeaftereffects } from 'react-icons/si';
// import { FaUser, FaHome } from 'react-icons/fa'; // Font Awesome
// import { HiOutlineUser } from 'react-icons/hi';   // Heroicons
import { FaCamera, FaBook, FaBicycle, FaGamepad, FaChessKnight, FaFilm } from 'react-icons/fa';
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import Image from "next/image"

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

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
    { icon: FaCamera, label: "Photography" },
    { icon: FaBook, label: "Books" },
    { icon: FaBicycle, label: "Cycling" },
    { icon: FaGamepad, label: "Video Games" },
    { icon: FaChessKnight, label: "Chess" },
    { icon: FaFilm, label: "Movies" },
  ];

  const skills = [
    { icon: SiAdobephotoshop, label: "Photoshop" },
    { icon: SiAdobepremierepro, label: "Premiere Pro" },
    { icon: SiAdobeillustrator, label: "Illustrator" },
    { icon: SiAdobeaftereffects, label: "After Effects" },
    { icon: SiCinema4D, label: "Cinema 4D" },
  ];


  return (
    <div className="min-h-screen bg-gray-100 font-sans">
      {/* Header */}
      <header className="sticky top-0 bg-blue-600 text-white shadow-md z-50">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <a href="#home" className="text-2xl font-bold">
            Mduduzi Masemula
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center space-x-6" aria-label="Main navigation">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:underline focus:outline-none focus:ring-2 focus:ring-white/50 rounded px-2 py-1"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Mobile burger */}
          <div className="md:hidden">
            <button
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((v) => !v)}
              className="p-2 rounded-md bg-blue-700/80 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-white/50"
            >
              {menuOpen ? (
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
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

            {/* hobbies */}
            <section className="mt-10">
              <h3 className="text-2xl md:text-3xl font-bold mb-4 text-center">Hobbies</h3>
              <ul className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {hobbies.map(({ icon: Icon, label }) => (
                  <li
                    key={label}
                    className="flex items-center gap-3 p-4 rounded-lg border border-muted hover:bg-gray-50 hover:shadow-md transition-all"
                  >
                    <Icon className="h-6 w-6 text-primary" />
                    <span className="text-base font-medium">{label}</span>
                  </li>
                ))}
              </ul>
            </section>

          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="bg-gray-200 pt-20 py-12 md:py-16">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-3xl font-bold mb-8 text-center">Professional Skills</h2>
            <ul className="grid grid-cols-2 sm:grid-cols-3 gap-6 text-muted-foreground">
              {skills.map(({ icon: Icon, label }) => (
                <li
                  key={label}
                  className="rounded-lg border border-muted bg-background p-6 text-center text-primary shadow-sm transition-all hover:bg-blue-600/95 hover:shadow-md hover:text-white"
                >
                  <Icon className="w-12 h-12 mx-auto mb-3" />
                  <span className="text-base font-medium">{label}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>




        {/* Education */}
        <section id="education" className=" pt-20 py-12 md:py-16 text-gray-800">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center">Education</h2>
            <div className="bg-white p-6 rounded shadow">
              <h3 className="text-xl font-semibold">National Senior Certificate - 2019</h3>
              <p className="mt-2">Kwandebeli Combined School</p>
              <p className="mt-2 text-sm md:text-base">
                Subjects Passed: Isindebele Home Language, English First Additional Language,
                Pure Mathematics, Afrikaans Second Additional Language, Life Orientation,
                Physical Sciences, Life Sciences
              </p>
            </div>
          </div>
        </section>

        {/* Experience */}
        <section id="experience" className=" pt-20 bg-gray-200 py-12 md:py-16 text-gray-800">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center">Work Experience</h2>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white p-4 rounded shadow">
                <h3 className="font-semibold">2022: Siyabuswa Debonairs Pizza Launch</h3>
                <p className="text-sm">Kwandebeli, MP</p>
                <p className="text-sm">Phone: +27 72 556 5772</p>
              </div>

              <div className="bg-white p-4 rounded shadow">
                <h3 className="font-semibold">2023: Jacobs Coffee Campaign</h3>
                <p className="text-sm">Newcastle, DBN</p>
                <p className="text-sm">Phone: +27 76 504 1098</p>
              </div>

              <div className="bg-white p-4 rounded shadow">
                <h3 className="font-semibold">2021-2023: Baizel$apos;s Shoe Care - Partner</h3>
                <p className="text-sm">Kwandebeli, MP</p>
                <p className="text-sm">Phone: +27 79 179 8743</p>
              </div>

              <div className="bg-white p-4 rounded shadow">
                <h3 className="font-semibold">2019-2024: All White Picnic Event</h3>
                <p className="text-sm">Kwandebeli, MP</p>
                <p className="text-sm">Phone: +27 73 180 1859</p>
              </div>
            </div>

            <div className="mt-8">
              <h3 className="text-2xl md:text-3xl font-bold mb-2 text-center">References</h3>
              <div className="bg-white p-4 rounded shadow">
                <p>Mr. Mabitsi, Mathematics Teacher</p>
                <p>Kwandebeli Science Combined School</p>
                <p>Phone: +27 79 363 1844</p>
              </div>
            </div>
          </div>
        </section>

        {/* Portfolio */}
        <section id="portfolio" className=" pt-20 py-12 md:py-16 text-gray-800">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center">Portfolio</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              <div>
                <Image
                  src="/images/debonairs-poster.jpg"
                  alt="Debonairs Pizza Re-Launch Poster"
                  className="w-full rounded shadow object-cover h-56"
                />
                <p className="mt-2 text-center text-sm md:text-base">
                  Grand Re-Launch Siyabuswa Debonairs Pizza (2022)
                </p>
              </div>

              <div>
                <Image
                  src="/images/jacobs-truck.jpg"
                  alt="Jacobs Coffee Truck Branding"
                  className="w-full rounded shadow object-cover h-56"
                />
                <p className="mt-2 text-center text-sm md:text-base">
                  Jacobs Coffee Truck Branding (2023)
                </p>
              </div>

              <div>
                <Image
                  src="/images/jacobs-van.jpg"
                  alt="Jacobs Coffee Van"
                  className="w-full rounded shadow object-cover h-56"
                />
                <p className="mt-2 text-center text-sm md:text-base">
                  Jacobs Coffee Van Branding (2023)
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Clients / Marquee */}
        <h2 id="clients-heading" className="text-2xl md:text-3xl font-bold text-center mb-6">
          Clients
        </h2>
        <section className="relative left-1/2 right-1/2 w-screen -translate-x-1/2 overflow-hidden">
          <ClientMarquee />
        </section>

        {/* Contact */}
        <section id="contact" className="bg-blue-500 text-white py-12 md:py-16">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center">Contact Me</h2>

            <div className="flex flex-col md:flex-row justify-center gap-6 mb-8 text-sm md:text-base">
              <div className="flex items-center gap-2">
                <PhoneIcon className="h-5 w-5" />
                <span>+27 82 832 5262</span>
              </div>

              <div className="flex items-center gap-2">
                <EnvelopeIcon className="h-5 w-5" />
                <span>info@duzzydesigns.com</span>
              </div>

              <div className="flex items-center gap-2">
                <GlobeAltIcon className="h-5 w-5" />
                <span>www.duzzydesigns.com</span>
              </div>

              <div className="flex items-center gap-2">
                <UserIcon className="h-5 w-5" />
                <span>@DuzzyDesigns (Facebook)</span>
              </div>
            </div>

            {/* Contact form (no actual submit) */}
            <form
              className="mt-6 max-w-md mx-auto space-y-6"
              onSubmit={(e) => {
                e.preventDefault();
                alert("Thanks! Message not sent in demo.");
              }}
            >
              <div className="space-y-2">
                <Label htmlFor="name">Name</Label>
                <Input id="name" type="text" placeholder="Your name" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" placeholder="you@example.com" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="message">Message</Label>
                <Textarea id="message" placeholder="Write your message here..." rows={5} />
              </div>

              <Button type="submit" className="w-full">
                Send Message
              </Button>
            </form>

          </div>
        </section>

        {/* Footer */}
        <footer className="bg-gray-800 text-white py-6">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <p>&copy; {new Date().getFullYear()} Mduduzi Masemula. All rights reserved.</p>
          </div>
        </footer>
      </main>
    </div>
  );
}
