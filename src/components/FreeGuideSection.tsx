import { Check } from 'lucide-react';
import bookImage from 'figma:asset/cae61b1a3411b150f3b4a5222117132e72a33cd5.png';

export default function FreeGuideSection() {
  return (
    <section className="relative py-12 md:py-20 lg:py-28 overflow-hidden w-full" style={{
      backgroundColor: '#83242F'
    }}>
      {/* Subtle texture overlay */}
      <div className="absolute inset-0 opacity-5" style={{
        backgroundImage: 'url("data:image/svg+xml,%3Csvg width="100" height="100" xmlns="http://www.w3.org/2000/svg"%3E%3Cfilter id="noise"%3E%3CfeTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="4" /%3E%3C/filter%3E%3Crect width="100" height="100" filter="url(%23noise)" opacity="0.3"/%3E%3C/svg%3E")',
      }} />
      
      <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-8 md:gap-12 lg:gap-20 items-center">
          {/* Left Side - Tilted Book */}
          <div className="relative flex justify-center lg:justify-end">
            <div className="relative" style={{
              transform: 'perspective(1000px) rotateY(-12deg) rotateX(5deg)',
              transformStyle: 'preserve-3d'
            }}>
              {/* Book shadow */}
              <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-[85%] h-12 bg-black/30 blur-2xl rounded-full" />
              
              {/* Book image */}
              <img 
                src={bookImage} 
                alt="5 Creative Ways to Reconnect With Your Inner Peace Guide"
                className="relative w-full max-w-md md:max-w-lg lg:max-w-xl h-auto"
                style={{
                  transform: 'perspective(1200px) rotateY(-15deg) rotateX(5deg)',
                  filter: 'drop-shadow(30px 40px 60px rgba(0, 0, 0, 0.5))'
                }}
              />
            </div>
          </div>
          
          {/* Right Side - Content */}
          <div className="space-y-4 md:space-y-6 lg:pr-8">
            {/* Label */}
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FDF8F0]" />
              <span 
                className="uppercase tracking-widest"
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 500,
                  fontSize: '12px',
                  letterSpacing: '0.15em',
                  color: '#FDF8F0'
                }}
              >
                FREE GUIDE DOWNLOAD
              </span>
            </div>
            
            {/* Headline */}
            <h2 className="space-y-1">
              <span 
                className="block"
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontWeight: 600,
                  fontSize: 'clamp(40px, 5vw, 56px)',
                  lineHeight: '1.15',
                  color: '#FFFFFF'
                }}
              >
                Start gently.
              </span>
              <span 
                className="block italic"
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontWeight: 600,
                  fontSize: 'clamp(40px, 5vw, 56px)',
                  lineHeight: '1.15',
                  color: '#F6EAE2'
                }}
              >
                Start with color.
              </span>
            </h2>
            
            {/* Description */}
            <p 
              className="max-w-md"
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '17px',
                lineHeight: '1.6',
                color: '#F5E8DD'
              }}
            >
              This beautifully designed digital guide includes five intuitive, 
              stress-free art activities designed to help you:
            </p>
            
            {/* Bullet List */}
            <ul className="space-y-3 max-w-md">
              <li className="flex items-start gap-3">
                <div className="mt-0.5 flex-shrink-0 w-5 h-5 rounded-full bg-white/20 flex items-center justify-center">
                  <Check className="w-3 h-3" style={{ color: '#FFFFFF', strokeWidth: 3 }} />
                </div>
                <span style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '16px',
                  lineHeight: '1.5',
                  color: '#F5E8DD'
                }}>
                  Release tension and clear mental fog
                </span>
              </li>
              <li className="flex items-start gap-3">
                <div className="mt-0.5 flex-shrink-0 w-5 h-5 rounded-full bg-white/20 flex items-center justify-center">
                  <Check className="w-3 h-3" style={{ color: '#FFFFFF', strokeWidth: 3 }} />
                </div>
                <span style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '16px',
                  lineHeight: '1.5',
                  color: '#F5E8DD'
                }}>
                  Reconnect with your intuition and inner voice
                </span>
              </li>
              <li className="flex items-start gap-3">
                <div className="mt-0.5 flex-shrink-0 w-5 h-5 rounded-full bg-white/20 flex items-center justify-center">
                  <Check className="w-3 h-3" style={{ color: '#FFFFFF', strokeWidth: 3 }} />
                </div>
                <span style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '16px',
                  lineHeight: '1.5',
                  color: '#F5E8DD'
                }}>
                  Rediscover joy and creativity. No pressure. No perfection.
                </span>
              </li>
            </ul>
            
            {/* Additional Text */}
            <p 
              className="max-w-md pt-2"
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '16px',
                lineHeight: '1.6',
                color: '#F5E8DD'
              }}
            >
              Whether you're overwhelmed, curious, or just feeling creatively 
              dry, these practices are your soft entry point back to yourself.
            </p>
            
            {/* CTA Button */}
            <div className="pt-2 md:pt-4">
              <button 
                className="group inline-flex items-center gap-2 md:gap-3 px-4 md:px-8 py-3 md:py-4 rounded-full transition-all duration-300 hover:shadow-xl hover:scale-105 w-full md:w-auto justify-center md:justify-start"
                style={{
                  background: '#FFFFFF',
                  border: '1px solid #E8DFDA',
                  boxShadow: '0 4px 20px rgba(0, 0, 0, 0.15)'
                }}
              >
                <span className="text-base md:text-lg leading-none" style={{ color: '#7A2E34' }}>+</span>
                <span 
                  className="text-sm md:text-base"
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontWeight: 500,
                    letterSpacing: '0.01em',
                    color: '#7A2E34'
                  }}
                >
                  Download Your Free Guide
                </span>
                <svg 
                  width="16" 
                  height="16" 
                  viewBox="0 0 16 16" 
                  fill="none"
                  className="transition-transform group-hover:translate-x-1 hidden md:block"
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
              className="max-w-md pt-2"
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '15px',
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
