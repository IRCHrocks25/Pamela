import footerLogo from 'figma:asset/8d9189f09df0a97dfaf25063107615c8207fe425.png';
import socialIcons from 'figma:asset/9688bebab846e5d88a3861c1977a64d5add24d04.png';

export default function Footer() {
  return (
    <footer className="relative bg-white py-8">
      {/* Contact and Social Icons Bar */}
      <div className="container mx-auto px-16 md:px-24 lg:px-40 pb-4 md:pb-6 mb-6 md:mb-10 border-b border-[#83242F]">
        <div className="flex flex-col md:flex-row justify-between items-center gap-3 md:gap-4">
          <div className="text-center md:text-left">
            <span style={{ fontFamily: 'Plus Jakarta Sans' }} className="text-[#83242F] text-base md:text-lg">
              <span style={{ fontWeight: 'bold' }}>Contact:</span> <a href="mailto:info@artbubbles.com.au" className="text-black hover:underline" style={{ fontWeight: 'bold' }}>info@artbubbles.com.au</a>
            </span>
          </div>
          <div className="flex items-center">
            <img 
              src={socialIcons} 
              alt="Social Media Icons" 
              className="h-5 md:h-6 w-auto"
            />
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="container mx-auto px-12 md:px-20 lg:px-32 mb-6 md:mb-10">
        <div className="flex flex-col lg:flex-row justify-between gap-8 md:gap-12 lg:gap-16">
          {/* Logo and Tagline */}
          <div className="lg:w-1/4 text-center">
            <img 
              src={footerLogo} 
              alt="Art Bubbles Logo" 
              className="h-16 md:h-20 lg:h-24 w-auto mb-2 md:mb-3 mx-auto"
            />
            <p style={{ fontFamily: 'Work Sans', fontWeight: 'bold' }} className="text-black text-lg md:text-xl">
              Create. Connect. Transform.
            </p>
          </div>

          {/* Links Grid */}
          <div className="lg:w-3/4 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 text-center">
            {/* Quick Links - Column 1 */}
            <div>
              <h3 style={{ fontFamily: 'Plus Jakarta Sans' }} className="text-[#83242F] mb-3 md:mb-4 text-base md:text-lg">
                Quick Links
              </h3>
              <ul className="space-y-1.5 md:space-y-2">
                <li>
                  <a href="#" style={{ fontFamily: 'Work Sans' }} className="text-black hover:underline text-sm md:text-base">
                    Home
                  </a>
                </li>
                <li>
                  <a href="#" style={{ fontFamily: 'Work Sans' }} className="text-black hover:underline text-sm md:text-base">
                    About
                  </a>
                </li>
                <li>
                  <a href="#" style={{ fontFamily: 'Work Sans' }} className="text-black hover:underline text-sm md:text-base">
                    Services
                  </a>
                </li>
              </ul>
            </div>

            {/* Quick Links - Column 2 */}
            <div>
              <h3 style={{ fontFamily: 'Plus Jakarta Sans' }} className="text-[#83242F] mb-3 md:mb-4 opacity-0 text-base md:text-lg">
                Links
              </h3>
              <ul className="space-y-1.5 md:space-y-2">
                <li>
                  <a href="#" style={{ fontFamily: 'Work Sans' }} className="text-black hover:underline text-sm md:text-base">
                    Testimonials
                  </a>
                </li>
                <li>
                  <a href="#" style={{ fontFamily: 'Work Sans' }} className="text-black hover:underline text-sm md:text-base">
                    Free Guide
                  </a>
                </li>
                <li>
                  <a href="#" style={{ fontFamily: 'Work Sans' }} className="text-black hover:underline text-sm md:text-base">
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            {/* Policy */}
            <div>
              <h3 style={{ fontFamily: 'Plus Jakarta Sans' }} className="text-[#83242F] mb-3 md:mb-4 text-base md:text-lg">
                Policy
              </h3>
              <ul className="space-y-1.5 md:space-y-2">
                <li>
                  <a href="#" style={{ fontFamily: 'Work Sans' }} className="text-black hover:underline text-sm md:text-base">
                    Terms & Condition
                  </a>
                </li>
                <li>
                  <a href="#" style={{ fontFamily: 'Work Sans' }} className="text-black hover:underline text-sm md:text-base">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="#" style={{ fontFamily: 'Work Sans' }} className="text-black hover:underline text-sm md:text-base">
                    Legal Terms
                  </a>
                </li>
              </ul>
            </div>

            {/* Location */}
            <div>
              <h3 style={{ fontFamily: 'Plus Jakarta Sans' }} className="text-[#83242F] mb-3 md:mb-4 text-base md:text-lg">
                Location
              </h3>
              <div style={{ fontFamily: 'Work Sans' }} className="text-black text-sm md:text-base space-y-1.5 md:space-y-2">
                <p>123 Lorem Ipsum<br />Dolor Sit Amet, ABC</p>
                <p>456 Lorem Ipsum<br />Dolor Sit Amet, ABC</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="container mx-auto px-12 md:px-20 lg:px-32 border-t border-[#83242F] pt-4 md:pt-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-3 md:gap-4">
          <div className="flex items-center gap-2 flex-wrap justify-center md:justify-start text-sm md:text-base">
            <span style={{ fontFamily: 'Plus Jakarta Sans' }} className="text-[#83242F]">
              <span style={{ fontWeight: 'bold' }}>© 2025</span> <span style={{ fontFamily: 'Plus Jakarta Sans', fontWeight: 'bold' }}>Pamela Lodigiani</span>. All rights reserved
            </span>
            <span className="text-[#83242F] hidden md:inline">·</span>
            <a href="#" style={{ fontFamily: 'Plus Jakarta Sans' }} className="text-[#83242F] hover:underline">
              Terms
            </a>
            <span className="text-[#83242F] hidden md:inline">·</span>
            <a href="#" style={{ fontFamily: 'Plus Jakarta Sans' }} className="text-[#83242F] hover:underline">
              Privacy
            </a>
          </div>
          <div style={{ fontFamily: 'Plus Jakarta Sans' }} className="text-[#83242F] text-sm md:text-base text-center md:text-right">
            <span style={{ color: '#000000' }}>Developed by</span> <span style={{ fontFamily: 'Plus Jakarta Sans', fontWeight: 'bold' }}>KATALYST BRAND MANAGEMENT</span> <span style={{ color: '#83242F', fontWeight: 'bold' }}>- 2025</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
