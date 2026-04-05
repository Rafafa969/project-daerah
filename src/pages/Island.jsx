import { useParams, Link } from 'react-router-dom';
import { islands } from '../data/islands';

const Island = () => {
  const { id } = useParams();
  const island = islands.find(island => island.id === id);

  if (!island) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-slate-800 to-gray-900 flex items-center justify-center p-8">
        <div className="text-center bg-gray-800 bg-opacity-50 backdrop-blur-sm rounded-3xl p-12 shadow-2xl border border-gray-700 max-w-md">
          <div className="text-6xl mb-6">🏝️</div>
          <h2 className="text-2xl font-bold text-red-400 mb-4">Pulau Tidak Ditemukan</h2>
          <p className="text-gray-300 mb-6">Pulau yang Anda cari tidak tersedia.</p>
          <Link to="/pulau" className="inline-flex items-center px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition-colors duration-300">
            <span className="mr-2">🏠</span>
            <span>Kembali ke Pulau</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-slate-800 to-gray-900 text-white p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <nav className="flex items-center space-x-4 text-gray-300 mb-6">
            <Link to="/" className="hover:text-white transition-colors duration-200 flex items-center">
              <span className="mr-2"></span>
              <span>Beranda</span>
            </Link>
            <span className="text-gray-500">/</span>
            <Link to="/pulau" className="hover:text-white transition-colors duration-200 flex items-center">
              <span className="mr-2"></span>
              <span>Pulau</span>
            </Link>
            <span className="text-gray-500">/</span>
            <span className="text-white font-semibold flex items-center">
              <span className="mr-2"></span>
              <span>{island.name}</span>
            </span>
          </nav>
          <div className="text-center">
            <div className="text-8xl mb-6"></div>
            <h1 className="text-6xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-4">
              {island.name}
            </h1>
            <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
              {island.description}
            </p>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <div className="bg-gray-800 bg-opacity-50 backdrop-blur-sm rounded-2xl p-6 text-center border border-gray-700">
            <div className="text-3xl mb-2"></div>
            <div className="text-2xl font-bold text-blue-400">{island.area}</div>
            <div className="text-sm text-gray-400">Luas Wilayah</div>
          </div>
          <div className="bg-gray-800 bg-opacity-50 backdrop-blur-sm rounded-2xl p-6 text-center border border-gray-700">
            <div className="text-3xl mb-2"></div>
            <div className="text-2xl font-bold text-green-400">{island.population}</div>
            <div className="text-sm text-gray-400">Populasi</div>
          </div>
          <div className="bg-gray-800 bg-opacity-50 backdrop-blur-sm rounded-2xl p-6 text-center border border-gray-700">
            <div className="text-3xl mb-2"></div>
            <div className="text-2xl font-bold text-purple-400">{island.provinces.length}</div>
            <div className="text-sm text-gray-400">Provinsi</div>
          </div>
          <div className="bg-gray-800 bg-opacity-50 backdrop-blur-sm rounded-2xl p-6 text-center border border-gray-700">
            <div className="text-3xl mb-2"></div>
            <div className="text-2xl font-bold text-orange-400">{island.capital}</div>
            <div className="text-sm text-gray-400">Ibu Kota</div>
          </div>
        </div>

        {/* Tourist Attractions */}
        <div className="mb-12">
          <h2 className="text-4xl font-bold mb-8 text-center bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
            Tempat Wisata Unggulan
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {island.touristAttractions.map((attraction, index) => (
              <div key={index} className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-6 border border-gray-700 hover:border-gray-600 transition-all duration-300">
                <div className="text-4xl mb-4"></div>
                <h3 className="text-xl font-bold mb-2 text-white">{attraction.name}</h3>
                <p className="text-blue-400 text-sm mb-3">{attraction.location}</p>
                <p className="text-gray-300 text-sm leading-relaxed">{attraction.description}</p>
                <div className="mt-3">
                  <span className="inline-block bg-gray-700 text-gray-300 text-xs px-3 py-1 rounded-full">
                    {attraction.type}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Culture Section */}
        <div className="mb-12">
          <h2 className="text-4xl font-bold mb-8 text-center bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
            Budaya & Tradisi
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-gray-800 bg-opacity-50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
              <h3 className="text-2xl font-bold mb-4 text-pink-400">Tarian Tradisional</h3>
              <div className="space-y-2">
                {island.culture.traditionalDance.map((dance, index) => (
                  <div key={index} className="flex items-center text-gray-300">
                    <span className="w-2 h-2 bg-pink-400 rounded-full mr-3"></span>
                    {dance}
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-gray-800 bg-opacity-50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
              <h3 className="text-2xl font-bold mb-4 text-purple-400">Musik Tradisional</h3>
              <div className="space-y-2">
                {island.culture.traditionalMusic.map((music, index) => (
                  <div key={index} className="flex items-center text-gray-300">
                    <span className="w-2 h-2 bg-purple-400 rounded-full mr-3"></span>
                    {music}
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-gray-800 bg-opacity-50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
              <h3 className="text-2xl font-bold mb-4 text-yellow-400">Festival</h3>
              <div className="space-y-2">
                {island.culture.festivals.map((festival, index) => (
                  <div key={index} className="flex items-center text-gray-300">
                    <span className="w-2 h-2 bg-yellow-400 rounded-full mr-3"></span>
                    {festival}
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-gray-800 bg-opacity-50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
              <h3 className="text-2xl font-bold mb-4 text-green-400">Kuliner Khas</h3>
              <div className="space-y-2">
                {island.culture.cuisine.map((food, index) => (
                  <div key={index} className="flex items-center text-gray-300">
                    <span className="w-2 h-2 bg-green-400 rounded-full mr-3"></span>
                    {food}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Economy Section */}
        <div className="mb-12">
          <h2 className="text-4xl font-bold mb-8 text-center bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
            Ekonomi & Industri
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="bg-gray-800 bg-opacity-50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
              <h3 className="text-xl font-bold mb-4 text-blue-400">🏭 Industri Utama</h3>
              <div className="space-y-2">
                {island.economy.mainIndustries.map((industry, index) => (
                  <div key={index} className="flex items-center text-gray-300">
                    <span className="w-2 h-2 bg-blue-400 rounded-full mr-3"></span>
                    {industry}
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-gray-800 bg-opacity-50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
              <h3 className="text-xl font-bold mb-4 text-green-400">🌾 Pertanian</h3>
              <div className="space-y-2">
                {island.economy.agriculture.map((crop, index) => (
                  <div key={index} className="flex items-center text-gray-300">
                    <span className="w-2 h-2 bg-green-400 rounded-full mr-3"></span>
                    {crop}
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-gray-800 bg-opacity-50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
              <h3 className="text-xl font-bold mb-4 text-purple-400">🎨 Produk Terkenal</h3>
              <div className="space-y-2">
                {island.economy.famousProducts.map((product, index) => (
                  <div key={index} className="flex items-center text-gray-300">
                    <span className="w-2 h-2 bg-purple-400 rounded-full mr-3"></span>
                    {product}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Geography Section */}
        <div className="mb-12">
          <h2 className="text-4xl font-bold mb-8 text-center bg-gradient-to-r from-orange-400 to-red-400 bg-clip-text text-transparent">
            🗺️ Geografi & Iklim
          </h2>
          <div className="bg-gray-800 bg-opacity-50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-4xl mb-3">⛰️</div>
                <h4 className="text-lg font-bold text-orange-400 mb-2">Titik Tertinggi</h4>
                <p className="text-gray-300">{island.geography.highestPoint}</p>
              </div>
              <div className="text-center">
                <div className="text-4xl mb-3">🌡️</div>
                <h4 className="text-lg font-bold text-red-400 mb-2">Iklim</h4>
                <p className="text-gray-300">{island.geography.climate}</p>
              </div>
              <div className="text-center">
                <div className="text-4xl mb-3">🏞️</div>
                <h4 className="text-lg font-bold text-yellow-400 mb-2">Topografi</h4>
                <p className="text-gray-300">{island.geography.terrain}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Provinces */}
        <div className="mb-12">
          <h2 className="text-4xl font-bold mb-8 text-center bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
            Provinsi di {island.name}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {island.provinces.map((province, index) => (
              <div key={index} className="bg-gray-800 bg-opacity-50 backdrop-blur-sm rounded-xl p-4 border border-gray-700 text-center">
                <div className="text-2xl mb-2"></div>
                <span className="text-gray-300">{province}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Languages */}
        <div className="mb-12">
          <h2 className="text-4xl font-bold mb-8 text-center bg-gradient-to-r from-teal-400 to-blue-400 bg-clip-text text-transparent">
            Bahasa Daerah
          </h2>
          <div className="flex flex-wrap justify-center gap-3">
            {island.languages.map((language, index) => (
              <span key={index} className="bg-gray-800 bg-opacity-50 backdrop-blur-sm text-gray-300 px-4 py-2 rounded-full border border-gray-700">
                {language}
              </span>
            ))}
          </div>
        </div>

        {/* Navigation */}
        <div className="text-center">
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/pulau" className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-gray-700 to-gray-800 text-white font-semibold rounded-xl hover:from-gray-600 hover:to-gray-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105">
              <span className="mr-2"></span>
              <span>Kembali ke Pulau</span>
            </Link>
            <Link to="/provinsi" className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105">
              <span className="mr-2">🏛️</span>
              Jelajahi Provinsi
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Island;