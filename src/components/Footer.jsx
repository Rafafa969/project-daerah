const Footer = () => {
  return (
    <footer className="bg-gray-900 bg-opacity-95 backdrop-blur-md text-white py-12 mt-16 border-t border-gray-800">
      <div className="container mx-auto text-center px-6">
        <div className="text-6xl mb-6 animate-pulse">🌟</div>
        <p className="text-xl mb-4 font-semibold">&copy; 2026 Daerah Indonesia. Dibuat dengan ❤️ untuk Indonesia.</p>
        <p className="text-sm text-gray-400 mb-6">Data wilayah Indonesia dari emsifa.github.io/api-wilayah-indonesia (via proxy)</p>
        <div className="flex justify-center space-x-8 mb-8">
          <a href="#" className="text-gray-400 hover:text-blue-400 transition-all duration-300 font-medium hover:underline decoration-2 underline-offset-4">
            📘 Facebook
          </a>
          <a href="#" className="text-gray-400 hover:text-sky-400 transition-all duration-300 font-medium hover:underline decoration-2 underline-offset-4">
            🐦 Twitter
          </a>
          <a href="#" className="text-gray-400 hover:text-pink-400 transition-all duration-300 font-medium hover:underline decoration-2 underline-offset-4">
            📷 Instagram
          </a>
          <a href="#" className="text-gray-400 hover:text-green-400 transition-all duration-300 font-medium hover:underline decoration-2 underline-offset-4">
            💼 LinkedIn
          </a>
        </div>
        <div className="text-sm text-gray-500 border-t border-gray-800 pt-8">
          <p>✨ Platform ini dibangun untuk memudahkan akses informasi wilayah Indonesia bagi semua orang ✨</p>
          <p className="mt-2 text-xs">Dipersembahkan untuk kemajuan digital Indonesia</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;