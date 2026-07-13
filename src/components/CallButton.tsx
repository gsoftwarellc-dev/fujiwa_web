export default function CallButton() {
  return (
    <a
      href="tel:7147386011"
      aria-label="Call Fujiwa Tiles now"
      className="fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-fujiwa-red text-white shadow-lg shadow-fujiwa-red/40 transition-all duration-300 hover:scale-110 hover:shadow-xl hover:shadow-fujiwa-red/50 sm:bottom-8 sm:right-8"
    >
      <span className="absolute inset-0 animate-ping rounded-full bg-fujiwa-red/60" />
      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" className="relative">
        <path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.02-.24 11.36 11.36 0 003.56.57 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1 11.36 11.36 0 00.57 3.56 1 1 0 01-.25 1.02l-2.2 2.21z" />
      </svg>
    </a>
  );
}
