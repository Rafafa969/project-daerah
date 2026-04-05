import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="bg-gray-900 bg-opacity-95 backdrop-blur-md text-white p-6 shadow-2xl border-b border-gray-800 w-full">
      <div className="px-6 max-w-7xl mx-auto flex justify-between items-center">
        <Link to="/" className="text-3xl font-bold hover:text-blue-400 transition-all duration-300 transform hover:scale-105 flex items-center space-x-2">
          <span className="text-4xl"></span>
          <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Daerah Indonesia</span>
        </Link>
        <div className="hidden md:flex space-x-8">
          <Link to="/" className="hover:text-blue-400 transition-all duration-300 font-medium text-lg hover:underline decoration-2 underline-offset-4">
            Beranda
          </Link>
          <Link to="/pulau" className="hover:text-green-400 transition-all duration-300 font-medium text-lg hover:underline decoration-2 underline-offset-4">
            Pulau
          </Link>
          <Link to="/provinsi" className="hover:text-purple-400 transition-all duration-300 font-medium text-lg hover:underline decoration-2 underline-offset-4">
            Provinsi
          </Link>
          <Link to="/about" className="hover:text-orange-400 transition-all duration-300 font-medium text-lg hover:underline decoration-2 underline-offset-4">
            Tentang
          </Link>
        </div>
        {/* Mobile menu button */}
        <div className="md:hidden">
          <button className="text-white hover:text-blue-400 transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;