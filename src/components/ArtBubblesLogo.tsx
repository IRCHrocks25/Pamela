import logoImage from 'figma:asset/8d9189f09df0a97dfaf25063107615c8207fe425.png';

export function ArtBubblesLogo() {
  return (
    <div className="flex items-center">
      <img 
        src={logoImage} 
        alt="Art Bubbles Logo" 
        className="h-12 sm:h-14 md:h-16 w-auto object-contain"
      />
    </div>
  );
}
