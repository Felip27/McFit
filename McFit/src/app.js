import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';

const FitShopFunes = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentVideo, setCurrentVideo] = useState('');

  const videos = {
    proteinas: 'https://www.youtube.com/embed/IODxDxX7oi4',
    preentrenamiento: 'https://www.youtube.com/embed/vfUm2pJJ5pM',
    quemadores: 'https://www.youtube.com/embed/eOSeVYUGEEI',
    aminoacidos: 'https://www.youtube.com/embed/SbVNXm3ap_g'
  };

  const openVideo = (type) => {
    setCurrentVideo(videos[type]);
    setIsModalOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setCurrentVideo('');
    document.body.style.overflow = 'auto';
  };

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') closeModal();
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, []);

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 z-[-2] bg-gradient-to-br from-pink-600 via-purple-600 via-blue-500 to-green-400 animate-gradient bg-[length:400%_400%]" />
      <div className="fixed inset-0 z-[-1] bg-black/75" />

      {/* Header */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-black/50 px-6 py-5 flex justify-between items-center animate-slideDown">
        <div className="text-2xl font-bold bg-gradient-to-r from-pink-600 to-green-400 bg-clip-text text-transparent">
          FITSHOP FUNES
        </div>
        <nav>
          <ul className="flex gap-8">
            <li><a href="#inicio" className="hover:text-green-400 transition-all duration-300 relative group">
              Inicio
              <span className="absolute bottom-[-5px] left-0 w-0 h-[2px] bg-green-400 group-hover:w-full transition-all duration-300" />
            </a></li>
            <li><a href="#productos" className="hover:text-green-400 transition-all duration-300 relative group">
              Productos
              <span className="absolute bottom-[-5px] left-0 w-0 h-[2px] bg-green-400 group-hover:w-full transition-all duration-300" />
            </a></li>
            <li><a href="#beneficios" className="hover:text-green-400 transition-all duration-300 relative group">
              Beneficios
              <span className="absolute bottom-[-5px] left-0 w-0 h-[2px] bg-green-400 group-hover:w-full transition-all duration-300" />
            </a></li>
            <li><a href="https://wa.me/5493834762054" className="hover:text-green-400 transition-all duration-300 relative group">
              Tienda
              <span className="absolute bottom-[-5px] left-0 w-0 h-[2px] bg-green-400 group-hover:w-full transition-all duration-300" />
            </a></li>
          </ul>
        </nav>
      </header>

      {/* Hero Section */}
      <section id="inicio" className="min-h-[90vh] flex items-center justify-center text-center px-6 py-10">
        <div className="animate-fadeIn">
          <h1 className="text-7xl font-bold mb-5 bg-gradient-to-r from-white via-green-400 to-pink-600 bg-clip-text text-transparent animate-floating">
            FITSHOP FUNES
          </h1>
          <p className="text-2xl text-gray-300 mb-10">
            Tu tienda de confianza para suplementos deportivos de calidad
          </p>
          <a 
            href="https://wa.me/5493834762054" 
            className="inline-block px-12 py-5 bg-gradient-to-r from-pink-600 to-purple-600 rounded-full text-lg font-bold shadow-[0_10px_30px_rgba(255,0,110,0.4)] hover:shadow-[0_15px_40px_rgba(255,0,110,0.6)] hover:scale-105 hover:-translate-y-1 transition-all duration-400 relative overflow-hidden group"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-500" />
            Contactar por WhatsApp
          </a>
        </div>
      </section>

      {/* Products Section */}
      <section id="productos" className="py-24 px-6 bg-black/60">
        <h2 className="text-5xl font-bold text-center mb-16 bg-gradient-to-r from-pink-600 to-green-400 bg-clip-text text-transparent">
          Nuestros Productos
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 max-w-7xl mx-auto">
          {[
            { icon: '💪', title: 'Proteínas', text: 'Proteínas de suero de alta calidad para aumentar tu masa muscular y acelerar tu recuperación después del entrenamiento.', type: 'proteinas' },
            { icon: '⚡', title: 'Pre-Entrenos', text: 'Aumenta tu energía, concentración y rendimiento con nuestros pre-entrenos formulados con los mejores ingredientes.', type: 'preentrenamiento' },
            { icon: '🔥', title: 'Quemadores', text: 'Acelera tu metabolismo y alcanza tus objetivos de pérdida de peso con nuestros quemadores de grasa efectivos.', type: 'quemadores' },
            { icon: '🥤', title: 'Aminoácidos', text: 'Recuperación muscular y resistencia mejorada con nuestros BCAA\'s y aminoácidos esenciales de máxima pureza.', type: 'aminoacidos' }
          ].map((product, idx) => (
            <div 
              key={idx}
              className="bg-white/5 backdrop-blur-md rounded-3xl p-8 border border-white/10 hover:border-purple-600 hover:-translate-y-3 hover:shadow-[0_20px_50px_rgba(131,56,236,0.4)] transition-all duration-400 animate-fadeInUp"
              style={{ animationDelay: `${idx * 0.1}s` }}
            >
              <span 
                className="text-6xl block mb-5 cursor-pointer hover:scale-110 transition-transform duration-300"
                onClick={() => openVideo(product.type)}
              >
                {product.icon}
              </span>
              <h3 className="text-3xl font-bold mb-4 text-green-400">{product.title}</h3>
              <p className="text-gray-400 leading-relaxed mb-5">{product.text}</p>
              <a 
                href={`https://wa.me/5493834762054?text=Hola! Me interesan ${product.title.toLowerCase()}`}
                className="text-pink-600 font-bold hover:text-green-400 transition-colors duration-300"
              >
                Consultar →
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section id="beneficios" className="py-24 px-6 text-center">
        <h2 className="text-5xl font-bold mb-16 bg-gradient-to-r from-pink-600 to-green-400 bg-clip-text text-transparent">
          ¿Por qué elegirnos?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {[
            { icon: '✓', title: 'Calidad Garantizada', text: 'Productos originales de las mejores marcas' },
            { icon: '🚚', title: 'Envío Rápido', text: 'Entrega en tiempo récord a todo el país' },
            { icon: '💳', title: 'Pagos Seguros', text: 'Múltiples opciones de pago seguras' },
            { icon: '👥', title: 'Asesoramiento', text: 'Atención personalizada y profesional' }
          ].map((feature, idx) => (
            <div 
              key={idx}
              className="p-10 bg-white/3 backdrop-blur-md rounded-2xl border border-white/5 hover:bg-white/8 hover:scale-105 transition-all duration-300"
            >
              <div className="text-5xl mb-5">{feature.icon}</div>
              <h4 className="text-2xl font-bold mb-3 text-green-400">{feature.title}</h4>
              <p className="text-gray-400">{feature.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black/80 py-16 px-6 text-center">
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-center gap-8 mb-8">
            {['📱', '💬', '📞'].map((emoji, idx) => (
              <a 
                key={idx}
                href="https://wa.me/5493834762054" 
                className="text-4xl hover:text-green-400 hover:scale-125 transition-all duration-300"
              >
                {emoji}
              </a>
            ))}
          </div>
          <h3 className="text-3xl font-bold mb-5">FITSHOP FUNES</h3>
          <p className="text-gray-400 mb-8">Tu aliado en el camino al fitness</p>
          <a 
            href="https://wa.me/5493834762054?text=Hola! Quiero más información sobre los productos"
            className="inline-block px-12 py-5 bg-gradient-to-r from-pink-600 to-purple-600 rounded-full text-lg font-bold shadow-[0_10px_30px_rgba(255,0,110,0.4)] hover:shadow-[0_15px_40px_rgba(255,0,110,0.6)] hover:scale-105 hover:-translate-y-1 transition-all duration-400"
          >
            Contactar por WhatsApp
          </a>
          <div className="mt-8 pt-8 border-t border-white/10">
            <p className="text-gray-500">© 2025 FitShop Funes. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>

      {/* Video Modal */}
      {isModalOpen && (
        <div 
          className="fixed inset-0 z-[2000] bg-black/90 flex items-center justify-center animate-fadeIn"
          onClick={closeModal}
        >
          <div 
            className="relative w-[90%] max-w-4xl bg-white/5 backdrop-blur-md rounded-3xl p-5 animate-slideUp"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={closeModal}
              className="absolute -top-4 -right-4 w-10 h-10 bg-pink-600 rounded-full flex items-center justify-center hover:bg-green-400 hover:rotate-90 transition-all duration-300"
            >
              <X className="w-6 h-6" />
            </button>
            <iframe
              src={currentVideo}
              className="w-full h-[500px] md:h-[500px] rounded-2xl"
              allowFullScreen
            />
            </div>
        </div>
      )}

      <style jsx>{`
        @keyframes gradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .animate-gradient {
          animation: gradient 15s ease infinite;
        }
        @keyframes slideDown {
          from {
            transform: translateY(-100%);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }
        .animate-slideDown {
          animation: slideDown 0.8s ease;
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-fadeIn {
          animation: fadeIn 1s ease;
        }
        @keyframes floating {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }
        .animate-floating {
          animation: floating 3s ease-in-out infinite;
        }
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeInUp {
          animation: fadeInUp 0.6s ease forwards;
        }
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(50px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-slideUp {
          animation: slideUp 0.4s ease;
        }
      `}</style>
    </div>
  );
};

export default FitShopFunes;