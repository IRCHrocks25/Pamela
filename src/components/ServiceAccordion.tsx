import { useState } from 'react';
import { Plus } from 'lucide-react';

interface ServiceAccordionProps {
  title: string;
  subtitle?: string;
  children?: React.ReactNode;
}

export function ServiceAccordion({ title, subtitle, children }: ServiceAccordionProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-gray-200 py-4">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between text-left hover:opacity-70 transition-opacity"
      >
        <div>
          <h3 className="text-lg">{title}</h3>
          {subtitle && <p className="text-sm text-gray-600 mt-1">{subtitle}</p>}
        </div>
        <div className={`transition-transform duration-300 ${isOpen ? 'rotate-45' : ''}`}>
          <Plus className="w-6 h-6 text-gray-400" />
        </div>
      </button>
      
      {isOpen && children && (
        <div className="mt-4 space-y-3 text-gray-700">
          {children}
        </div>
      )}
    </div>
  );
}
