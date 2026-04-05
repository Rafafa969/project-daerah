import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

const Kabupaten = () => {
  const { idProv } = useParams();
  const [kabupaten, setKabupaten] = useState([]);
  const [loading, setLoading] = useState(true);
  const [provinsiName, setProvinsiName] = useState('');
  const [error, setError] = useState(null);

  useEffect(() => {
    // Fetch provinces to get name
    fetch('https://alamat.thecloudalert.com/api/provinsi/get/')
      .then(response => {
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        return response.json();
      })
      .then(data => {
        const prov = data.result.find(p => p.id === idProv);
        if (prov) setProvinsiName(prov.text);
      })
      .catch(error => {
        console.error('Error fetching provinces:', error);
        setError('Gagal memuat nama provinsi');
      });

    // Fetch regencies
    fetch(`https://alamat.thecloudalert.com/api/kabkota/get/?d_provinsi_id=${idProv}`)
      .then(response => {
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        return response.json();
      })
      .then(data => {
        console.log('Kabupaten data:', data);
        setKabupaten(data.result);
        setLoading(false);
      })
      .catch(error => {
        console.error('Error fetching regencies:', error);
        setError('Gagal memuat data kabupaten. Silakan coba lagi nanti.');
        setLoading(false);
      });
  }, [idProv]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-slate-800 to-gray-900 flex items-center justify-center p-8">
        <div className="text-center bg-gray-800 bg-opacity-50 backdrop-blur-sm rounded-3xl p-12 shadow-2xl border border-gray-700">
          <div className="inline-block animate-spin rounded-full h-16 w-16 border-4 border-purple-500 border-t-transparent mb-6"></div>
          <p className="text-2xl text-white font-semibold">Memuat data kabupaten...</p>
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

  const kabupatenColors = [
    'from-emerald-400 to-green-500',
    'from-sky-400 to-blue-500',
    'from-rose-400 to-pink-500',
    'from-amber-400 to-orange-500',
    'from-violet-400 to-purple-500',
    'from-teal-400 to-cyan-500',
    'from-lime-400 to-green-500',
    'from-indigo-400 to-blue-500',
    'from-fuchsia-400 to-pink-500',
    'from-orange-400 to-red-500'
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-slate-800 to-gray-900 text-white p-8">
      <div className="max-w-7xl mx-auto">
        <nav className="mb-6 flex items-center space-x-2 text-gray-400">
          <Link to="/provinsi" className="hover:text-blue-400 transition-colors font-medium flex items-center">
            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Provinsi
          </Link>
          <span className="text-gray-600">/</span>
          <span className="text-white font-semibold">{provinsiName}</span>
        </nav>
        <h1 className="text-5xl font-bold mb-8 text-center bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
          Kabupaten di {provinsiName}
        </h1>
        <div className="text-center mb-8">
          <Link to="/provinsi" className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-gray-700 to-gray-800 text-white font-semibold rounded-xl hover:from-gray-600 hover:to-gray-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Kembali ke Provinsi
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {kabupaten.map((kab, index) => (
            <div key={kab.id} className={`bg-gradient-to-br ${kabupatenColors[index % kabupatenColors.length]} p-6 rounded-3xl shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:-translate-y-2 hover:scale-105 border-4 border-gray-700 relative overflow-hidden group`}>
              <div className="absolute inset-0 bg-black bg-opacity-20 group-hover:bg-opacity-10 transition-all duration-300"></div>
              <div className="relative z-10">
                <div className="text-4xl mb-4 text-white drop-shadow-lg">🏘️</div>
                <h2 className="text-xl font-bold text-white drop-shadow-lg leading-tight">{kab.text}</h2>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Kabupaten;