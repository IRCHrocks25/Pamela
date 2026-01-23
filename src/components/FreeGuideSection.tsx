import { Check } from 'lucide-react';
import bookImage from 'figma:asset/cae61b1a3411b150f3b4a5222117132e72a33cd5.png';
import freeGuideBg from '../assets/backround images/new bg3.png';

export default function FreeGuideSection() {
  return (
    <section 
      className="relative py-8 sm:py-12 md:py-20 lg:py-28 overflow-hidden w-full min-h-[500px] sm:min-h-[600px] md:min-h-[700px]" 
      style={{
        backgroundImage: `url(${freeGuideBg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        backgroundColor: '#FFE5EA' // Fallback pink background color
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12 relative z-10">
        <div className="grid lg:grid-cols-2 gap-6 sm:gap-8 md:gap-12 lg:gap-20 items-center">
          {/* Left Side - Tilted Book */}
          <div className="relative flex justify-center lg:justify-end order-2 lg:order-1">
            <div className="relative book-container-mobile lg:book-container-desktop">
              {/* Book shadow */}
              <div className="absolute -bottom-4 sm:-bottom-6 left-1/2 -translate-x-1/2 w-[85%] h-8 sm:h-12 bg-black/30 blur-2xl rounded-full" />
              
              {/* Book image */}
              <img 
                src={bookImage} 
                alt="5 Creative Ways to Reconnect With Your Inner Peace Guide"
                className="relative w-full max-w-[240px] sm:max-w-sm md:max-w-md lg:max-w-lg xl:max-w-xl h-auto book-image-mobile lg:book-image-desktop"
              />
            </div>
          </div>
          
          {/* Right Side - Content */}
          <div className="space-y-3 sm:space-y-4 md:space-y-6 lg:pr-8 order-1 lg:order-2">
            {/* Label */}
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FDF8F0]" />
              <span 
                className="uppercase tracking-widest text-[10px] sm:text-xs"
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 500,
                  letterSpacing: '0.15em',
                  color: '#FDF8F0'
                }}
              >
                FREE GUIDE DOWNLOAD
              </span>
            </div>
            
            {/* Headline */}
            <h2 
              className="italic heading-one-line"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontWeight: 600,
                fontSize: 'clamp(28px, 6vw, 56px)',
                lineHeight: '1.15',
                color: '#F6EAE2'
              }}
            >
              Start gently. Start with color.
            </h2>
            
            {/* Description */}
            <p 
              className="max-w-md text-sm sm:text-base"
              style={{
                fontFamily: "'Inter', sans-serif",
                lineHeight: '1.6',
                color: '#F5E8DD'
              }}
            >
              This beautifully designed digital guide includes five intuitive, 
              stress-free art activities designed to help you:
            </p>
            
            {/* Bullet List */}
            <ul className="space-y-2 sm:space-y-3 max-w-md">
              <li className="flex items-start gap-2 sm:gap-3">
                <div className="mt-0.5 flex-shrink-0 w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-white/20 flex items-center justify-center">
                  <Check className="w-2.5 h-2.5 sm:w-3 sm:h-3" style={{ color: '#FFFFFF', strokeWidth: 3 }} />
                </div>
                <span style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: 'clamp(14px, 3vw, 16px)',
                  lineHeight: '1.5',
                  color: '#F5E8DD'
                }}>
                  Release tension and clear mental fog
                </span>
              </li>
              <li className="flex items-start gap-2 sm:gap-3">
                <div className="mt-0.5 flex-shrink-0 w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-white/20 flex items-center justify-center">
                  <Check className="w-2.5 h-2.5 sm:w-3 sm:h-3" style={{ color: '#FFFFFF', strokeWidth: 3 }} />
                </div>
                <span style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: 'clamp(14px, 3vw, 16px)',
                  lineHeight: '1.5',
                  color: '#F5E8DD'
                }}>
                  Reconnect with your intuition and inner voice
                </span>
              </li>
              <li className="flex items-start gap-2 sm:gap-3">
                <div className="mt-0.5 flex-shrink-0 w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-white/20 flex items-center justify-center">
                  <Check className="w-2.5 h-2.5 sm:w-3 sm:h-3" style={{ color: '#FFFFFF', strokeWidth: 3 }} />
                </div>
                <span style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: 'clamp(14px, 3vw, 16px)',
                  lineHeight: '1.5',
                  color: '#F5E8DD'
                }}>
                  Rediscover joy and creativity. No pressure. No perfection.
                </span>
              </li>
            </ul>
            
            {/* Additional Text */}
            <p 
              className="max-w-md pt-1 sm:pt-2 text-sm sm:text-base"
              style={{
                fontFamily: "'Inter', sans-serif",
                lineHeight: '1.6',
                color: '#F5E8DD'
              }}
            >
              Whether you're overwhelmed, curious, or just feeling creatively 
              dry, these practices are your soft entry point back to yourself.
            </p>
            
            {/* CTA Button */}
            <div className="pt-2 sm:pt-3 md:pt-4">
              <button 
                className="group inline-flex items-center gap-2 sm:gap-3 px-4 sm:px-6 md:px-8 py-2.5 sm:py-3 md:py-4 rounded-full transition-all duration-300 hover:shadow-xl hover:scale-105 w-full sm:w-auto justify-center sm:justify-start"
                style={{
                  background: '#FFFFFF',
                  border: '1px solid #E8DFDA',
                  boxShadow: '0 4px 20px rgba(0, 0, 0, 0.15)'
                }}
              >
                <span 
                  className="text-xs sm:text-sm md:text-base text-center sm:text-left"
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontWeight: 500,
                    letterSpacing: '0.01em',
                    color: '#7A2E34'
                  }}
                >
                  Download Your Free Guide and begin your creative return
                </span>
                <svg 
                  width="14" 
                  height="14" 
                  className="sm:w-4 sm:h-4 transition-transform group-hover:translate-x-1 hidden sm:block"
                  viewBox="0 0 16 16" 
                  fill="none"
                >
                  <path 
                    d="M1 8H15M15 8L8 1M15 8L8 15" 
                    stroke="#7A2E34" 
                    strokeWidth="2" 
                    strokeLinecap="round" 
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>
            
            {/* Bottom Text */}
            <p 
              className="max-w-md pt-1 sm:pt-2 text-xs sm:text-sm"
              style={{
                fontFamily: "'Inter', sans-serif",
                lineHeight: '1.6',
                color: '#F5E8DD',
                opacity: 0.9
              }}
            >
              Come as you are. No tools, no experience required. Just your 
              presence and a willingness to explore.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
