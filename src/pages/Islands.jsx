import { useState } from 'react';
import { Link } from 'react-router-dom';
import { islands } from '../data/islands';

const Islands = () => {
  const [search, setSearch] = useState('');

  const filteredIslands = islands.filter(island =>
    island.name.toLowerCase().includes(search.toLowerCase()) ||
    island.description.toLowerCase().includes(search.toLowerCase())
  );

  const colors = [
    'from-blue-400 to-cyan-500',
    'from-green-400 to-emerald-500',
    'from-purple-400 to-pink-500',
    'from-orange-400 to-red-500',
    'from-teal-400 to-blue-500',
    'from-indigo-400 to-purple-500',
    'from-yellow-400 to-orange-500'
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-slate-800 to-gray-900 text-white p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-5xl font-bold mb-8 text-center bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
          Pulau-Pulau Indonesia
        </h1>
        <p className="text-xl text-gray-300 text-center mb-8 max-w-4xl mx-auto">
          Jelajahi keindahan dan keanekaragaman pulau-pulau di Indonesia, dari Sabang sampai Merauke.
          Setiap pulau memiliki cerita, budaya, dan pesona tersendiri.
        </p>

        <div className="mb-8 max-w-md mx-auto">
          <div className="relative">
            <input
              type="text"
              placeholder="Cari pulau..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full px-6 py-4 bg-gray-800 bg-opacity-50 backdrop-blur-sm border-2 border-gray-700 rounded-xl focus:outline-none focus:ring-4 focus:ring-blue-500 focus:border-blue-500 text-white placeholder-gray-400 text-lg shadow-lg"
            />
            <div className="absolute right-4 top-4 text-gray-400">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredIslands.map((island, index) => (
            <div key={island.id} className={`bg-gradient-to-br ${colors[index % colors.length]} p-8 rounded-3xl shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:-translate-y-2 hover:scale-105 border-4 border-gray-700 relative overflow-hidden group`}>
              <div className="absolute inset-0 bg-black bg-opacity-20 group-hover:bg-opacity-10 transition-all duration-300"></div>
              <div className="relative z-10">
                <div className="text-6xl mb-4 text-white drop-shadow-lg"></div>
                <h2 className="text-3xl font-bold mb-4 text-white drop-shadow-lg">{island.name}</h2>
                <p className="text-white text-opacity-90 mb-6 leading-relaxed line-clamp-3">
                  {island.description}
                </p>
                <div className="space-y-2 mb-6">
                  <div className="flex items-center text-white text-opacity-80">
                    <span className="mr-2"></span>
                    <span className="text-sm">{island.area}</span>
                  </div>
                  <div className="flex items-center text-white text-opacity-80">
                    <span className="mr-2"></span>
                    <span className="text-sm">{island.population}</span>
                  </div>
                  <div className="flex items-center text-white text-opacity-80">
                    <span className="mr-2"></span>
                    <span className="text-sm">{island.provinces.length} Provinsi</span>
                  </div>
                </div>
                <Link to={`/pulau/${island.id}`} className="inline-flex items-center px-6 py-3 bg-white bg-opacity-20 backdrop-blur-sm text-white font-semibold rounded-xl hover:bg-opacity-30 transition-all duration-300 shadow-lg hover:shadow-xl">
                  <span className="mr-2"></span>
                  <span>Jelajahi {island.name}</span>
                </Link>
              </div>
            </div>
          ))}
        </div>

        {filteredIslands.length === 0 && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4"></div>
            <h3 className="text-2xl font-bold text-gray-400 mb-2">Tidak ditemukan</h3>
            <p className="text-gray-500">Coba kata kunci lain untuk mencari pulau</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Islands;