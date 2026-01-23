import { ArtBubblesLogo } from './components/ArtBubblesLogo';
import { ServiceAccordion } from './components/ServiceAccordion';
import { TestimonialCard } from './components/TestimonialCard';
import FreeGuideSection from './components/FreeGuideSection';
import Footer from './components/Footer';
import backgroundImage from './assets/backround images/Pamela_backround3.png';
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
import cardImage1 from './assets/cards/Frame 11.png';
import cardImage2 from './assets/cards/Frame 12.png';
import cardImage3 from './assets/cards/Frame 13.png';
import cardImage4 from './assets/cards/Frame 14.png';
import cardImage5 from './assets/cards/Frame 15.png';
import marqueeBackground from 'figma:asset/8be474e5e8433f3bff5f9425f9dfb43ba27e7dae.png';
import serviceImage1 from './assets/services/Frame 1707482097.png';
import serviceImage2 from './assets/services/Frame 1707482098.png';
import serviceImage3 from './assets/services/Frame 1707482099.png';
import serviceImage4 from './assets/services/Frame 1707482100.png';
import serviceImage5 from './assets/services/Frame 1707482101.png';
import brushImage from './assets/brushes/Layer 1.png';
import pamelaBgImage from './assets/backround images/pamela_bg.png';
import newBgImage from './assets/backround images/new bg.png';
import newBgImage2 from './assets/backround images/new bg (2).png';
import pinkBg from './assets/backround images/pink_bg.png';
import sideSvgImage from './assets/backround images/SVG.png';
import quoteTopLeft from './assets/quotes/Vector (1).png';
import quoteBottomRight from './assets/quotes/Vector (2).png';
import aboutPamelaBg from './assets/backround images/bg.pink.png';
import pamelaAboutImageNew from './assets/backround images/pamela.png';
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
import { Check, Menu, X, Search, ShoppingCart, User } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion } from 'motion/react';

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  // Testimonials data
  const testimonials = [
    {
      text: "Pamela has a beautiful soul and spirit. She created a safe space and a very enjoyable painting experience. I thoroughly enjoyed it and will go again.",
      author: "Maria, Participant",
      firstSentence: "Pamela has a beautiful soul and spirit."
    },
    {
      text: "The experience was transformative. I found peace and clarity through the creative process. Pamela's guidance was gentle and inspiring.",
      author: "Sarah, Workshop Attendee",
      firstSentence: "The experience was transformative."
    },
    {
      text: "I never thought I could paint, but Pamela made it accessible and joyful. The session was a highlight of my month.",
      author: "James, Corporate Team Member",
      firstSentence: "I never thought I could paint."
    },
    {
      text: "Art Bubbles created a space where I could truly express myself without judgment. It was healing and empowering.",
      author: "Emma, Community Participant",
      firstSentence: "Art Bubbles created a space."
    },
    {
      text: "This workshop changed my perspective on creativity. I discovered that art isn't about perfection, it's about expression and connection.",
      author: "Lisa, Corporate Retreat",
      firstSentence: "This workshop changed my perspective."
    },
    {
      text: "Pamela's approach is gentle yet powerful. She creates an environment where everyone feels safe to explore and create.",
      author: "Michael, Community Group",
      firstSentence: "Pamela's approach is gentle yet powerful."
    }
  ];
  const [expandedIndividual, setExpandedIndividual] = useState<string | null>('paintSip');
  const [expandedTeam, setExpandedTeam] = useState<string | null>(null);
  
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section with Background */}
      <div 
        className="relative bg-cover bg-right bg-no-repeat min-h-[700px] sm:min-h-[800px] md:min-h-[900px] overflow-hidden hero-bg-mobile bg-pink-100 md:bg-transparent"
        style={{ 
          backgroundImage: `url(${backgroundImage})`,
          backgroundSize: 'cover'
        }}
      >
        {/* Pink to White Gradient Overlay - Responsive width */}
        <div className="absolute inset-0 bg-gradient-to-r from-pink-100/60 via-pink-50/20 to-transparent md:w-[60%] w-full"></div>
        {/* Navigation */}
        <nav className="relative z-20 flex items-center justify-between px-3 sm:px-4 md:px-6 lg:px-8 py-3 sm:py-4 md:py-6 w-full max-w-7xl mx-auto">
          {/* Logo on the left */}
          <div className="flex-shrink-0 logo-container">
          <ArtBubblesLogo />
          </div>
          
          {/* Desktop Navigation - Center - Stretched */}
          <div className="hidden lg:flex items-center justify-center flex-1 gap-8">
            <a href="#private-teams" className="nav-link whitespace-nowrap">Private and Teams</a>
            <a href="#workshops" className="nav-link whitespace-nowrap">Workshops</a>
            <a href="#online-courses" className="nav-link whitespace-nowrap">Online Courses</a>
            <a href="#transform" className="nav-link whitespace-nowrap">Transform Your Life</a>
            <a href="#pamela-insider" className="nav-link whitespace-nowrap">Pamela Insider</a>
          </div>

          {/* Right side - Icons and CTA */}
          <div className="flex items-center gap-2 sm:gap-3 md:gap-4 flex-shrink-0">
            {/* Icons */}
            <div className="hidden lg:flex items-center gap-4">
              <button className="nav-icon p-2">
                <Search size={24} />
              </button>
              <button className="nav-icon p-2">
                <ShoppingCart size={24} />
              </button>
              <button className="nav-icon p-2">
                <User size={24} />
            </button>
          </div>

            {/* Work With Me Button */}
            <button 
              className="hidden md:block text-white px-4 sm:px-5 md:px-8 py-2 sm:py-2.5 md:py-3 rounded-full transition-colors text-xs sm:text-sm md:text-base whitespace-nowrap ml-3 sm:ml-4 md:ml-6"
              style={{ 
                backgroundColor: '#D24D68',
                border: 'none'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#C23D58';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#D24D68';
              }}
            >
              Work With Me
            </button>

          {/* Mobile Menu Button */}
          <button 
            className="lg:hidden p-1.5 sm:p-2 text-gray-700 flex-shrink-0"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={20} className="sm:w-6 sm:h-6" /> : <Menu size={20} className="sm:w-6 sm:h-6" />}
          </button>
          </div>
        </nav>

        {/* Mobile Navigation Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden relative z-30 bg-white/95 backdrop-blur-md border-t border-gray-200">
            <div className="px-4 sm:px-6 py-4 sm:py-6 space-y-3 sm:space-y-4">
              <a href="#private-teams" className="nav-link block py-2 text-base sm:text-lg">Private and Teams</a>
              <a href="#workshops" className="nav-link block py-2 text-base sm:text-lg">Workshops</a>
              <a href="#online-courses" className="nav-link block py-2 text-base sm:text-lg">Online Courses</a>
              <a href="#transform" className="nav-link block py-2 text-base sm:text-lg">Transform Your Life</a>
              <a href="#pamela-insider" className="nav-link block py-2 text-base sm:text-lg">Pamela Insider</a>
              <div className="flex items-center gap-3 sm:gap-4 pt-2">
                <button className="nav-icon p-1.5 sm:p-2">
                  <Search size={20} className="sm:w-6 sm:h-6" />
                </button>
                <button className="nav-icon p-1.5 sm:p-2">
                  <ShoppingCart size={20} className="sm:w-6 sm:h-6" />
                </button>
                <button className="nav-icon p-1.5 sm:p-2">
                  <User size={20} className="sm:w-6 sm:h-6" />
                </button>
              </div>
              <button 
                className="w-full text-white px-6 sm:px-8 py-2.5 sm:py-3 rounded-full transition-colors mt-4 sm:mt-6 text-sm sm:text-base"
                style={{ 
                  backgroundColor: '#D24D68',
                  border: 'none'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#C23D58';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = '#D24D68';
                }}
              >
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
              <span className="block text-center text-[34px] sm:text-[44px] md:text-[52px]" style={{ fontFamily: "'DM Serif Display', serif", fontWeight: 546, color: '#D24D68' }}>Create, Connect, Transform</span>
              <span className="block italic text-center text-[34px] sm:text-[44px] md:text-[52px]" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400, color: '#D24D68' }}>
                <span className="relative inline-block px-3 py-1">
                  <svg className="absolute inset-0 w-full h-full opacity-30" viewBox="0 0 400 60" preserveAspectRatio="none" style={{ zIndex: -1 }}>
                    <path d="M0 30 Q50 20, 100 25 T200 30 Q250 35, 300 28 T400 30" stroke="white" strokeWidth="25" fill="none" strokeLinecap="round" />
                    <path d="M10 35 Q60 25, 110 30 T210 35 Q260 40, 310 33 T410 35" stroke="white" strokeWidth="20" fill="none" strokeLinecap="round" opacity="0.7" />
                    <path d="M5 28 Q55 18, 105 23 T205 28 Q255 33, 305 26 T405 28" stroke="white" strokeWidth="18" fill="none" strokeLinecap="round" opacity="0.5" />
                  </svg>
                  <span>One Brushstroke</span>
                </span> at a Time.
              </span>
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
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="text-sm sm:text-base md:text-lg leading-relaxed text-center space-y-3" 
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", color: '#D24D68' }}
            >
              <p>
                Empowering art experiences designed to <strong>awaken your creativity, calm your mind, and reconnect you to yourself and those
                around you.</strong>
              </p>
              <p>
                With a rich blend of intuition, color, and community, every session becomes an invitation to rediscover the wisdom already within you.
              </p>
            </motion.div>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="text-sm sm:text-base text-center mb-2 text-black mt-6 md:mt-8 font-bold" 
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              Leave with more than a Painting.
            </motion.p>
            
            <motion.button 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.8 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className="text-white px-4 sm:px-6 md:px-8 py-3 md:py-4 rounded-full transition-colors text-xs sm:text-sm md:text-base mx-auto block" 
              style={{ 
                fontWeight: 400,
                backgroundColor: '#D24D68',
                border: 'none'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#C23D58';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#D24D68';
              }}
            >
              Begin You're Creative Journey
            </motion.button>
          </motion.div>
        </div>
      </div>

      {/* Light Pink Accent Section Below */}
      <div className="bg-pink-100/60"></div>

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
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl mb-4 md:mb-6" style={{ color: '#D24D68', fontFamily: "'DM Serif Display', serif" }}>
              The <span className="italic">Wisdom</span> Behind the <span className="italic relative inline-block px-2 sm:px-3" style={{ zIndex: 1 }}>
                Method
                <img 
                  src={brushImage} 
                  alt="brushstroke" 
                  className="absolute top-1/2 left-0 h-auto pointer-events-none"
                  style={{ 
                    transform: 'translateY(-50%)',
                    width: 'calc(100% + 1.5rem)',
                    opacity: 0.6,
                    zIndex: -1,
                    maxHeight: '80%'
                  }}
                />
              </span>
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-gray-800 mb-3 md:mb-4">
              Pamela Lodigiani brings together a unique blend of <strong>structure and soul.</strong><br />
              With a <strong>Master's in Architecture and Engineering,</strong> multiple <strong>international art awards,</strong> and<br />
              published works across Italy and Australia, her experience bridges logic and intuition,<br />
              discipline and play. Art Bubbles has served organizations, councils, and community groups<br />
              across New South Wales with integrity, warmth, and depth.
            </p>
            <p className="text-sm sm:text-base md:text-lg text-gray-800 mb-6 md:mb-8">
              At the core of this work is a transformative, intuitive, non-judgmental, and replicable process<br />
              that follows a natural rhythm. No talent required. Just a willingness to show up:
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
            </motion.div>
          </div>

          {/* Explore Button */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-6 md:mb-8"
          >
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className="text-white px-4 sm:px-6 md:px-8 py-2.5 md:py-3 rounded-full transition-colors inline-flex items-center gap-2 text-sm md:text-base"
              style={{ backgroundColor: '#D24D68', fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#c03d58'}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#D24D68'}
            >
              <span>Explore the Method Behind the Magic</span>
            </motion.button>
          </motion.div>

          {/* Quote */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
            style={{ color: '#D24D68', fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            <p className="text-sm sm:text-base md:text-lg italic mb-2">
              "I started to see that people weren't just painting.<br />
              They were empowering themselves through the energy of the group."
            </p>
            <p className="text-sm sm:text-base md:text-lg">
              — Pamela Lodigiani
            </p>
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
            className="mb-10 md:mb-16 max-w-7xl mx-auto"
          >
            <div className="flex flex-col md:flex-row md:items-start gap-6 md:gap-8 mb-8 md:mb-12">
              {/* Left side - Heading */}
              <div className="flex-1">
                <p className="text-[#D24D68] text-xs md:text-sm tracking-widest mb-3 md:mb-4 flex items-center gap-2">
                  <span className="w-2 h-2 bg-[#D24D68] rounded-full"></span>
              OUR SERVICES
            </p>
                <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl" style={{ fontFamily: "'DM Serif Display', serif", color: '#D24D68' }}>
                  Where{' '}
                  <span className="relative inline-block">
                    <span className="italic">Color Heals</span>
                    <svg className="absolute -bottom-1 left-0 w-full h-2 opacity-30" viewBox="0 0 200 20" preserveAspectRatio="none">
                      <path d="M0,15 Q50,5 100,10 T200,8" stroke="#D24D68" strokeWidth="3" fill="none" strokeLinecap="round"/>
                    </svg>
                  </span>
                  , Stories Unfold, and{' '}
                  <span className="relative inline-block">
                    <span className="italic">Community Stays</span>
                    <svg className="absolute -bottom-1 left-0 w-full h-2 opacity-30" viewBox="0 0 200 20" preserveAspectRatio="none">
                      <path d="M0,15 Q50,5 100,10 T200,8" stroke="#D24D68" strokeWidth="3" fill="none" strokeLinecap="round"/>
                    </svg>
                  </span>
            </h2>
              </div>
              
              {/* Right side - Description */}
              <div className="flex-1 pt-8 md:pt-10 ml-4 md:ml-6">
                <p className="text-sm sm:text-base md:text-lg text-gray-800">
              Whether you're a corporate team seeking true connection, a caregiving community in need of joy, or an individual 
              navigating change these offerings are crafted to be inclusive, empowering, and deeply restorative.
            </p>
              </div>
            </div>
          </motion.div>

          {/* Services Cards Grid */}
          <div className="mb-12 md:mb-16">
            {/* Top Row - 3 cards */}
            <div className="flex flex-wrap sm:flex-nowrap justify-center gap-2 sm:gap-3 md:gap-4 mb-3 md:mb-4 max-w-5xl mx-auto px-2 sm:px-0">
              {/* Service Card 1 - Private Paint and sip */}
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="relative group overflow-hidden rounded-xl md:rounded-2xl aspect-[4/3] cursor-pointer"
                style={{ width: '100%', maxWidth: '280px', flexShrink: 0 }}
              >
                <img 
                  src={serviceImage1} 
                  alt="Private Paint and sip" 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </motion.div>
              
              {/* Service Card 2 - Corporate and community event */}
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="relative group overflow-hidden rounded-xl md:rounded-2xl aspect-[4/3] cursor-pointer"
                style={{ width: '100%', maxWidth: '280px', flexShrink: 0 }}
              >
                <img 
                  src={serviceImage2} 
                  alt="Corporate and community event" 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                    </motion.div>

              {/* Service Card 3 - Retreats and Workshops */}
                  <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="relative group overflow-hidden rounded-xl md:rounded-2xl aspect-[4/3] cursor-pointer"
                style={{ width: '100%', maxWidth: '280px', flexShrink: 0 }}
              >
                <img 
                  src={serviceImage3} 
                  alt="Retreats and Workshops" 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                  </motion.div>
                </div>

            {/* Bottom Row - 2 cards centered */}
            <div className="flex flex-wrap sm:flex-nowrap justify-center gap-2 sm:gap-3 md:gap-4 max-w-3xl mx-auto px-2 sm:px-0">
              {/* Service Card 4 - Online programs */}
                    <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="relative group overflow-hidden rounded-xl md:rounded-2xl aspect-[4/3] cursor-pointer"
                style={{ width: '100%', maxWidth: '280px', flexShrink: 0 }}
              >
                <img 
                  src={serviceImage4} 
                  alt="Online programs" 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                    </motion.div>
                  
              {/* Service Card 5 - Creative coaching */}
                  <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="relative group overflow-hidden rounded-xl md:rounded-2xl aspect-[4/3] cursor-pointer"
                style={{ width: '100%', maxWidth: '280px', flexShrink: 0 }}
              >
                <img 
                  src={serviceImage5} 
                  alt="Creative coaching" 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </motion.div>
            </div>
          </div>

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
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl mb-2 md:mb-3 font-normal" style={{ fontFamily: "'DM Serif Display', serif", color: '#D24D68' }}>
              <span className="relative inline-block">
                <img 
                  src={brushImage} 
                  alt="brushstroke" 
                  className="absolute -bottom-2 left-0 w-full opacity-50 -z-10"
                />
                <span className="relative z-10">We don't just paint.</span>
              </span>
            </h2>
            <h3 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl mb-6 md:mb-8 font-normal" style={{ fontFamily: "'DM Serif Display', serif", fontStyle: 'italic', color: '#D24D68' }}>
              We reconnect. We rewire. We restore.
            </h3>
            <p className="text-base sm:text-lg md:text-xl text-gray-700 leading-relaxed" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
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
                <div className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-[#D24D68] mb-3 md:mb-4 leading-none font-light" style={{ fontFamily: "'DM Serif Display', serif" }}>81%</div>
                <p className="text-sm sm:text-base md:text-lg text-gray-600 leading-relaxed" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  of participants in art-based sessions report improved psychological well-being.
                </p>
              </div>

              {/* Stat 2 */}
              <div className="text-center">
                <div className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-[#D24D68] mb-3 md:mb-4 leading-none font-light" style={{ fontFamily: "'DM Serif Display', serif" }}>73%</div>
                <p className="text-sm sm:text-base md:text-lg text-gray-600 leading-relaxed" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  experience less anxiety, stress, and depression, especially in children and teens.
                </p>
              </div>

              {/* Stat 3 */}
              <div className="text-center">
                <div className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-[#D24D68] mb-3 md:mb-4 leading-none font-light" style={{ fontFamily: "'DM Serif Display', serif" }}>68%</div>
                <p className="text-sm sm:text-base md:text-lg text-gray-600 leading-relaxed" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  of trauma survivors show a reduction in PTSD symptoms.
                </p>
              </div>

              {/* Stat 4 */}
              <div className="text-center">
                <div className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-[#D24D68] mb-3 md:mb-4 leading-none font-light" style={{ fontFamily: "'DM Serif Display', serif" }}>85%</div>
                <p className="text-sm sm:text-base md:text-lg text-gray-600 leading-relaxed" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  of pregnant women report relief from prenatal anxiety and depression.
                </p>
              </div>
            </div>

            {/* Second Row */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 lg:gap-12">
              {/* Stat 5 */}
              <div className="text-center">
                <div className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-[#D24D68] mb-3 md:mb-4 leading-none font-light" style={{ fontFamily: "'DM Serif Display', serif" }}>34%</div>
                <p className="text-sm sm:text-base md:text-lg text-gray-600 leading-relaxed" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  of cancer patients feel less fatigue and physical pain after creative engagement.
                </p>
              </div>

              {/* Stat 6 */}
              <div className="text-center">
                <div className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-[#D24D68] mb-3 md:mb-4 leading-none font-light" style={{ fontFamily: "'DM Serif Display', serif" }}>76%</div>
                <p className="text-sm sm:text-base md:text-lg text-gray-600 leading-relaxed" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  of veterans report post-traumatic growth through artistic expression.
                </p>
              </div>

              {/* Stat 7 */}
              <div className="text-center">
                <div className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-[#D24D68] mb-3 md:mb-4 leading-none font-light" style={{ fontFamily: "'DM Serif Display', serif" }}>77%</div>
                <p className="text-sm sm:text-base md:text-lg text-gray-600 leading-relaxed" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  of people with autism show improved communication and social skills.
                </p>
              </div>

              {/* Stat 8 */}
              <div className="text-center">
                <div className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-[#D24D68] mb-3 md:mb-4 leading-none font-light" style={{ fontFamily: "'DM Serif Display', serif" }}>79%</div>
                <p className="text-sm sm:text-base md:text-lg text-gray-600 leading-relaxed" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  say their self-esteem and self-image noticeably improve.
                </p>
              </div>
            </div>
          </div>

          {/* Bottom Text */}
          <div className="text-center mb-8 md:mb-10">
            <p className="text-base sm:text-lg md:text-xl text-gray-700 leading-relaxed">
              <span style={{ color: '#D24D68' }}>Pamela has guided over <strong className="font-semibold">300 sessions</strong> that echo these findings.</span><br />
              <span className="text-gray-900">Whether it's a corporate retreat or a community gathering, people leave lighter,<br />
              more grounded, and deeply seen.</span>
            </p>
          </div>

          {/* CTA Button */}
          <div className="text-center">
            <button className="bg-[#D24D68] text-white px-6 sm:px-8 md:px-10 py-3 md:py-4 rounded-full hover:bg-[#a8324a] hover:scale-105 hover:shadow-xl transition-all duration-300 inline-flex items-center gap-2 shadow-lg text-sm md:text-base" style={{ fontFamily: "'DM Serif Display', serif" }}>
              <span>Explore how Painting Together Creates more than Art</span>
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
        className="py-12 md:py-20 pb-24 md:pb-32 px-4 md:px-8 relative min-h-[600px] md:min-h-[800px]"
                style={{ 
          backgroundImage: `url(${newBgImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        <div className="max-w-7xl mx-auto relative z-10">
          {/* Upper Center - Title and First Text Block */}
            <motion.div 
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            className="text-center mb-8 md:mb-12"
            >
              {/* Main Heading */}
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl mb-4 md:mb-6 px-2" style={{ fontFamily: "'DM Serif Display', serif", color: '#D24D68' }}>
              <span className="block sm:inline">When You're Carrying Too Much,</span><br className="hidden sm:block" />
              <span>
                <span className="relative inline-block">
                  <span className="relative z-20">Creativity</span>
                  <img 
                    src={brushImage} 
                    alt="brushstroke" 
                    className="absolute top-1/2 left-0 w-full h-auto opacity-50 z-0"
                    style={{ transform: 'translateY(-50%)' }}
                  />
                </span>
                {' '}Can Carry You
              </span>
              </h2>

            {/* First Text Block in Pink Box */}
            <div className="rounded-lg px-4 md:px-6 py-3 md:py-4 max-w-3xl mx-auto border-2 border-white shadow-md" style={{ backgroundColor: 'rgba(255, 245, 250, 0.8)' }}>
              <p className="text-sm sm:text-base md:text-lg leading-relaxed" style={{ fontFamily: "'Playfair Display', serif", color: '#D24D68' }}>
                We carry invisible blocks: The belief we must be good at something to enjoy it.<br />
                <span className="font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>Maybe you've said: "I'm not creative." Or "I haven't painted since school."</span>
                  </p>
                </div>
          </motion.div>

          <div className="max-w-7xl mx-auto">
            {/* Left Content */}
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="space-y-6 md:space-y-8 max-w-4xl"
            >

              {/* Body Text */}
              <p className="text-sm sm:text-base md:text-lg leading-relaxed text-gray-900" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                That expressing ourselves is a luxury. That healing is only for those in crisis. These sessions offer an alternative. A different kind of room. One where no one is judged, and everyone is invited. Through color, movement, and reflection, we soften the edges of our stories, and discover something new.
              </p>

              <p className="text-sm sm:text-base md:text-lg leading-relaxed font-semibold text-gray-900" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                If this sounds familiar, there's another way forward. These sessions aren't about becoming an artist. They're about becoming more yourself.
              </p>

              {/* You Leave With Section */}
              <div className="space-y-4 pt-4">
                <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold text-gray-900" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  You leave with:
                </h3>

                <div className="space-y-3">
                  <div className="bg-white rounded-lg px-4 md:px-6 py-3 md:py-4 border-2 border-white shadow-md flex gap-3">
                    <img src={sideSvgImage} alt="" className="w-[14px] h-[14px] flex-shrink-0" />
                    <p className="text-sm sm:text-base leading-relaxed text-gray-800" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                      A personal masterpiece, a simple mindfulness technique to use at work, and a memory of laughter with someone new.
                    </p>
                  </div>

                  <div className="bg-white rounded-lg px-4 md:px-6 py-3 md:py-4 border-2 border-white shadow-md flex gap-3">
                    <img src={sideSvgImage} alt="" className="w-[14px] h-[14px] flex-shrink-0" />
                    <p className="text-sm sm:text-base leading-relaxed text-gray-800" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                      You leave with a clearer mind and a real sense of calm. Most people feel lighter, more relaxed, often realizing how much stress they were holding. Creating gives your nervous system a chance to reset.
                    </p>
                  </div>

                  <div className="bg-white rounded-lg px-4 md:px-6 py-3 md:py-4 border-2 border-white shadow-md flex gap-3">
                    <img src={sideSvgImage} alt="" className="w-[14px] h-[14px] flex-shrink-0" />
                    <p className="text-sm sm:text-base leading-relaxed text-gray-800" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                      Most importantly, you reconnect with yourself and others. These sessions aren't about talent or performance. They're about showing up, feeling supported, and remembering what matters.
                    </p>
                  </div>
                </div>
              </div>

              {/* Text before button */}
              <p className="text-base sm:text-lg md:text-xl text-gray-900 mb-2" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                This is your space to feel again.
              </p>

              {/* CTA Button */}
              <div>
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                  className="bg-[#D24D68] text-white px-8 sm:px-12 py-3 md:py-4 rounded-full hover:bg-[#a8324a] transition-all duration-300 shadow-lg text-sm md:text-base" 
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >
                  Begin here.
                </motion.button>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Quote Box at Bottom - Centered and aligned with header */}
        <div className="max-w-7xl mx-auto mt-16 md:mt-24 pb-8 text-center">
          <div className="rounded-lg px-4 md:px-6 py-4 md:py-5 max-w-4xl mx-auto border-2 border-white shadow-md text-center" style={{ background: 'linear-gradient(to right, #D24D68, #FF99AE)' }}>
            <p className="text-sm sm:text-base md:text-lg leading-relaxed mb-2 text-white" style={{ fontFamily: "'Playfair Display', serif" }}>
              "Through art, I help people disconnect from daily stress and reconnect with their deeper self. Sometimes, just being off your phone and in a creative space for two hours changes everything."
            </p>
            <p className="text-sm sm:text-base font-semibold text-white" style={{ fontFamily: "'Playfair Display', serif" }}>
              — Pamela Lodigiani
            </p>
          </div>
        </div>
      </motion.div>

      {/* Testimonials Section */}
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="py-16 md:py-24 px-4 md:px-8 relative overflow-hidden"
        style={{ 
          backgroundImage: `url(${aboutPamelaBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        <div className="relative z-10 max-w-7xl mx-auto w-full">
          {/* Section Label */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-6 md:mb-8"
          >
            <p className="text-[#D24D68] text-xs md:text-sm tracking-widest flex items-center justify-center gap-2" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              <span className="w-2 h-2 bg-[#D24D68] rounded-full"></span>
              TESTIMONIALS
            </p>
          </motion.div>

          {/* Main Heading with Brushstrokes */}
          <div className="text-center mb-8 md:mb-12 max-w-4xl mx-auto">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl 2xl:text-7xl mb-6 md:mb-8" style={{ fontFamily: "'DM Serif Display', serif", color: '#D24D68' }}>
              <span className="block sm:inline">The{' '}Brush{' '}Left{' '}</span>
              <span className="relative inline-block px-2">
                <img 
                  src={brushImage} 
                  alt="brushstroke" 
                  className="absolute top-1/2 left-0 h-auto"
                  style={{ 
                    transform: 'translateY(-50%)',
                    width: 'calc(100% + 1rem)',
                    opacity: 0.5,
                    zIndex: -1
                  }}
                />
                <span className="relative" style={{ zIndex: 10 }}>More Than Color Behind</span>
              </span>
            </h2>
            
            {/* Introductory Paragraph */}
            <div className="text-sm sm:text-base md:text-lg text-gray-800 text-center" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              <p className="mb-3 md:mb-4">
                Pamela Lodigiani brings together a unique blend of <strong>structure and soul.</strong>
              </p>
              <p>
                With a <strong>Master's in Architecture and Engineering,</strong> multiple <strong>international art awards,</strong> and <strong>published works</strong> across Italy and Australia, her experience bridges logic and intuition, discipline and play.
              </p>
            </div>
          </div>

          {/* Testimonials Horizontal Scrolling Carousel */}
          <div className="relative mb-8 md:mb-12 w-full overflow-hidden px-2 sm:px-4 md:px-0" style={{ paddingTop: '30px', paddingBottom: '30px' }}>
            <div className="overflow-x-hidden w-full" style={{ maxWidth: '100%' }}>
              <div className="flex gap-4 sm:gap-6 md:gap-8 animate-scroll" style={{
                animation: 'scroll 30s linear infinite',
                width: 'fit-content'
              }}>
              {/* Duplicate testimonials for seamless loop */}
              {[...testimonials, ...testimonials].map((testimonial, index) => (
                <div 
                  key={index}
                  className="flex-shrink-0 w-[280px] sm:w-[320px] md:w-[400px]"
                >
                  <div className="relative bg-white rounded-lg border border-gray-200 px-6 md:px-8 py-8 md:py-10 shadow-lg" style={{ overflow: 'visible' }}>
                    {/* Top Left Quote Mark - Upper Corner */}
                    <img 
                      src={quoteTopLeft} 
                      alt="opening quote" 
                      className="absolute pointer-events-none"
                      style={{ 
                        top: '-10px',
                        left: '-10px',
                        width: '35px',
                        height: 'auto',
                        zIndex: 1
                      }}
                    />
                    
                    {/* Bottom Right Quote Mark - Bottom Corner */}
                    <img 
                      src={quoteBottomRight} 
                      alt="closing quote" 
                      className="absolute pointer-events-none"
                      style={{ 
                        bottom: '-10px',
                        right: '-10px',
                        width: '35px',
                        height: 'auto',
                        zIndex: 1
                      }}
                    />
                    
                    {/* Testimonial Text */}
                    <div className="relative z-10 text-center" style={{ paddingTop: '20px', paddingBottom: '20px', paddingLeft: '20px', paddingRight: '20px' }}>
                      <p className="text-sm md:text-base mb-4 leading-relaxed" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                        <strong style={{ color: '#D24D68', fontWeight: 700 }}>
                          {testimonial.firstSentence}
                        </strong>
                        {' '}
                        <span style={{ color: '#333' }}>
                          {testimonial.text.replace(testimonial.firstSentence, '').trim()}
                        </span>
                      </p>
                      
                      {/* Author Attribution */}
                      <p className="text-xs md:text-sm text-gray-600" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                        {testimonial.author}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
              </div>
            </div>
          </div>
          
          {/* Add CSS animation */}
          <style>{`
            @keyframes scroll {
              0% {
                transform: translateX(0);
              }
              100% {
                transform: translateX(-50%);
              }
            }
          `}</style>

          {/* CTA Button */}
          <div className="text-center">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className="bg-[#D24D68] text-white px-6 sm:px-8 py-3 md:py-4 rounded-full hover:bg-[#a8324a] transition-colors text-sm md:text-base shadow-lg uppercase tracking-wide" 
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              Start Your Own Transformation
            </motion.button>
          </div>
        </div>
      </motion.div>

      {/* About Pamela Section */}
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="py-12 md:py-20 px-4 md:px-8 bg-cover bg-center bg-no-repeat" 
          style={{ backgroundImage: `url(${aboutPamelaBg})` }}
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
              <div className="relative rounded-2xl overflow-hidden">
                <img 
                  src={pamelaAboutImageNew} 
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
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl mb-6 md:mb-8 leading-tight" style={{ fontFamily: "'DM Serif Display', serif", color: '#D24D68' }}>
                <span className="italic block text-2xl sm:text-3xl md:text-4xl text-left">Some lives unfold in straight lines.</span>
                <span className="relative inline-block">
                  <img 
                    src={brushImage} 
                    alt="brushstroke" 
                    className="absolute left-0 h-auto"
                    style={{ 
                      top: '50%',
                      transform: 'translateY(-50%)',
                      width: '100%',
                      opacity: 0.5,
                      zIndex: 1
                    }}
                  />
                  <span className="relative" style={{ zIndex: 20 }}>Mine moved through structure</span>
                </span>
                {' '}before flowing into color.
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
                  className="bg-[#D24D68] text-white px-6 md:px-8 py-3 md:py-4 rounded-full hover:bg-[#a8324a] transition-all duration-300 text-sm md:text-base shadow-lg" 
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >
                  Trust the part of you that's curious. Let's explore.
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
            className="rounded-2xl px-6 md:px-10 py-8 md:py-12 max-w-5xl mx-auto"
            style={{ background: 'linear-gradient(to bottom, #F8D6DB, #FFFFFF)' }}
          >
            <h3 className="text-2xl sm:text-3xl md:text-4xl text-center mb-6 md:mb-8" style={{ fontFamily: "'Playfair Display', serif", color: '#D24D68' }}>
              <span className="italic font-black">Art became my sanctuary.</span>
            </h3>
            
            <div className="space-y-4 md:space-y-5 text-sm sm:text-base md:text-lg text-left mb-6 md:mb-8" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", color: '#D24D68' }}>
              <p className="leading-relaxed">
                Then it became my method. Today, it's how I help others transform.
              </p>
              <p className="leading-relaxed">
                My childhood experiences with art became a refuge. I created Art Bubbles not just as a space to paint, but as a space to remember. Who you are. What you love. And what becomes possible when creativity leads.
              </p>
              <p className="leading-relaxed">
                Later I chose to honor that inner knowing and reshape my career around it.
              </p>
            </div>

            <p className="text-center text-base sm:text-lg md:text-xl font-bold" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", color: '#D24D68' }}>
              Now I hold space for others to return to themselves. To feel seen. To feel heard.<br />
              To feel uplifted through creativity.
            </p>
          </motion.div>
        </div>
      </motion.div>

    {/* Values Section */}
    <motion.div 
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6 }}
      className="pt-96 md:pt-[500px] pb-0 bg-contain bg-top bg-no-repeat relative overflow-visible"
      style={{ backgroundImage: `url(${pinkBg})`, backgroundSize: 'contain', backgroundPosition: 'center top' }}
    >
      {/* Icy blur overlay */}
      <div className="absolute inset-0 bg-white/20 backdrop-blur-[2px]"></div>
      
      <div className="max-w-6xl mx-auto relative z-10 pb-0 px-6 md:px-8" style={{ marginTop: '-160px' }}>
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
            className="bg-[#D24D68] hover:bg-[#a8324a] text-white px-8 py-4 rounded-full transition-colors text-base md:text-lg" 
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
Feel seen. Begin with paint, not pressure.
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