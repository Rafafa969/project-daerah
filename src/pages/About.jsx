import { Link } from 'react-router-dom';

const About = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-slate-800 to-gray-900 text-white p-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="text-8xl mb-8 animate-pulse"></div>
          <h1 className="text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 mb-8">
            Tentang Platform
          </h1>
          <p className="text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
            Daerah Indonesia adalah platform digital terpercaya yang menyediakan informasi
            lengkap dan akurat tentang seluruh wilayah administratif Indonesia. Kami berkomitmen
            untuk memberikan pengalaman terbaik dalam menjelajahi keberagaman Nusantara.
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          <div className="bg-gradient-to-br from-blue-600 to-purple-600 p-8 rounded-3xl shadow-2xl text-white transform hover:scale-105 transition-all duration-300 border border-gray-700">
            <div className="text-6xl mb-6"></div>
            <h2 className="text-3xl font-bold mb-6">Data Terpercaya</h2>
            <p className="text-lg leading-relaxed">Informasi wilayah Indonesia yang komprehensif dari sumber resmi pemerintah, selalu diperbarui untuk memastikan akurasi data.</p>
          </div>
          <div className="bg-gradient-to-br from-green-600 to-teal-600 p-8 rounded-3xl shadow-2xl text-white transform hover:scale-105 transition-all duration-300 border border-gray-700">
            <div className="text-6xl mb-6"></div>
            <h2 className="text-3xl font-bold mb-6">Performa Tinggi</h2>
            <p className="text-lg leading-relaxed">Platform yang responsif dan cepat, dioptimalkan untuk memberikan pengalaman browsing yang mulus di semua perangkat.</p>
          </div>
          <div className="bg-gradient-to-br from-yellow-600 to-orange-600 p-8 rounded-3xl shadow-2xl text-white transform hover:scale-105 transition-all duration-300 border border-gray-700">
            <div className="text-6xl mb-6"></div>
            <h2 className="text-3xl font-bold mb-6">Pencarian Cerdas</h2>
            <p className="text-lg leading-relaxed">Fitur pencarian yang powerful memungkinkan Anda menemukan informasi wilayah dengan cepat dan mudah.</p>
          </div>
          <div className="bg-gradient-to-br from-pink-600 to-rose-600 p-8 rounded-3xl shadow-2xl text-white transform hover:scale-105 transition-all duration-300 border border-gray-700">
            <div className="text-6xl mb-6"></div>
            <h2 className="text-3xl font-bold mb-6">Desain Modern</h2>
            <p className="text-lg leading-relaxed">Interface yang elegan dan intuitif, dirancang untuk memberikan pengalaman pengguna yang menyenangkan dan profesional.</p>
          </div>
        </div>
        <div className="text-center mt-16">
          <div className="bg-gray-800 bg-opacity-50 backdrop-blur-sm p-8 rounded-3xl shadow-xl max-w-2xl mx-auto border border-gray-700">
            <h3 className="text-2xl font-bold text-white mb-4">Bergabunglah dengan Kami</h3>
            <p className="text-lg text-gray-300 mb-6">Jelajahi keindahan dan keragaman Indonesia melalui platform digital terpercaya kami.</p>
            <Link to="/provinsi" className="inline-flex items-center px-10 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold text-xl rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105">
              <span className="mr-3"></span>
              <span>Mulai Eksplorasi</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;