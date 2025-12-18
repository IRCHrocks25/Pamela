import { ArtBubblesLogo } from './components/ArtBubblesLogo';
import { ServiceAccordion } from './components/ServiceAccordion';
import { TestimonialCard } from './components/TestimonialCard';
import FreeGuideSection from './components/FreeGuideSection';
import Footer from './components/Footer';
import backgroundImage from 'figma:asset/6f934a51aee40174c6e07922a111e5e38bf5c818.png';
import logo1 from 'figma:asset/8d821d7e41a0aa8b034482d691fa29849e89bd06.png';
import logo2 from 'figma:asset/4d7af0b88e5777dff463188525753fdd27b7ab28.png';
import logo3 from 'figma:asset/777f2d578c5ad4ae02e33a8942bfe7337dec1ad5.png';
import logo4 from 'figma:asset/16bf0525508276bd7b2f54a602048d267c7863aa.png';
import logo5 from 'figma:asset/c817a53ee0cf71158a5d1f94e63d6f50fb6b5336.png';
import logo6 from 'figma:asset/da292cba0a1134779e8fa6de28388b10989d2e01.png';
import logo7 from 'figma:asset/ba2c06f5f3d559577fba9a0b9b9f0154b9c5edad.png';
import logo8 from 'figma:asset/8fa4cb96d7ebe9e4dc5403802ce5e9a4a9af40bf.png';
import logo9 from 'figma:asset/99d1df3218816d9947ce52af47731207076f85b7.png';
import logo10 from 'figma:asset/f9021d963e2023f4b14a830ec2a51609a424c8df.png';
import logo11 from 'figma:asset/64baaba79026479d80c5d14fc4f3b9cce396f09b.png';
import logo12 from 'figma:asset/7209eacab8b496b2fd339f3c965f99e2f03ea811.png';
import cardImage1 from 'figma:asset/157d9baa0f19f5b2d2354b800a5d28c52660836f.png';
import cardImage2 from 'figma:asset/fc2d9adb54ded38dcc80dc68c695092bfeba83f0.png';
import cardImage3 from 'figma:asset/abd30cfe0760aad7f0d33e0eacca175264347ef9.png';
import cardImage4 from 'figma:asset/aff1c6f9c48f877831e0b905100c78e0243ceb82.png';
import cardImage5 from 'figma:asset/89fad40893dc7d584b4783a857dfe7f5ccbef238.png';
import marqueeBackground from 'figma:asset/8be474e5e8433f3bff5f9425f9dfb43ba27e7dae.png';
import servicesImageIndividual from 'figma:asset/dd5d256bc77b411a4eab3ee8f58374a754383ce6.png';
import servicesImageTeam from 'figma:asset/0133627f4ae9dae624ba5d6472cd417c5d1b9015.png';
import servicesBackground from 'figma:asset/0a401d866addae295a67f9f60d35d123bd27369d.png';
import statisticsBackground from 'figma:asset/4fb3e4819071ccf93345e79ca444733adb86700a.png';
import pamelaImage from 'figma:asset/8106cb6dbaf939e5aa44bdd872cabdd0a10fe554.png';
import pamelaAboutImage from 'figma:asset/4e43ea4f75d967d0f9256201388a8d4de1a45e18.png';
import creativitySectionBg from 'figma:asset/ca7e6c3d8aad1d63d3d89584fb1c2a8f053aeca6.png';
import creativitySectionBgOverlay from 'figma:asset/28bb8eefffe63a4714c9631c038d770ffa3252ea.png';
import valuesBackground from 'figma:asset/44a26abb592081f2fc9c960c434b5f3c667c3951.png';
import valuesBottomGradient from 'figma:asset/141c82787b4510ab1fc202a97d6323fbeffe01f1.png';
import imgWhiteLinesComputerAreVeryThin3 from "figma:asset/d44fd27d34230201421f669cb9225de48f60b5bc.png";
import { imgWhiteLinesComputerAreVeryThin2 } from "./imports/svg-th1j6";
import blockBackground from 'figma:asset/8e6a39b9e6922e7e503948c03a950d4e5eaba01b.png';
import { Check, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { motion } from 'motion/react';

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [expandedIndividual, setExpandedIndividual] = useState<string | null>('paintSip');
  const [expandedTeam, setExpandedTeam] = useState<string | null>(null);
  
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section with Background */}
      <div 
        className="relative bg-cover bg-right md:bg-center bg-no-repeat min-h-[700px] sm:min-h-[800px] md:min-h-[900px]"
        style={{ backgroundImage: `url(${backgroundImage})` }}
      >
        {/* Navigation */}
        <nav className="relative z-20 flex items-center justify-between px-4 md:px-8 py-6 max-w-7xl mx-auto">
          <ArtBubblesLogo />
          
          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            <a href="#about" className="text-gray-700 hover:text-gray-900 transition-colors">About</a>
            <a href="#services" className="text-gray-700 hover:text-gray-900 transition-colors">Services</a>
            <a href="#testimonials" className="text-gray-700 hover:text-gray-900 transition-colors">Testimonials</a>
            <a href="#guide" className="text-gray-700 hover:text-gray-900 transition-colors">Free Guide</a>
            <a href="#contact" className="text-gray-700 hover:text-gray-900 transition-colors">Contact</a>
            <button className="bg-rose-800 text-white px-6 py-2.5 rounded-full hover:bg-rose-900 transition-colors">
              Work With Me
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="lg:hidden p-2 text-gray-700"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </nav>

        {/* Mobile Navigation Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden relative z-30 bg-white/95 backdrop-blur-md border-t border-gray-200">
            <div className="px-4 py-6 space-y-4">
              <a href="#about" className="block text-gray-700 hover:text-gray-900 transition-colors py-2">About</a>
              <a href="#services" className="block text-gray-700 hover:text-gray-900 transition-colors py-2">Services</a>
              <a href="#testimonials" className="block text-gray-700 hover:text-gray-900 transition-colors py-2">Testimonials</a>
              <a href="#guide" className="block text-gray-700 hover:text-gray-900 transition-colors py-2">Free Guide</a>
              <a href="#contact" className="block text-gray-700 hover:text-gray-900 transition-colors py-2">Contact</a>
              <button className="w-full bg-rose-800 text-white px-6 py-2.5 rounded-full hover:bg-rose-900 transition-colors">
                Work With Me
              </button>
            </div>
          </div>
        )}

        {/* Hero Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 pt-8 md:pt-16 pb-12 md:pb-24">
          {/* Left Content - Takes up left half on desktop */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-xl lg:max-w-2xl mx-auto lg:ml-0 space-y-4 md:space-y-6 lg:space-y-8"
          >
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="leading-tight"
            >
              <span className="block text-center text-[34px] sm:text-[44px] md:text-[52px]" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400 }}>Create, Connect, Transform</span>
              <span className="block italic text-center text-[34px] sm:text-[44px] md:text-[52px]" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400 }}>– One Brushstroke at a Time.</span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-center text-[25px] sm:text-[29px] md:text-[34px] text-black" 
              style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700 }}
            >
              You're invited to be real. To create. To feel.
            </motion.p>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="text-sm sm:text-base md:text-lg text-black leading-relaxed text-center" 
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              Empowering art experiences designed to awaken your creativity, calm your mind, 
              and reconnect you to yourself and those around you. With a rich blend of intuition, 
              color, and community, every session becomes an invitation to rediscover the wisdom 
              already within you.
            </motion.p>
            
            <motion.button 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.8 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className="bg-rose-800 text-white px-4 sm:px-6 md:px-8 py-3 md:py-4 rounded-full hover:bg-rose-900 transition-colors mt-2 md:mt-4 lg:mt-6 flex items-center gap-2 text-xs sm:text-sm md:text-base mx-auto" 
              style={{ fontWeight: 400 }}
            >
              <span className="text-base md:text-lg">+</span>
              <span className="leading-snug">Begin Your Creative Return. Leave with more than a Painting.</span>
            </motion.button>
          </motion.div>
        </div>
      </div>

      {/* Light Pink Accent Section Below */}
      <div className="bg-pink-100/60"></div>

      {/* Logo Marquee Section */}
      <div 
        className="relative z-10 py-8 md:py-10 overflow-hidden bg-cover bg-center"
        style={{ backgroundImage: `url(${marqueeBackground})` }}
      >
        <div className="absolute inset-0 backdrop-blur-sm"></div>
        <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-pink-100/80 to-transparent z-10"></div>
        <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-pink-100/80 to-transparent z-10"></div>
        
        <div className="relative flex animate-marquee-smooth">
          <div className="flex items-center gap-12 md:gap-16 px-6 md:px-8">
            <img src={logo1} alt="Partner logo" className="h-12 md:h-14 w-auto object-contain drop-shadow-[0_2px_8px_rgba(0,0,0,0.15)] hover:drop-shadow-[0_4px_12px_rgba(0,0,0,0.25)] transition-all duration-300" />
            <img src={logo2} alt="Partner logo" className="h-12 md:h-14 w-auto object-contain drop-shadow-[0_2px_8px_rgba(0,0,0,0.15)] hover:drop-shadow-[0_4px_12px_rgba(0,0,0,0.25)] transition-all duration-300" />
            <img src={logo3} alt="Partner logo" className="h-12 md:h-14 w-auto object-contain drop-shadow-[0_2px_8px_rgba(0,0,0,0.15)] hover:drop-shadow-[0_4px_12px_rgba(0,0,0,0.25)] transition-all duration-300" />
            <img src={logo4} alt="Partner logo" className="h-12 md:h-14 w-auto object-contain drop-shadow-[0_2px_8px_rgba(0,0,0,0.15)] hover:drop-shadow-[0_4px_12px_rgba(0,0,0,0.25)] transition-all duration-300" />
            <img src={logo5} alt="Partner logo" className="h-12 md:h-14 w-auto object-contain drop-shadow-[0_2px_8px_rgba(0,0,0,0.15)] hover:drop-shadow-[0_4px_12px_rgba(0,0,0,0.25)] transition-all duration-300" />
            <img src={logo6} alt="Partner logo" className="h-12 md:h-14 w-auto object-contain drop-shadow-[0_2px_8px_rgba(0,0,0,0.15)] hover:drop-shadow-[0_4px_12px_rgba(0,0,0,0.25)] transition-all duration-300" />
            <img src={logo7} alt="Partner logo" className="h-12 md:h-14 w-auto object-contain drop-shadow-[0_2px_8px_rgba(0,0,0,0.15)] hover:drop-shadow-[0_4px_12px_rgba(0,0,0,0.25)] transition-all duration-300" />
            <img src={logo8} alt="Partner logo" className="h-12 md:h-14 w-auto object-contain drop-shadow-[0_2px_8px_rgba(0,0,0,0.15)] hover:drop-shadow-[0_4px_12px_rgba(0,0,0,0.25)] transition-all duration-300" />
            <img src={logo9} alt="Partner logo" className="h-12 md:h-14 w-auto object-contain drop-shadow-[0_2px_8px_rgba(0,0,0,0.15)] hover:drop-shadow-[0_4px_12px_rgba(0,0,0,0.25)] transition-all duration-300" />
            <img src={logo10} alt="Partner logo" className="h-12 md:h-14 w-auto object-contain drop-shadow-[0_2px_8px_rgba(0,0,0,0.15)] hover:drop-shadow-[0_4px_12px_rgba(0,0,0,0.25)] transition-all duration-300" />
            <img src={logo11} alt="Partner logo" className="h-12 md:h-14 w-auto object-contain drop-shadow-[0_2px_8px_rgba(0,0,0,0.15)] hover:drop-shadow-[0_4px_12px_rgba(0,0,0,0.25)] transition-all duration-300" />
            <img src={logo12} alt="Partner logo" className="h-12 md:h-14 w-auto object-contain drop-shadow-[0_2px_8px_rgba(0,0,0,0.15)] hover:drop-shadow-[0_4px_12px_rgba(0,0,0,0.25)] transition-all duration-300" />
            {/* Repeat for seamless loop */}
            <img src={logo1} alt="Partner logo" className="h-12 md:h-14 w-auto object-contain drop-shadow-[0_2px_8px_rgba(0,0,0,0.15)] hover:drop-shadow-[0_4px_12px_rgba(0,0,0,0.25)] transition-all duration-300" />
            <img src={logo2} alt="Partner logo" className="h-12 md:h-14 w-auto object-contain drop-shadow-[0_2px_8px_rgba(0,0,0,0.15)] hover:drop-shadow-[0_4px_12px_rgba(0,0,0,0.25)] transition-all duration-300" />
            <img src={logo3} alt="Partner logo" className="h-12 md:h-14 w-auto object-contain drop-shadow-[0_2px_8px_rgba(0,0,0,0.15)] hover:drop-shadow-[0_4px_12px_rgba(0,0,0,0.25)] transition-all duration-300" />
            <img src={logo4} alt="Partner logo" className="h-12 md:h-14 w-auto object-contain drop-shadow-[0_2px_8px_rgba(0,0,0,0.15)] hover:drop-shadow-[0_4px_12px_rgba(0,0,0,0.25)] transition-all duration-300" />
            <img src={logo5} alt="Partner logo" className="h-12 md:h-14 w-auto object-contain drop-shadow-[0_2px_8px_rgba(0,0,0,0.15)] hover:drop-shadow-[0_4px_12px_rgba(0,0,0,0.25)] transition-all duration-300" />
            <img src={logo6} alt="Partner logo" className="h-12 md:h-14 w-auto object-contain drop-shadow-[0_2px_8px_rgba(0,0,0,0.15)] hover:drop-shadow-[0_4px_12px_rgba(0,0,0,0.25)] transition-all duration-300" />
            <img src={logo7} alt="Partner logo" className="h-12 md:h-14 w-auto object-contain drop-shadow-[0_2px_8px_rgba(0,0,0,0.15)] hover:drop-shadow-[0_4px_12px_rgba(0,0,0,0.25)] transition-all duration-300" />
            <img src={logo8} alt="Partner logo" className="h-12 md:h-14 w-auto object-contain drop-shadow-[0_2px_8px_rgba(0,0,0,0.15)] hover:drop-shadow-[0_4px_12px_rgba(0,0,0,0.25)] transition-all duration-300" />
            <img src={logo9} alt="Partner logo" className="h-12 md:h-14 w-auto object-contain drop-shadow-[0_2px_8px_rgba(0,0,0,0.15)] hover:drop-shadow-[0_4px_12px_rgba(0,0,0,0.25)] transition-all duration-300" />
            <img src={logo10} alt="Partner logo" className="h-12 md:h-14 w-auto object-contain drop-shadow-[0_2px_8px_rgba(0,0,0,0.15)] hover:drop-shadow-[0_4px_12px_rgba(0,0,0,0.25)] transition-all duration-300" />
            <img src={logo11} alt="Partner logo" className="h-12 md:h-14 w-auto object-contain drop-shadow-[0_2px_8px_rgba(0,0,0,0.15)] hover:drop-shadow-[0_4px_12px_rgba(0,0,0,0.25)] transition-all duration-300" />
            <img src={logo12} alt="Partner logo" className="h-12 md:h-14 w-auto object-contain drop-shadow-[0_2px_8px_rgba(0,0,0,0.15)] hover:drop-shadow-[0_4px_12px_rgba(0,0,0,0.25)] transition-all duration-300" />
            {/* Third repeat for ultra-smooth continuity */}
            <img src={logo1} alt="Partner logo" className="h-12 md:h-14 w-auto object-contain drop-shadow-[0_2px_8px_rgba(0,0,0,0.15)] hover:drop-shadow-[0_4px_12px_rgba(0,0,0,0.25)] transition-all duration-300" />
            <img src={logo2} alt="Partner logo" className="h-12 md:h-14 w-auto object-contain drop-shadow-[0_2px_8px_rgba(0,0,0,0.15)] hover:drop-shadow-[0_4px_12px_rgba(0,0,0,0.25)] transition-all duration-300" />
            <img src={logo3} alt="Partner logo" className="h-12 md:h-14 w-auto object-contain drop-shadow-[0_2px_8px_rgba(0,0,0,0.15)] hover:drop-shadow-[0_4px_12px_rgba(0,0,0,0.25)] transition-all duration-300" />
            <img src={logo4} alt="Partner logo" className="h-12 md:h-14 w-auto object-contain drop-shadow-[0_2px_8px_rgba(0,0,0,0.15)] hover:drop-shadow-[0_4px_12px_rgba(0,0,0,0.25)] transition-all duration-300" />
            <img src={logo5} alt="Partner logo" className="h-12 md:h-14 w-auto object-contain drop-shadow-[0_2px_8px_rgba(0,0,0,0.15)] hover:drop-shadow-[0_4px_12px_rgba(0,0,0,0.25)] transition-all duration-300" />
            <img src={logo6} alt="Partner logo" className="h-12 md:h-14 w-auto object-contain drop-shadow-[0_2px_8px_rgba(0,0,0,0.15)] hover:drop-shadow-[0_4px_12px_rgba(0,0,0,0.25)] transition-all duration-300" />
            <img src={logo7} alt="Partner logo" className="h-12 md:h-14 w-auto object-contain drop-shadow-[0_2px_8px_rgba(0,0,0,0.15)] hover:drop-shadow-[0_4px_12px_rgba(0,0,0,0.25)] transition-all duration-300" />
            <img src={logo8} alt="Partner logo" className="h-12 md:h-14 w-auto object-contain drop-shadow-[0_2px_8px_rgba(0,0,0,0.15)] hover:drop-shadow-[0_4px_12px_rgba(0,0,0,0.25)] transition-all duration-300" />
            <img src={logo9} alt="Partner logo" className="h-12 md:h-14 w-auto object-contain drop-shadow-[0_2px_8px_rgba(0,0,0,0.15)] hover:drop-shadow-[0_4px_12px_rgba(0,0,0,0.25)] transition-all duration-300" />
            <img src={logo10} alt="Partner logo" className="h-12 md:h-14 w-auto object-contain drop-shadow-[0_2px_8px_rgba(0,0,0,0.15)] hover:drop-shadow-[0_4px_12px_rgba(0,0,0,0.25)] transition-all duration-300" />
            <img src={logo11} alt="Partner logo" className="h-12 md:h-14 w-auto object-contain drop-shadow-[0_2px_8px_rgba(0,0,0,0.15)] hover:drop-shadow-[0_4px_12px_rgba(0,0,0,0.25)] transition-all duration-300" />
            <img src={logo12} alt="Partner logo" className="h-12 md:h-14 w-auto object-contain drop-shadow-[0_2px_8px_rgba(0,0,0,0.15)] hover:drop-shadow-[0_4px_12px_rgba(0,0,0,0.25)] transition-all duration-300" />
          </div>
        </div>
      </div>

      {/* Cards Section */}
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="py-12 md:py-16 px-4 md:px-8"
      >
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-8 md:mb-12 max-w-4xl mx-auto"
          >
            <p className="text-rose-600 text-xs md:text-sm tracking-widest mb-3 md:mb-4">● CREDIBILITY & METHODOLOGY</p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl mb-4 md:mb-6">
              The <span className="italic font-serif">Wisdom</span> Behind the <span className="text-rose-600 italic font-serif">Method</span>
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-gray-800 mb-3 md:mb-4">
              Pamela Lodigiani brings together a unique blend of <strong>structure and soul</strong>. With a <strong>Master's in Architecture and Engineering</strong>, 
              multiple <strong>international art awards</strong>, and <strong>published works</strong> across Italy and Australia, her experience bridges 
              logic and intuition, discipline and play.
            </p>
            <p className="text-sm sm:text-base md:text-lg text-gray-800 mb-6 md:mb-8">
              At the core of this work is the <strong>Coaching Through Art</strong> method—a transformative process that follows a natural rhythm:
            </p>
          </motion.div>

          {/* Cards Grid - 5 columns */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 md:gap-6 mb-6 md:mb-8">
            {/* Card 1 - Creativity */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              whileHover={{ y: -10 }}
              className="relative group overflow-hidden rounded-2xl md:rounded-3xl aspect-[3/4] cursor-pointer"
            >
              <img 
                src={cardImage1} 
                alt="Creativity" 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                <h3 className="text-white text-lg sm:text-xl md:text-2xl lg:text-3xl">Creativity</h3>
              </div>
            </motion.div>

            {/* Card 2 - Expression */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              whileHover={{ y: -10 }}
              className="relative group overflow-hidden rounded-2xl md:rounded-3xl aspect-[3/4] cursor-pointer"
            >
              <img 
                src={cardImage2} 
                alt="Expression" 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                <h3 className="text-white text-lg sm:text-xl md:text-2xl lg:text-3xl">Expression</h3>
              </div>
            </motion.div>

            {/* Card 3 - Reflection */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              whileHover={{ y: -10 }}
              className="relative group overflow-hidden rounded-2xl md:rounded-3xl aspect-[3/4] cursor-pointer"
            >
              <img 
                src={cardImage3} 
                alt="Reflection" 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                <h3 className="text-white text-lg sm:text-xl md:text-2xl lg:text-3xl">Reflection</h3>
              </div>
            </motion.div>

            {/* Card 4 - Clarity */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              whileHover={{ y: -10 }}
              className="relative group overflow-hidden rounded-2xl md:rounded-3xl aspect-[3/4] cursor-pointer"
            >
              <img 
                src={cardImage4} 
                alt="Clarity" 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                <h3 className="text-white text-lg sm:text-xl md:text-2xl lg:text-3xl">Clarity</h3>
              </div>
            </motion.div>

            {/* Card 5 - Empowerment */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.5 }}
              whileHover={{ y: -10 }}
              className="relative group overflow-hidden rounded-2xl md:rounded-3xl aspect-[3/4] cursor-pointer"
            >
              <img 
                src={cardImage5} 
                alt="Empowerment" 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                <h3 className="text-white text-lg sm:text-xl md:text-2xl lg:text-3xl">Empowerment</h3>
              </div>
            </motion.div>
          </div>

          {/* Bottom Text */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto mb-6 md:mb-8"
          >
            <p className="text-sm sm:text-base md:text-lg text-gray-800 mb-2">
              It's intuitive, non-judgmental, and replicable. No talent required. Just a willingness to show up.
            </p>
            <p className="text-sm sm:text-base md:text-lg text-gray-800">
              <strong>Experience matters. But what matters more is how it meets you.</strong>
            </p>
          </motion.div>

          {/* Explore Button */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className="bg-rose-800 text-white px-4 sm:px-6 md:px-8 py-2.5 md:py-3 rounded-full hover:bg-rose-900 transition-colors inline-flex items-center gap-2 text-sm md:text-base"
            >
              <span className="text-base md:text-lg">+</span>
              <span>Explore the Method Behind the Magic</span>
            </motion.button>
          </motion.div>
        </div>
      </motion.div>

      {/* Pink Accent Border */}
      <div className="w-full max-w-7xl mx-auto px-4 md:px-8">
        <div className="h-0.5 bg-gradient-to-r from-transparent via-[#D24D68] to-transparent"></div>
      </div>

      {/* Services Section */}
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="py-12 md:py-16 px-4 md:px-8 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${servicesBackground})` }}
      >
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-10 md:mb-16 max-w-4xl mx-auto"
          >
            <p className="text-[#8B4049] text-xs md:text-sm tracking-widest mb-3 md:mb-4 flex items-center justify-center gap-2">
              <span className="w-2 h-2 bg-[#8B4049] rounded-full"></span>
              OUR SERVICES
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl mb-4 md:mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
              Where <span className="italic">Color Heals, Stories Unfold,</span> and <span className="italic">Community Stays</span>
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-gray-700">
              Whether you're a corporate team seeking true connection, a caregiving community in need of joy, or an individual 
              navigating change these offerings are crafted to be inclusive, empowering, and deeply restorative.
            </p>
          </motion.div>

          {/* Services Layout */}
          <div className="space-y-12 md:space-y-16 mb-12 md:mb-16">
            {/* For Individuals */}
            <div className="flex flex-col md:flex-row gap-6 md:gap-8 items-start">
              {/* Image Div */}
              <motion.div 
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="w-full md:w-[35%] flex-shrink-0"
              >
                <img 
                  src={servicesImageIndividual} 
                  alt="Individual sessions" 
                  className="w-full h-[400px] sm:h-[500px] md:h-[700px] rounded-2xl md:rounded-3xl object-cover"
                />
              </motion.div>
              
              {/* Content Div */}
              <motion.div 
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="flex-1 flex flex-col gap-6 md:gap-10"
              >
                {/* Heading */}
                <div className="flex gap-2 md:gap-3 items-center">
                  <svg className="w-6 h-7 md:w-7 md:h-8" viewBox="0 0 28 31" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M16.5 8.5C16.5 8.5 17 5.5 20 5C23 4.5 24.5 6.5 24.5 8C24.5 9.5 23 11 20.5 11C18 11 16.5 9.5 16.5 8.5Z" fill="#8B4049" stroke="#8B4049" strokeWidth="1.5"/>
                    <path d="M13 2C13 2 11.5 4.5 11.5 7C11.5 9.5 13 11 14.5 11C16 11 17.5 9.5 17.5 7C17.5 4.5 16 2 13 2Z" fill="#8B4049" stroke="#8B4049" strokeWidth="1.5"/>
                    <path d="M7 5C7 5 5.5 7 5 9C4.5 11 5.5 13 7.5 13.5C9.5 14 11.5 12.5 12 10.5C12.5 8.5 11.5 6 9.5 5C8.5 4.5 7 5 7 5Z" fill="#8B4049" stroke="#8B4049" strokeWidth="1.5"/>
                    <path d="M10 15L8 28H12L13.5 20L15 28H19L17 15" stroke="#8B4049" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  <h3 className="text-xl sm:text-2xl md:text-[32px] tracking-[-1px] text-[#83242f]" style={{ fontFamily: "'Playfair Display', serif" }}>
                    For Individuals
                  </h3>
                </div>

                {/* Divider */}
                <div className="h-[1px] bg-[#D24D68]"></div>

                {/* Paint & Sip */}
                <div className="flex flex-col gap-3 md:gap-4">
                  <button 
                    onClick={() => setExpandedIndividual(expandedIndividual === 'paintSip' ? null : 'paintSip')}
                    className="flex items-start justify-between w-full text-left hover:opacity-70 transition-opacity"
                  >
                    <h4 className="text-lg sm:text-xl md:text-[22px]">Paint & Sip</h4>
                    <motion.div 
                      animate={{ rotate: expandedIndividual === 'paintSip' ? 45 : 0 }}
                      transition={{ duration: 0.3 }}
                      className="w-7 h-7 md:w-8 md:h-8 flex-shrink-0"
                    >
                      <svg className="block size-full" fill="none" viewBox="0 0 36 36">
                        <path d="M8.68964 18.3105H18.3103M18.3103 18.3105H27.931M18.3103 18.3105V8.68982M18.3103 18.3105V27.9312" stroke="#83242F" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.24138" />
                        <circle cx="18" cy="18" r="17.6897" stroke="#83242F" strokeWidth="0.62069" />
                      </svg>
                    </motion.div>
                  </button>

                  {/* Bullet points */}
                  <motion.div 
                    initial={false}
                    animate={{ 
                      height: expandedIndividual === 'paintSip' ? 'auto' : 0,
                      opacity: expandedIndividual === 'paintSip' ? 1 : 0
                    }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="flex flex-col gap-2 md:gap-3 pb-3">
                    <div className="flex gap-2 md:gap-3 items-start">
                      <div className="w-[18px] h-[16px] md:w-[20px] md:h-[18px] flex-shrink-0 mt-1">
                        <svg className="block size-full" fill="none" viewBox="0 0 27 24">
                          <path d="M12.3151 23.9998C12.2334 23.9998 12.1526 23.9827 12.0778 23.9497C12.003 23.9166 11.9358 23.8683 11.8803 23.8078L0.15731 11.0118C0.0791618 10.9265 0.0273542 10.8201 0.00822823 10.7055C-0.0108977 10.5909 0.00348754 10.4732 0.0496236 10.3668C0.0957597 10.2604 0.171645 10.1698 0.267993 10.1062C0.36434 10.0426 0.476969 10.0088 0.592097 10.0088H6.23491C6.31963 10.0088 6.40337 10.0271 6.48046 10.0626C6.55756 10.098 6.62623 10.1497 6.68183 10.2142L10.5997 14.7625C11.0231 13.8492 11.8428 12.3285 13.2811 10.4754C15.4075 7.73599 19.3627 3.70711 26.1296 0.0701142C26.2604 -0.000166433 26.4125 -0.018407 26.556 0.0189944C26.6995 0.0563958 26.8238 0.14672 26.9045 0.272132C26.9852 0.397544 27.0164 0.548927 26.9918 0.696389C26.9673 0.843851 26.8889 0.976673 26.772 1.06863C26.7462 1.089 24.1371 3.16227 21.1344 6.9598C18.3709 10.4545 14.6973 16.1688 12.8897 23.5459C12.8579 23.6755 12.7841 23.7907 12.6799 23.873C12.5757 23.9553 12.4472 24 12.3149 24L12.3151 23.9998Z" fill="#83242F" />
                        </svg>
                      </div>
                      <p className="text-sm sm:text-base md:text-[17px] leading-relaxed text-[#121212]">Relaxed private sessions (birthdays, hens, or social nights).</p>
                    </div>

                    <div className="flex gap-2 md:gap-3 items-start">
                      <div className="w-[18px] h-[16px] md:w-[20px] md:h-[18px] flex-shrink-0 mt-1">
                        <svg className="block size-full" fill="none" viewBox="0 0 27 24">
                          <path d="M12.3151 23.9998C12.2334 23.9998 12.1526 23.9827 12.0778 23.9497C12.003 23.9166 11.9358 23.8683 11.8803 23.8078L0.15731 11.0118C0.0791618 10.9265 0.0273542 10.8201 0.00822823 10.7055C-0.0108977 10.5909 0.00348754 10.4732 0.0496236 10.3668C0.0957597 10.2604 0.171645 10.1698 0.267993 10.1062C0.36434 10.0426 0.476969 10.0088 0.592097 10.0088H6.23491C6.31963 10.0088 6.40337 10.0271 6.48046 10.0626C6.55756 10.098 6.62623 10.1497 6.68183 10.2142L10.5997 14.7625C11.0231 13.8492 11.8428 12.3285 13.2811 10.4754C15.4075 7.73599 19.3627 3.70711 26.1296 0.0701142C26.2604 -0.000166433 26.4125 -0.018407 26.556 0.0189944C26.6995 0.0563958 26.8238 0.14672 26.9045 0.272132C26.9852 0.397544 27.0164 0.548927 26.9918 0.696389C26.9673 0.843851 26.8889 0.976673 26.772 1.06863C26.7462 1.089 24.1371 3.16227 21.1344 6.9598C18.3709 10.4545 14.6973 16.1688 12.8897 23.5459C12.8579 23.6755 12.7841 23.7907 12.6799 23.873C12.5757 23.9553 12.4472 24 12.3149 24L12.3151 23.9998Z" fill="#83242F" />
                        </svg>
                      </div>
                      <p className="text-sm sm:text-base md:text-[17px] leading-relaxed text-[#121212]">Just bring your friends and curiosity.</p>
                    </div>

                    <div className="flex gap-2 md:gap-3 items-start">
                      <div className="w-[18px] h-[16px] md:w-[20px] md:h-[18px] flex-shrink-0 mt-1">
                        <svg className="block size-full" fill="none" viewBox="0 0 27 24">
                          <path d="M12.3151 23.9998C12.2334 23.9998 12.1526 23.9827 12.0778 23.9497C12.003 23.9166 11.9358 23.8683 11.8803 23.8078L0.15731 11.0118C0.0791618 10.9265 0.0273542 10.8201 0.00822823 10.7055C-0.0108977 10.5909 0.00348754 10.4732 0.0496236 10.3668C0.0957597 10.2604 0.171645 10.1698 0.267993 10.1062C0.36434 10.0426 0.476969 10.0088 0.592097 10.0088H6.23491C6.31963 10.0088 6.40337 10.0271 6.48046 10.0626C6.55756 10.098 6.62623 10.1497 6.68183 10.2142L10.5997 14.7625C11.0231 13.8492 11.8428 12.3285 13.2811 10.4754C15.4075 7.73599 19.3627 3.70711 26.1296 0.0701142C26.2604 -0.000166433 26.4125 -0.018407 26.556 0.0189944C26.6995 0.0563958 26.8238 0.14672 26.9045 0.272132C26.9852 0.397544 27.0164 0.548927 26.9918 0.696389C26.9673 0.843851 26.8889 0.976673 26.772 1.06863C26.7462 1.089 24.1371 3.16227 21.1344 6.9598C18.3709 10.4545 14.6973 16.1688 12.8897 23.5459C12.8579 23.6755 12.7841 23.7907 12.6799 23.873C12.5757 23.9553 12.4472 24 12.3149 24L12.3151 23.9998Z" fill="#83242F" />
                        </svg>
                      </div>
                      <p className="text-sm sm:text-base md:text-[17px] leading-relaxed text-[#121212]">All materials provided.</p>
                    </div>

                    {/* Divider */}
                    <div className="h-[1px] bg-[#D24D68] my-3"></div>

                    {/* Who it's for */}
                    <div className="space-y-1 md:space-y-2" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                      <p className="text-sm sm:text-base md:text-[17px] leading-relaxed text-[#121212]">
                        <span className="text-[#83242f]" style={{ fontWeight: 700 }}>Who it's for:</span> Anyone seeking a joyful, lighthearted way to reconnect and play with creativity.
                      </p>

                      <p className="text-sm sm:text-base md:text-[17px] leading-relaxed text-[#121212]">
                        <span className="text-[#83242f]" style={{ fontWeight: 700 }}>Can be booked for:</span> hens parties, kids' celebrations, and private events.
                      </p>
                    </div>
                  </div>
                  </motion.div>
                </div>

                {/* Divider */}
                <div className="h-[1px] bg-[#D24D68]"></div>

                {/* Retreats, Workshops and Courses */}
                <div className="flex flex-col gap-3 md:gap-4">
                  <button 
                    onClick={() => setExpandedIndividual(expandedIndividual === 'retreats' ? null : 'retreats')}
                    className="flex items-start justify-between w-full text-left hover:opacity-70 transition-opacity"
                  >
                    <h4 className="text-lg sm:text-xl md:text-[22px]">Retreats, Workshops and Courses</h4>
                    <motion.div 
                      animate={{ rotate: expandedIndividual === 'retreats' ? 45 : 0 }}
                      transition={{ duration: 0.3 }}
                      className="w-7 h-7 md:w-8 md:h-8 flex-shrink-0"
                    >
                      <svg className="block size-full" fill="none" viewBox="0 0 36 36">
                        <path d="M8.68964 18.3105H18.3103M18.3103 18.3105H27.931M18.3103 18.3105V8.68982M18.3103 18.3105V27.9312" stroke="#83242F" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.24138" />
                        <circle cx="18" cy="18" r="17.6897" stroke="#83242F" strokeWidth="0.62069" />
                      </svg>
                    </motion.div>
                  </button>
                  
                  <motion.div 
                    initial={false}
                    animate={{ 
                      height: expandedIndividual === 'retreats' ? 'auto' : 0,
                      opacity: expandedIndividual === 'retreats' ? 1 : 0
                    }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="space-y-2 md:space-y-3 pb-3" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                      <p className="text-sm sm:text-base md:text-[17px] leading-relaxed text-[#121212]">
                        Immersive multi-day experiences designed for deeper transformation. Combine painting with reflection, community connection, and personal coaching in beautiful, nurturing environments.
                      </p>
                      <p className="text-sm sm:text-base md:text-[17px] leading-relaxed text-[#121212]">
                        <span className="text-[#83242f]" style={{ fontWeight: 700 }}>Perfect for:</span> Those seeking meaningful change, clarity, and creative renewal in a supportive group setting.
                      </p>
                    </div>
                  </motion.div>
                </div>

                {/* Divider */}
                <div className="h-[1px] bg-[#D24D68]"></div>

                {/* Online Programs & Subscriptions */}
                <div className="flex flex-col gap-3 md:gap-4">
                  <button 
                    onClick={() => setExpandedIndividual(expandedIndividual === 'online' ? null : 'online')}
                    className="flex items-start justify-between w-full text-left hover:opacity-70 transition-opacity"
                  >
                    <h4 className="text-lg sm:text-xl md:text-[22px]">Online Programs & Subscriptions</h4>
                    <motion.div 
                      animate={{ rotate: expandedIndividual === 'online' ? 45 : 0 }}
                      transition={{ duration: 0.3 }}
                      className="w-7 h-7 md:w-8 md:h-8 flex-shrink-0"
                    >
                      <svg className="block size-full" fill="none" viewBox="0 0 36 36">
                        <path d="M8.68964 18.3105H18.3103M18.3103 18.3105H27.931M18.3103 18.3105V8.68982M18.3103 18.3105V27.9312" stroke="#83242F" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.24138" />
                        <circle cx="18" cy="18" r="17.6897" stroke="#83242F" strokeWidth="0.62069" />
                      </svg>
                    </motion.div>
                  </button>
                  
                  <motion.div 
                    initial={false}
                    animate={{ 
                      height: expandedIndividual === 'online' ? 'auto' : 0,
                      opacity: expandedIndividual === 'online' ? 1 : 0
                    }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="space-y-2 md:space-y-3 pb-3" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                      <p className="text-sm sm:text-base md:text-[17px] leading-relaxed text-[#121212]">
                        Ongoing creative support from anywhere in the world. Access guided sessions, monthly challenges, and a community of like-minded souls exploring art as a pathway to wellbeing.
                      </p>
                      <p className="text-sm sm:text-base md:text-[17px] leading-relaxed text-[#121212]">
                        <span className="text-[#83242f]" style={{ fontWeight: 700 }}>Perfect for:</span> Busy individuals wanting consistent creative practice and community connection on their own schedule.
                      </p>
                    </div>
                  </motion.div>
                </div>

                {/* Divider */}
                <div className="h-[1px] bg-[#D24D68]"></div>

                {/* 1:1 Creative Coaching */}
                <div className="flex flex-col gap-3 md:gap-4">
                  <button 
                    onClick={() => setExpandedIndividual(expandedIndividual === 'coaching' ? null : 'coaching')}
                    className="flex items-start justify-between w-full text-left hover:opacity-70 transition-opacity"
                  >
                    <h4 className="text-lg sm:text-xl md:text-[22px]">1:1 Creative Coaching</h4>
                    <motion.div 
                      animate={{ rotate: expandedIndividual === 'coaching' ? 45 : 0 }}
                      transition={{ duration: 0.3 }}
                      className="w-7 h-7 md:w-8 md:h-8 flex-shrink-0"
                    >
                      <svg className="block size-full" fill="none" viewBox="0 0 36 36">
                        <path d="M8.68964 18.3105H18.3103M18.3103 18.3105H27.931M18.3103 18.3105V8.68982M18.3103 18.3105V27.9312" stroke="#83242F" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.24138" />
                        <circle cx="18" cy="18" r="17.6897" stroke="#83242F" strokeWidth="0.62069" />
                      </svg>
                    </motion.div>
                  </button>
                  
                  <motion.div 
                    initial={false}
                    animate={{ 
                      height: expandedIndividual === 'coaching' ? 'auto' : 0,
                      opacity: expandedIndividual === 'coaching' ? 1 : 0
                    }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="space-y-2 md:space-y-3 pb-3" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                      <p className="text-sm sm:text-base md:text-[17px] leading-relaxed text-[#121212]">
                        Personalized sessions tailored to your unique journey. Work through creative blocks, process emotions, or simply explore what emerges on the canvas—all in a safe, judgment-free space.
                      </p>
                      <p className="text-sm sm:text-base md:text-[17px] leading-relaxed text-[#121212]">
                        <span className="text-[#83242f]" style={{ fontWeight: 700 }}>Perfect for:</span> Anyone seeking individualized support, deeper self-discovery, or therapeutic creative expression.
                      </p>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            </div>

            {/* For Teams & Communities */}
            <div className="flex flex-col md:flex-row gap-6 md:gap-8 items-start">
              {/* Content Div */}
              <motion.div 
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="flex-1 flex flex-col gap-6 md:gap-10"
              >
                {/* Heading */}
                <div className="flex gap-2 md:gap-3 items-center">
                  <svg className="w-7 h-7 md:w-8 md:h-8" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M8 12C8 12 10 8 14 8C18 8 20 12 20 12" stroke="#8B4049" strokeWidth="2" strokeLinecap="round"/>
                    <path d="M12 16C12 16 14 13 16 13C18 13 20 16 20 16" stroke="#8B4049" strokeWidth="2" strokeLinecap="round"/>
                    <ellipse cx="10" cy="8" rx="2.5" ry="3" fill="#8B4049"/>
                    <ellipse cx="18" cy="8" rx="2.5" ry="3" fill="#8B4049"/>
                    <circle cx="14" cy="13" r="2" fill="#8B4049"/>
                    <circle cx="20" cy="13" r="2" fill="#8B4049"/>
                    <path d="M6 20C6 20 8 24 8 28H24C24 24 26 20 26 20" stroke="#8B4049" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                  <h3 className="text-xl sm:text-2xl md:text-[32px] tracking-[-1px] text-[#83242f]" style={{ fontFamily: "'Playfair Display', serif" }}>
                    For Teams & Communities
                  </h3>
                </div>

                {/* Divider */}
                <div className="h-[1px] bg-[#D24D68]"></div>

                {/* Team Building & Community Events */}
                <div className="flex flex-col gap-3 md:gap-4">
                  <button 
                    onClick={() => setExpandedTeam(expandedTeam === 'teamBuilding' ? null : 'teamBuilding')}
                    className="flex items-start justify-between w-full text-left hover:opacity-70 transition-opacity"
                  >
                    <h4 className="text-lg sm:text-xl md:text-[22px]">Team Building & Community Events</h4>
                    <motion.div 
                      animate={{ rotate: expandedTeam === 'teamBuilding' ? 45 : 0 }}
                      transition={{ duration: 0.3 }}
                      className="w-7 h-7 md:w-8 md:h-8 flex-shrink-0"
                    >
                      <svg className="block size-full" fill="none" viewBox="0 0 36 36">
                        <path d="M8.68964 18.3105H18.3103M18.3103 18.3105H27.931M18.3103 18.3105V8.68982M18.3103 18.3105V27.9312" stroke="#83242F" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.24138" />
                        <circle cx="18" cy="18" r="17.6897" stroke="#83242F" strokeWidth="0.62069" />
                      </svg>
                    </motion.div>
                  </button>
                  
                  <motion.div 
                    initial={false}
                    animate={{ 
                      height: expandedTeam === 'teamBuilding' ? 'auto' : 0,
                      opacity: expandedTeam === 'teamBuilding' ? 1 : 0
                    }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="space-y-2 md:space-y-3 pb-3" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                      <p className="text-sm sm:text-base md:text-[17px] leading-relaxed text-[#121212]">
                        Single or multi-session workshops designed to strengthen trust, communication, and collaboration through creative expression. Teams leave with deeper connections and renewed energy.
                      </p>
                      <p className="text-sm sm:text-base md:text-[17px] leading-relaxed text-[#121212]">
                        <span className="text-[#83242f]" style={{ fontWeight: 700 }}>Perfect for:</span> Corporate teams, community groups, aged care facilities, and organizations seeking meaningful connection beyond traditional activities.
                      </p>
                    </div>
                  </motion.div>
                </div>

                {/* Divider */}
                <div className="h-[1px] bg-[#D24D68]"></div>

                {/* Creative Connections */}
                <div className="flex flex-col gap-3 md:gap-4">
                  <button 
                    onClick={() => setExpandedTeam(expandedTeam === 'connections' ? null : 'connections')}
                    className="flex items-start justify-between w-full text-left hover:opacity-70 transition-opacity"
                  >
                    <div className="flex-1">
                      <h4 className="text-lg sm:text-xl md:text-[22px]">Creative Connections</h4>
                      <p className="text-sm sm:text-base md:text-[17px] text-[#121212]">(4-session journey)</p>
                    </div>
                    <motion.div 
                      animate={{ rotate: expandedTeam === 'connections' ? 45 : 0 }}
                      transition={{ duration: 0.3 }}
                      className="w-7 h-7 md:w-8 md:h-8 flex-shrink-0"
                    >
                      <svg className="block size-full" fill="none" viewBox="0 0 36 36">
                        <path d="M8.68964 18.3105H18.3103M18.3103 18.3105H27.931M18.3103 18.3105V8.68982M18.3103 18.3105V27.9312" stroke="#83242F" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.24138" />
                        <circle cx="18" cy="18" r="17.6897" stroke="#83242F" strokeWidth="0.62069" />
                      </svg>
                    </motion.div>
                  </button>
                  
                  <motion.div 
                    initial={false}
                    animate={{ 
                      height: expandedTeam === 'connections' ? 'auto' : 0,
                      opacity: expandedTeam === 'connections' ? 1 : 0
                    }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="space-y-2 md:space-y-3 pb-3" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                      <p className="text-sm sm:text-base md:text-[17px] leading-relaxed text-[#121212]">
                        A structured 4-week program that builds psychological safety, authentic communication, and creative confidence. Teams explore themes of trust, vulnerability, collaboration, and celebration.
                      </p>
                      <p className="text-sm sm:text-base md:text-[17px] leading-relaxed text-[#121212]">
                        <span className="text-[#83242f]" style={{ fontWeight: 700 }}>Perfect for:</span> Teams ready to invest in lasting culture change and deeper interpersonal connection.
                      </p>
                    </div>
                  </motion.div>
                </div>

                {/* Divider */}
                <div className="h-[1px] bg-[#D24D68]"></div>

                {/* Creative Impact */}
                <div className="flex flex-col gap-3 md:gap-4">
                  <button 
                    onClick={() => setExpandedTeam(expandedTeam === 'impact' ? null : 'impact')}
                    className="flex items-start justify-between w-full text-left hover:opacity-70 transition-opacity"
                  >
                    <div className="flex-1">
                      <h4 className="text-lg sm:text-xl md:text-[22px]">Creative Impact</h4>
                      <p className="text-sm sm:text-base md:text-[17px] text-[#121212]">(4 months, 16 sessions)</p>
                    </div>
                    <motion.div 
                      animate={{ rotate: expandedTeam === 'impact' ? 45 : 0 }}
                      transition={{ duration: 0.3 }}
                      className="w-7 h-7 md:w-8 md:h-8 flex-shrink-0"
                    >
                      <svg className="block size-full" fill="none" viewBox="0 0 36 36">
                        <path d="M8.68964 18.3105H18.3103M18.3103 18.3105H27.931M18.3103 18.3105V8.68982M18.3103 18.3105V27.9312" stroke="#83242F" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.24138" />
                        <circle cx="18" cy="18" r="17.6897" stroke="#83242F" strokeWidth="0.62069" />
                      </svg>
                    </motion.div>
                  </button>
                  
                  <motion.div 
                    initial={false}
                    animate={{ 
                      height: expandedTeam === 'impact' ? 'auto' : 0,
                      opacity: expandedTeam === 'impact' ? 1 : 0
                    }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="space-y-2 md:space-y-3 pb-3" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                      <p className="text-sm sm:text-base md:text-[17px] leading-relaxed text-[#121212]">
                        A comprehensive quarterly program focused on building resilience, creativity, and emotional intelligence. Teams develop lasting skills in creative problem-solving and emotional awareness.
                      </p>
                      <p className="text-sm sm:text-base md:text-[17px] leading-relaxed text-[#121212]">
                        <span className="text-[#83242f]" style={{ fontWeight: 700 }}>Perfect for:</span> Organizations committed to long-term team development and cultural transformation.
                      </p>
                    </div>
                  </motion.div>
                </div>

                {/* Divider */}
                <div className="h-[1px] bg-[#D24D68]"></div>

                {/* Artistic Revitalization */}
                <div className="flex flex-col gap-3 md:gap-4">
                  <button 
                    onClick={() => setExpandedTeam(expandedTeam === 'revitalization' ? null : 'revitalization')}
                    className="flex items-start justify-between w-full text-left hover:opacity-70 transition-opacity"
                  >
                    <div className="flex-1">
                      <h4 className="text-lg sm:text-xl md:text-[22px]">Artistic Revitalization</h4>
                      <p className="text-sm sm:text-base md:text-[17px] text-[#121212]">(1 year, 30 sessions + retreat)</p>
                    </div>
                    <motion.div 
                      animate={{ rotate: expandedTeam === 'revitalization' ? 45 : 0 }}
                      transition={{ duration: 0.3 }}
                      className="w-7 h-7 md:w-8 md:h-8 flex-shrink-0"
                    >
                      <svg className="block size-full" fill="none" viewBox="0 0 36 36">
                        <path d="M8.68964 18.3105H18.3103M18.3103 18.3105H27.931M18.3103 18.3105V8.68982M18.3103 18.3105V27.9312" stroke="#83242F" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.24138" />
                        <circle cx="18" cy="18" r="17.6897" stroke="#83242F" strokeWidth="0.62069" />
                      </svg>
                    </motion.div>
                  </button>
                  
                  <motion.div 
                    initial={false}
                    animate={{ 
                      height: expandedTeam === 'revitalization' ? 'auto' : 0,
                      opacity: expandedTeam === 'revitalization' ? 1 : 0
                    }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="space-y-2 md:space-y-3 pb-3" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                      <p className="text-sm sm:text-base md:text-[17px] leading-relaxed text-[#121212]">
                        A transformative year-long journey including monthly sessions, quarterly reviews, and an immersive retreat. Teams develop sustainable creative practices, strengthen bonds, and build a culture of innovation and wellbeing.
                      </p>
                      <p className="text-sm sm:text-base md:text-[17px] leading-relaxed text-[#121212]">
                        <span className="text-[#83242f]" style={{ fontWeight: 700 }}>Perfect for:</span> Forward-thinking organizations investing in holistic team development and creating a legacy of creativity and connection.
                      </p>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
              
              {/* Image Div */}
              <motion.div 
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="w-full md:w-[35%] flex-shrink-0"
              >
                <img 
                  src={servicesImageTeam} 
                  alt="Team sessions" 
                  className="w-full h-[300px] sm:h-[350px] md:h-[450px] rounded-2xl md:rounded-3xl object-contain"
                />
              </motion.div>
            </div>
          </div>

          {/* Bottom CTA */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className="bg-[#8B4049] text-white px-4 sm:px-6 md:px-8 py-2.5 md:py-3.5 rounded-full hover:bg-[#723339] transition-colors inline-flex items-center gap-2 shadow-lg text-sm md:text-base"
            >
              <span className="text-base md:text-lg">+</span>
              <span>Find the right Creative Experience for YOU or Your Team</span>
            </motion.button>
          </motion.div>
        </div>
      </motion.div>

      {/* Statistics Section */}
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="py-12 md:py-20 px-4 md:px-8 bg-cover bg-center bg-no-repeat" 
        style={{ backgroundImage: `url(${statisticsBackground})` }}
      >
        <div className="max-w-6xl mx-auto">
          {/* Heading */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-10 md:mb-16 max-w-4xl mx-auto"
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl mb-2 md:mb-3 font-normal" style={{ fontFamily: "'Playfair Display', serif" }}>
              We don't just paint.
            </h2>
            <h3 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl mb-6 md:mb-8 font-normal" style={{ fontFamily: "'Playfair Display', serif", fontStyle: 'italic' }}>
              We reconnect. We rewire. We restore.
            </h3>
            <p className="text-base sm:text-lg md:text-xl text-gray-700 leading-relaxed">
              Art isn't only an outlet. It's a tool. A way to process, express, and transform. Whether you're facing burnout, 
              stress, or simply craving more joy, creativity offers a proven path forward. And science agrees.
            </p>
          </motion.div>

          {/* Statistics Grid - 2 rows of 4 */}
          <div className="mb-10 md:mb-12">
            {/* First Row */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 lg:gap-12 mb-8 md:mb-12">
              {/* Stat 1 */}
              <div className="text-center">
                <div className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-[#D24D68] mb-3 md:mb-4 leading-none font-light" style={{ fontFamily: "'Playfair Display', serif" }}>81%</div>
                <p className="text-sm sm:text-base md:text-lg text-gray-600 leading-relaxed" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  of participants in art-based sessions report improved psychological well-being.
                </p>
              </div>

              {/* Stat 2 */}
              <div className="text-center">
                <div className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-[#D24D68] mb-3 md:mb-4 leading-none font-light" style={{ fontFamily: "'Playfair Display', serif" }}>73%</div>
                <p className="text-sm sm:text-base md:text-lg text-gray-600 leading-relaxed" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  experience less anxiety, stress, and depression, especially in children and teens.
                </p>
              </div>

              {/* Stat 3 */}
              <div className="text-center">
                <div className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-[#D24D68] mb-3 md:mb-4 leading-none font-light" style={{ fontFamily: "'Playfair Display', serif" }}>68%</div>
                <p className="text-sm sm:text-base md:text-lg text-gray-600 leading-relaxed" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  of trauma survivors show a reduction in PTSD symptoms.
                </p>
              </div>

              {/* Stat 4 */}
              <div className="text-center">
                <div className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-[#D24D68] mb-3 md:mb-4 leading-none font-light" style={{ fontFamily: "'Playfair Display', serif" }}>85%</div>
                <p className="text-sm sm:text-base md:text-lg text-gray-600 leading-relaxed" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  of pregnant women report relief from prenatal anxiety and depression.
                </p>
              </div>
            </div>

            {/* Second Row */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 lg:gap-12">
              {/* Stat 5 */}
              <div className="text-center">
                <div className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-[#D24D68] mb-3 md:mb-4 leading-none font-light" style={{ fontFamily: "'Playfair Display', serif" }}>34%</div>
                <p className="text-sm sm:text-base md:text-lg text-gray-600 leading-relaxed" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  of cancer patients feel less fatigue and physical pain after creative engagement.
                </p>
              </div>

              {/* Stat 6 */}
              <div className="text-center">
                <div className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-[#D24D68] mb-3 md:mb-4 leading-none font-light" style={{ fontFamily: "'Playfair Display', serif" }}>76%</div>
                <p className="text-sm sm:text-base md:text-lg text-gray-600 leading-relaxed" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  of veterans report post-traumatic growth through artistic expression.
                </p>
              </div>

              {/* Stat 7 */}
              <div className="text-center">
                <div className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-[#D24D68] mb-3 md:mb-4 leading-none font-light" style={{ fontFamily: "'Playfair Display', serif" }}>77%</div>
                <p className="text-sm sm:text-base md:text-lg text-gray-600 leading-relaxed" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  of people with autism show improved communication and social skills.
                </p>
              </div>

              {/* Stat 8 */}
              <div className="text-center">
                <div className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-[#D24D68] mb-3 md:mb-4 leading-none font-light" style={{ fontFamily: "'Playfair Display', serif" }}>79%</div>
                <p className="text-sm sm:text-base md:text-lg text-gray-600 leading-relaxed" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  say their self-esteem and self-image noticeably improve.
                </p>
              </div>
            </div>
          </div>

          {/* Bottom Text */}
          <div className="text-center mb-8 md:mb-10">
            <p className="text-base sm:text-lg md:text-xl text-gray-700 leading-relaxed">
              Pamela has guided over <strong className="font-semibold">300 sessions</strong> that echo these findings. Whether it's a corporate retreat or 
              a community gathering, people leave lighter, more grounded, and deeply seen.
            </p>
          </div>

          {/* CTA Button */}
          <div className="text-center">
            <button className="bg-[#8B4049] text-white px-6 sm:px-8 md:px-10 py-3 md:py-4 rounded-full hover:bg-[#723339] transition-colors inline-flex items-center gap-2 shadow-lg text-sm md:text-base">
              <span className="text-lg md:text-xl">+</span>
              <span className="font-semibold">Explore how Painting Together Creates more than Art</span>
            </button>
          </div>
        </div>
      </motion.div>

      {/* Creativity Can Carry You Section */}
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="py-12 md:py-20 px-4 md:px-8 relative overflow-hidden shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)]"
      >
        {/* Layered Background Images */}
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
          <div className="absolute bg-[#7D3C3C] inset-0" />
          <div className="absolute inset-0 overflow-hidden opacity-30">
            <img alt="" className="absolute h-full left-[-12.84%] max-w-none top-0 w-[112.92%] object-cover" src={creativitySectionBg} />
          </div>
          <div className="absolute inset-0" />
          <div className="absolute inset-0 overflow-hidden opacity-20">
            <img alt="" className="absolute h-[102.11%] left-[-12.84%] max-w-none top-[-1.07%] w-[112.92%] object-cover" src={creativitySectionBgOverlay} />
          </div>
        </div>
        
        {/* Diagonal White Lines Mask */}
        <div className="absolute contents left-0 top-0 pointer-events-none" data-name="Mask group">
          <div className="absolute flex h-full items-center justify-start left-0 top-0 w-1/2 max-w-[800px] overflow-hidden">
            <div className="flex-none rotate-[180deg] scale-y-[-100%]">
              <div 
                className="h-full w-full mask-alpha mask-intersect mask-no-clip mask-no-repeat relative" 
                data-name="white-lines-computer-are-very-thin 2" 
                style={{ 
                  maskImage: `url('${imgWhiteLinesComputerAreVeryThin2}')`,
                  WebkitMaskImage: `url('${imgWhiteLinesComputerAreVeryThin2}')`,
                  maskSize: 'cover',
                  WebkitMaskSize: 'cover'
                }}
              >
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgWhiteLinesComputerAreVeryThin3} />
              </div>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Left Content */}
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="text-white space-y-6 md:space-y-8"
            >
              {/* Main Heading */}
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl" style={{ fontFamily: "'Playfair Display', serif" }}>
                <span className="whitespace-nowrap text-center">When You're Carrying Too Much,</span><br />
                <span className="italic whitespace-nowrap text-center">Creativity Can Carry You</span>
              </h2>

              {/* Bordered Blocks */}
              <div className="space-y-4">
                <div className="border-2 border-white/40 rounded-lg px-4 md:px-6 py-3 md:py-4 bg-white/10 backdrop-blur-sm">
                  <p className="text-sm sm:text-base md:text-lg leading-relaxed" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                    <strong>We carry invisible blocks:</strong> The belief we must be good at something to enjoy it.
                  </p>
                </div>
                
                <div className="border-2 border-white/40 rounded-lg px-4 md:px-6 py-3 md:py-4 bg-white/10 backdrop-blur-sm">
                  <p className="text-sm sm:text-base md:text-lg leading-relaxed" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                    Maybe you've said: <strong>"I'm not creative."</strong> Or <strong>"I haven't painted since school."</strong>
                  </p>
                </div>
              </div>

              {/* Body Text */}
              <p className="text-sm sm:text-base md:text-lg leading-relaxed" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                <strong>That expressing ourselves is a luxury. That healing is only for those in crisis.</strong> These sessions offer an alternative. A different kind of room. One where no one is judged, and everyone is invited. Through color, movement, and reflection, we soften the edges of our stories, and discover something new.
              </p>

              <p className="text-sm sm:text-base md:text-lg leading-relaxed" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                If this sounds familiar, there's another way forward. These sessions aren't about becoming an artist. They're about becoming more yourself.
              </p>

              {/* You Leave With Section */}
              <div className="space-y-4 pt-4">
                <h3 className="text-xl sm:text-2xl md:text-3xl" style={{ fontFamily: "'Playfair Display', serif" }}>
                  You leave with:
                </h3>

                <div className="space-y-3">
                  <div className="border-2 border-white/40 rounded-lg px-4 md:px-6 py-3 md:py-4 bg-white/10 backdrop-blur-sm flex gap-3">
                    <span className="text-xl flex-shrink-0">+</span>
                    <p className="text-sm sm:text-base leading-relaxed" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                      A personal masterpiece, a simple mindfulness technique to use at work, and a memory of laughter with someone new.
                    </p>
                  </div>

                  <div className="border-2 border-white/40 rounded-lg px-4 md:px-6 py-3 md:py-4 bg-white/10 backdrop-blur-sm flex gap-3">
                    <span className="text-xl flex-shrink-0">+</span>
                    <p className="text-sm sm:text-base leading-relaxed" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                      You leave with a clearer mind and a real sense of calm. Most people feel lighter, more relaxed, often realizing how much stress they were holding. Creating gives your nervous system a chance to reset.
                    </p>
                  </div>

                  <div className="border-2 border-white/40 rounded-lg px-4 md:px-6 py-3 md:py-4 bg-white/10 backdrop-blur-sm flex gap-3">
                    <span className="text-xl flex-shrink-0">+</span>
                    <p className="text-sm sm:text-base leading-relaxed" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                      Most importantly, you reconnect with yourself and others. These sessions aren't about talent or performance. They're about showing up, feeling supported, and remembering what matters.
                    </p>
                  </div>
                </div>
              </div>

              {/* CTA Button */}
              <div className="pt-4">
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                  className="bg-white text-[#8B4049] px-6 sm:px-8 py-3 md:py-4 rounded-full hover:bg-gray-100 transition-colors inline-flex items-center gap-2 shadow-lg text-sm md:text-base" 
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >
                  <span className="text-lg">+</span>
                  <span><strong>This is your space to feel again. Begin here.</strong></span>
                </motion.button>
              </div>
            </motion.div>

            {/* Right Image */}
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="lg:order-last"
            >
              <img 
                src={pamelaImage}
                alt="Pamela welcoming you to Art Bubbles"
                className="rounded-lg w-full h-auto object-cover"
              />
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Testimonials Section */}
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="py-16 md:py-24 px-4 md:px-8 relative"
        style={{ 
          backgroundColor: '#FFF5F0'
        }}
      >

        <div className="relative z-10 max-w-7xl mx-auto">
          {/* Section Label */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-6 md:mb-8"
          >
            <p className="text-[#D24D68] text-xs md:text-sm tracking-widest flex items-center justify-center gap-2">
              <span className="w-2 h-2 bg-[#D24D68] rounded-full"></span>
              TESTIMONIALS
            </p>
          </motion.div>

          {/* Heading */}
          <div className="text-center mb-8 md:mb-12 max-w-4xl mx-auto">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl mb-4 md:mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
              The <span className="italic">Brush</span> I Left More Than <span className="italic">Color Behind</span>
            </h2>
            
            {/* Subheading */}
            <p className="text-sm sm:text-base md:text-lg text-gray-800" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              Pamela Lodigiani brings together a unique blend of <strong>structure and soul</strong>. With a <strong>Master's in Architecture and Engineering</strong>, 
              multiple <strong>international art awards</strong>, and <strong>published works</strong> across Italy and Australia, her 
              experience bridges logic and intuition, discipline and play.
            </p>
          </div>

          {/* Marquee Testimonials Container */}
          <div className="relative overflow-hidden mb-10 md:mb-12">
            {/* Gradient Overlays */}
            <div className="absolute inset-y-0 left-0 w-20 md:w-32 bg-gradient-to-r from-pink-100/90 to-transparent z-10 pointer-events-none"></div>
            <div className="absolute inset-y-0 right-0 w-20 md:w-32 bg-gradient-to-l from-pink-100/90 to-transparent z-10 pointer-events-none"></div>

            {/* Scrolling Testimonials */}
            <div className="flex animate-marquee-smooth gap-6">
              {/* First Set */}
              <TestimonialCard 
                text="Pamela has a beautiful soul and spirit. She created a safe space and a very enjoyable painting experience. I thoroughly enjoyed it and will go again."
                highlight="Pamela has a beautiful soul and spirit."
                author="Maria, Participant"
              />
              <TestimonialCard 
                text="I came feeling stuck and left feeling inspired. The creative process opened something in me I didn't know was there. Highly recommend!"
                highlight="I came feeling stuck and left feeling inspired."
                author="James, Corporate Workshop"
              />
              <TestimonialCard 
                text="This wasn't just painting—it was healing. Pamela's guidance helped me process emotions I'd been carrying for years. Thank you."
                highlight="This wasn't just painting—it was healing."
                author="Sophie, Retreat Participant"
              />
              <TestimonialCard 
                text="Our team bonded in ways I've never seen before. The art brought down walls and built real connections. A transformative experience."
                highlight="Our team bonded in ways I've never seen before."
                author="David, Team Leader"
              />
              <TestimonialCard 
                text="I haven't touched a paintbrush since childhood. This experience reminded me that creativity is still alive in me. Pure joy!"
                highlight="This experience reminded me that creativity is still alive in me."
                author="Rachel, Individual Session"
              />
              <TestimonialCard 
                text="The blend of structure and freedom was perfect. I left with clarity, calm, and a beautiful painting to remember the moment."
                highlight="I left with clarity, calm, and a beautiful painting."
                author="Thomas, Workshop Attendee"
              />
              
              {/* Duplicate Set for Seamless Loop */}
              <TestimonialCard 
                text="Pamela has a beautiful soul and spirit. She created a safe space and a very enjoyable painting experience. I thoroughly enjoyed it and will go again."
                highlight="Pamela has a beautiful soul and spirit."
                author="Maria, Participant"
              />
              <TestimonialCard 
                text="I came feeling stuck and left feeling inspired. The creative process opened something in me I didn't know was there. Highly recommend!"
                highlight="I came feeling stuck and left feeling inspired."
                author="James, Corporate Workshop"
              />
              <TestimonialCard 
                text="This wasn't just painting—it was healing. Pamela's guidance helped me process emotions I'd been carrying for years. Thank you."
                highlight="This wasn't just painting—it was healing."
                author="Sophie, Retreat Participant"
              />
              <TestimonialCard 
                text="Our team bonded in ways I've never seen before. The art brought down walls and built real connections. A transformative experience."
                highlight="Our team bonded in ways I've never seen before."
                author="David, Team Leader"
              />
              <TestimonialCard 
                text="I haven't touched a paintbrush since childhood. This experience reminded me that creativity is still alive in me. Pure joy!"
                highlight="This experience reminded me that creativity is still alive in me."
                author="Rachel, Individual Session"
              />
              <TestimonialCard 
                text="The blend of structure and freedom was perfect. I left with clarity, calm, and a beautiful painting to remember the moment."
                highlight="I left with clarity, calm, and a beautiful painting."
                author="Thomas, Workshop Attendee"
              />
            </div>
          </div>

          {/* CTA Button */}
          <div className="text-center">
            <button className="bg-[#8B4049] text-white px-6 sm:px-8 py-3 md:py-4 rounded-full hover:bg-[#6d2f35] transition-colors inline-flex items-center gap-2 text-sm md:text-base shadow-lg" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              <span className="text-lg">+</span>
              <span>Start Your Own Transformation</span>
            </button>
          </div>
        </div>
      </motion.div>

      {/* About Pamela Section */}
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="py-12 md:py-20 px-4 md:px-8" 
        style={{ backgroundColor: '#FFE8EE' }}
      >
        <div className="max-w-7xl mx-auto">
          {/* Top Section - Image and Bio */}
          <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-center mb-12 md:mb-16">
            {/* Image */}
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="w-full lg:w-[45%] flex-shrink-0"
            >
              <div className="relative rounded-2xl overflow-hidden" style={{ backgroundColor: '#C85B73' }}>
                <img 
                  src={pamelaAboutImage} 
                  alt="Pamela Lodigiani" 
                  className="w-full h-auto object-cover"
                />
              </div>
            </motion.div>

            {/* Bio Content */}
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="w-full lg:w-[55%]"
            >
              {/* Label */}
              <p className="text-[#D24D68] text-xs md:text-sm tracking-widest mb-4 flex items-center gap-2 font-bold" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                <span className="w-2 h-2 bg-[#D24D68] rounded-full"></span>
                ABOUT PAMELA
              </p>

              {/* Heading */}
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl mb-6 md:mb-8 leading-tight" style={{ fontFamily: "'Playfair Display', serif" }}>
                <span className="italic block text-[40px] text-left">Some lives unfold in straight lines.</span>
                <span className="block whitespace-nowrap">Mine moved through structure</span>
                before flowing into color.
              </h2>

              {/* Body Text */}
              <div className="space-y-4 md:space-y-5 text-sm sm:text-base md:text-lg text-gray-800" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                <p className="leading-relaxed">
                  I trained as an <strong>architect and engineer</strong> <strong>in Milan</strong>, only to discover 
                  that what truly lit me up was art, connection, and authenticity. 
                  Life offered an invitation. First softly. Then all at once. <strong>It was 
                  time to return to what mattered most.</strong>
                </p>

                <p className="leading-relaxed">
                  After becoming a mother I walked away from a structured life 
                  that no longer reflected who I was. I created this path not just 
                  for myself but for others who feel the call to live with purpose, 
                  creativity, and joy. My work is rooted in personal transformation.
                </p>
              </div>

              {/* CTA Button */}
              <div className="mt-6 md:mt-8">
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                  className="bg-[#8B4049] text-white px-6 md:px-8 py-3 md:py-4 rounded-full hover:bg-[#6d2f35] transition-colors inline-flex items-center gap-2 text-sm md:text-base shadow-lg" 
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >
                  <span className="text-lg">+</span>
                  <span>Trust the part of you that's curious. Let's explore.</span>
                </motion.button>
              </div>
            </motion.div>
          </div>

          {/* Bottom Section - Sanctuary Box */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="bg-[#FFD6E0] rounded-2xl px-6 md:px-10 py-8 md:py-12 max-w-5xl mx-auto"
          >
            <h3 className="text-2xl sm:text-3xl md:text-4xl text-center mb-6 md:mb-8" style={{ fontFamily: "'Playfair Display', serif" }}>
              <span className="italic font-black">Art became my sanctuary.</span>
            </h3>
            
            <div className="space-y-4 md:space-y-5 text-sm sm:text-base md:text-lg text-gray-800 text-center" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              <p className="leading-relaxed">
                Then it became my method. Today, it's how I help others transform. My childhood experiences with art 
                became a refuge. I created Art Bubbles not just as a space to paint, but as a space to remember. Who 
                you are. What you love. And what becomes possible when creativity leads. Later I chose to honor that 
                inner knowing and reshape my career around it.
              </p>

              <p className="leading-relaxed">
                Now I hold space for others to return to themselves. To feel seen. To feel heard.<br />
                <strong>To feel uplifted through creativity.</strong>
              </p>
            </div>
          </motion.div>
        </div>
      </motion.div>

    {/* Values Section */}
    <motion.div 
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6 }}
      className="pt-96 md:pt-[500px] pb-0 bg-contain bg-top bg-no-repeat relative bg-[#FFE5EA]"
      style={{ backgroundImage: `url(${valuesBackground})` }}
    >
      {/* Icy blur overlay */}
      <div className="absolute inset-0 bg-white/20 backdrop-blur-[2px]"></div>
      
      <div className="max-w-6xl mx-auto relative z-10 pb-0 px-6 md:px-8">
        {/* Main Heading */}
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-center mb-4 md:mb-6" 
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          We believe creativity is a birthright, <span className="italic">not a bonus.</span>
        </motion.h2>

        {/* Subheading */}
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-center text-base md:text-lg mb-6 md:mb-8 text-gray-800" 
          style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
        >
          What guides us isn&apos;t just technique. It&apos;s truth, connection, and care.
        </motion.p>

        {/* Values Grid */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="grid md:grid-cols-2 gap-6 md:gap-x-12 md:gap-y-6 mb-6 md:mb-8 max-w-5xl mx-auto"
        >
          {/* Value 1 */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <p className="text-sm md:text-base" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              <strong>Creativity over perfection:</strong> Everyone is welcome, and no experience is needed.
            </p>
          </motion.div>

          {/* Value 2 */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            <p className="text-sm md:text-base" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              <strong>Community over comparison:</strong> We create side by side, not in competition.
            </p>
          </motion.div>

          {/* Value 3 */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            <p className="text-sm md:text-base" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              <strong>Presence over pressure:</strong> These sessions are held gently, with respect for your pace.
            </p>
          </motion.div>

          {/* Value 4 */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.7 }}
          >
            <p className="text-sm md:text-base" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              <strong>Playfulness over performance:</strong> Transformation doesn't have to be hard. It can be joyful, colorful, and shared.
            </p>
          </motion.div>

          {/* Value 5 */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="md:col-span-2"
          >
            <p className="text-sm md:text-base" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              <strong>Expression over explanation:</strong> You don't need to justify your emotions. You can paint them.
            </p>
          </motion.div>
        </motion.div>

        {/* CTA Button */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.9 }}
          className="flex justify-center"
        >
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            className="bg-[#800020] hover:bg-[#600018] text-white px-8 py-4 rounded-full transition-colors text-base md:text-lg" 
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            + Feel seen. Begin with paint, not pressure.
          </motion.button>
        </motion.div>
      </div>

      {/* Bottom Gradient Background */}
      <div 
        className="w-full h-16 md:h-24 bg-cover bg-top bg-no-repeat relative"
        style={{ backgroundImage: `url(${valuesBottomGradient})` }}
      >
        {/* Smooth gradient overlay for blending */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#83242F]/20"></div>
      </div>

      {/* Free Guide Download Section */}
      <FreeGuideSection />

      {/* Footer */}
      <Footer />
    </motion.div>
    </div>
  );
}