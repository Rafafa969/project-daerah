const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-slate-800 to-gray-900 text-white">
      <div className="px-6 py-16 max-w-7xl mx-auto">
        <div className="text-center max-w-4xl mx-auto">
          <div className="text-8xl mb-8 animate-pulse"></div>
          <h1 className="text-6xl font-bold mb-8 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            Daerah Indonesia
          </h1>
          <p className="text-xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed">
            Platform terpercaya untuk menjelajahi keberagaman wilayah Indonesia.
            Temukan informasi lengkap tentang 7 pulau utama, 34 provinsi dan ribuan kabupaten/kota
            di seluruh Nusantara dengan data terkini dan akurat.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <a href="/pulau" className="group relative inline-flex items-center px-8 py-4 bg-gradient-to-r from-green-600 to-teal-600 text-white font-semibold rounded-xl hover:from-green-700 hover:to-teal-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105">
              <span className="mr-3"></span>
              <span>Jelajahi Pulau</span>
              <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-green-600 to-teal-600 opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
            </a>
            <a href="/provinsi" className="group relative inline-flex items-center px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105">
              <span className="mr-3"></span>
              <span>Jelajahi Provinsi</span>
              <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
            </a>
            <a href="/about" className="group relative inline-flex items-center px-8 py-4 bg-gray-700 text-gray-300 font-semibold rounded-xl hover:bg-gray-600 hover:text-white transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105">
              <span className="mr-3"></span>
              <span>Tentang Platform</span>
            </a>
          </div>
        </div>

        {/* Stats Section */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
          <div className="bg-gray-800 bg-opacity-50 backdrop-blur-sm rounded-2xl p-8 text-center border border-gray-700">
            <div className="text-4xl mb-4"></div>
            <div className="text-3xl font-bold text-green-400 mb-2">7</div>
            <div className="text-gray-400">Pulau Utama</div>
          </div>
          <div className="bg-gray-800 bg-opacity-50 backdrop-blur-sm rounded-2xl p-8 text-center border border-gray-700">
            <div className="text-4xl mb-4"></div>
            <div className="text-3xl font-bold text-blue-400 mb-2">34</div>
            <div className="text-gray-400">Provinsi</div>
          </div>
          <div className="bg-gray-800 bg-opacity-50 backdrop-blur-sm rounded-2xl p-8 text-center border border-gray-700">
            <div className="text-4xl mb-4"></div>
            <div className="text-3xl font-bold text-purple-400 mb-2">500+</div>
            <div className="text-gray-400">Kabupaten/Kota</div>
          </div>
          <div className="bg-gray-800 bg-opacity-50 backdrop-blur-sm rounded-2xl p-8 text-center border border-gray-700">
            <div className="text-4xl mb-4"></div>
            <div className="text-3xl font-bold text-orange-400 mb-2">100%</div>
            <div className="text-gray-400">Data Akurat</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;