interface TestimonialCardProps {
  text: string;
  highlight: string;
  author: string;
}

export function TestimonialCard({ text, highlight, author }: TestimonialCardProps) {
  return (
    <div className="flex-shrink-0 w-[320px] md:w-[400px]">
      <div className="relative">
        {/* Top Left Quote */}
        <div className="absolute -top-6 -left-3 text-[#E08B9A] opacity-40">
          <svg width="40" height="32" viewBox="0 0 60 48" fill="currentColor">
            <path d="M0 28.8V0h14.4v16.8c0 7.68-2.88 13.44-8.64 17.28L0 28.8zm21.6 0V0H36v16.8c0 7.68-2.88 13.44-8.64 17.28L21.6 28.8z"/>
          </svg>
        </div>

        {/* Bottom Right Quote */}
        <div className="absolute -bottom-6 -right-3 text-[#E08B9A] opacity-40 rotate-180">
          <svg width="40" height="32" viewBox="0 0 60 48" fill="currentColor">
            <path d="M0 28.8V0h14.4v16.8c0 7.68-2.88 13.44-8.64 17.28L0 28.8zm21.6 0V0H36v16.8c0 7.68-2.88 13.44-8.64 17.28L21.6 28.8z"/>
          </svg>
        </div>

        {/* Card */}
        <div className="bg-white rounded-2xl px-6 py-8 shadow-lg relative z-10 h-full">
          <p className="text-sm md:text-base mb-4 leading-relaxed" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            {text.split(highlight).map((part, index, array) => (
              <span key={index}>
                {part}
                {index < array.length - 1 && (
                  <span className="text-[#D24D68]">
                    <strong>{highlight}</strong>
                  </span>
                )}
              </span>
            ))}
          </p>
          <p className="text-xs md:text-sm text-gray-600" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            {author}
          </p>
        </div>
      </div>
    </div>
  );
}
