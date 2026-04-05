import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Provinsi = () => {
  const [provinsi, setProvinsi] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');

  const colors = [
    'from-red-400 to-pink-500',
    'from-blue-400 to-indigo-500',
    'from-green-400 to-teal-500',
    'from-yellow-400 to-orange-500',
    'from-purple-400 to-violet-500',
    'from-cyan-400 to-blue-500',
    'from-pink-400 to-rose-500',
    'from-indigo-400 to-purple-500',
    'from-teal-400 to-green-500',
    'from-orange-400 to-red-500',
    'from-violet-400 to-purple-500',
    'from-blue-400 to-cyan-500',
    'from-green-400 to-lime-500',
    'from-yellow-400 to-amber-500',
    'from-purple-400 to-pink-500',
    'from-red-400 to-orange-500',
    'from-blue-400 to-teal-500',
    'from-green-400 to-emerald-500',
    'from-yellow-400 to-yellow-600',
    'from-purple-400 to-indigo-500',
    'from-cyan-400 to-teal-500',
    'from-pink-400 to-purple-500',
    'from-indigo-400 to-blue-500',
    'from-teal-400 to-cyan-500',
    'from-orange-400 to-yellow-500',
    'from-violet-400 to-pink-500',
    'from-red-400 to-rose-500',
    'from-blue-400 to-sky-500',
    'from-green-400 to-green-600',
    'from-yellow-400 to-orange-600',
    'from-purple-400 to-violet-600',
    'from-cyan-400 to-blue-600',
    'from-pink-400 to-rose-600',
    'from-indigo-400 to-purple-600',
    'from-teal-400 to-green-600',
    'from-orange-400 to-red-600',
    'from-violet-400 to-purple-600',
    'from-blue-400 to-cyan-600',
    'from-green-400 to-lime-600',
    'from-yellow-400 to-amber-600'
  ];

  useEffect(() => {
    fetch('https://alamat.thecloudalert.com/api/provinsi/get/')
      .then(response => {
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        return response.json();
      })
      .then(data => {
        console.log('Provinsi data:', data);
        setProvinsi(data.result);
        setLoading(false);
      })
      .catch(error => {
        console.error('Error fetching provinces:', error);
        setError('Gagal memuat data provinsi. Silakan coba lagi nanti.');
        setLoading(false);
      });
  }, []);

  const filteredProvinsi = provinsi.filter(prov =>
    prov.text.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-slate-800 to-gray-900 flex items-center justify-center p-8">
        <div className="text-center bg-gray-800 bg-opacity-50 backdrop-blur-sm rounded-3xl p-12 shadow-2xl border border-gray-700">
          <div className="inline-block animate-spin rounded-full h-16 w-16 border-4 border-blue-500 border-t-transparent mb-6"></div>
          <p className="text-2xl text-white font-semibold">Memuat data provinsi...</p>
          <p className="text-gray-400 mt-2">Mohon tunggu sebentar</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-slate-800 to-gray-900 flex items-center justify-center p-8">
        <div className="text-center bg-gray-800 bg-opacity-50 backdrop-blur-sm rounded-3xl p-12 shadow-2xl border border-gray-700 max-w-md">
          <div className="text-6xl mb-6">⚠️</div>
          <h2 className="text-2xl font-bold text-red-400 mb-4">Terjadi Kesalahan</h2>
          <p className="text-gray-300 mb-6">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition-colors duration-300"
          >
            Coba Lagi
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-slate-800 to-gray-900 text-white p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-5xl font-bold mb-8 text-center bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
          Provinsi Indonesia
        </h1>
        <div className="mb-8 max-w-md mx-auto">
          <div className="relative">
            <input
              type="text"
              placeholder="🔍 Cari provinsi..."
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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredProvinsi.map((prov, index) => (
            <div key={prov.id} className={`bg-gradient-to-br ${colors[index % colors.length]} p-8 rounded-3xl shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:-translate-y-2 hover:scale-105 border-4 border-gray-700 relative overflow-hidden group`}>
              <div className="absolute inset-0 bg-black bg-opacity-20 group-hover:bg-opacity-10 transition-all duration-300"></div>
              <div className="relative z-10">
                <div className="text-5xl mb-4 text-white drop-shadow-lg">🏛️</div>
                <h2 className="text-2xl font-bold mb-6 text-white drop-shadow-lg leading-tight">{prov.text}</h2>
                <Link to={`/provinsi/${prov.id}/kabupaten`} className="inline-flex items-center px-6 py-3 bg-white bg-opacity-20 backdrop-blur-sm text-white font-semibold rounded-xl hover:bg-opacity-30 transition-all duration-300 shadow-lg hover:shadow-xl">
                  <span className="mr-2">🌟</span>
                  <span>Lihat Kabupaten</span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Provinsi;