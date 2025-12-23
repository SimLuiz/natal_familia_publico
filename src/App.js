import React, { useState, useEffect } from 'react';
import { Heart, Sparkles, Gift, TreePine, Star } from 'lucide-react';

export default function FamilyXmasPage() {
  const [currentTime, setCurrentTime] = useState(new Date());

  // As fotos da família estão na pasta public/fotos/
  const familyPhotos = [
    '/fotos/foto1.jpg',
    '/fotos/foto2.jpg',
    '/fotos/foto3.jpg',
    '/fotos/foto4.jpg',
    '/fotos/foto5.jpg',
    '/fotos/foto6.jpg',
    '/fotos/foto7.jpg',
  ];

  // Legendas para cada foto
  const photoCaptions = [
    'Momentos especiais',
    'Momentos especiais',
    'Juntos sempre',
    'Amor familiar',
    'Memórias inesquecíveis',
    'Nossa família',
    'Nossa família',
  ];

  // Mensagens especiais para cada membro da família
  const familyMessages = [
    { name: 'Diego', message: 'Obrigado por ser nosso herói e exemplo de força!' },
    { name: 'Glaucia', message: 'Seu amor e carinho tornam nossa casa um lar!' },
    { name: 'Irmãos', message: 'Melhor companheiros de todas as aventuras!' },
    // Adicione mais membros aqui conforme sua família
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Calcular dias até o Natal
  const getChristmasCountdown = () => {
    const now = new Date();
    const currentYear = now.getFullYear();
    let christmas = new Date(currentYear, 11, 25); // 25 de dezembro
    
    if (now > christmas) {
      christmas = new Date(currentYear + 1, 11, 25);
    }
    
    const diff = christmas - now;
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);
    
    return { days, hours, minutes, seconds };
  };

  const countdown = getChristmasCountdown();

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-900 via-red-900 to-green-800 relative overflow-hidden">
      {/* Decorações flutuantes */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={`snow-${i}`}
            className="absolute text-white opacity-60"
            style={{
              left: `${Math.random() * 100}%`,
              top: `-${Math.random() * 20}%`,
              animation: `fall ${5 + Math.random() * 10}s linear infinite`,
              animationDelay: `${Math.random() * 5}s`,
              fontSize: `${15 + Math.random() * 25}px`
            }}
          >
            ❄
          </div>
        ))}
        {[...Array(10)].map((_, i) => (
          <div
            key={`star-${i}`}
            className="absolute text-yellow-300 opacity-80"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `twinkle ${2 + Math.random() * 3}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 2}s`,
              fontSize: `${10 + Math.random() * 15}px`
            }}
          >
            ✨
          </div>
        ))}
      </div>

      <style>{`
        @keyframes fall {
          to {
            transform: translateY(100vh) rotate(360deg);
          }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(10deg); }
        }
        @keyframes twinkle {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.2); }
        }
        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes glow {
          0%, 100% { box-shadow: 0 0 20px rgba(255, 215, 0, 0.5); }
          50% { box-shadow: 0 0 40px rgba(255, 215, 0, 0.8); }
        }
      `}</style>

      <div className="relative z-10 container mx-auto px-4 py-8 max-w-6xl">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-4 mb-6" style={{ animation: 'float 3s ease-in-out infinite' }}>
            <TreePine className="text-green-400 w-12 h-12" />
            <h1 className="text-5xl md:text-7xl font-bold text-white drop-shadow-2xl">
              🎄 Feliz Natal 🎄
            </h1>
            <Gift className="text-red-400 w-12 h-12" />
          </div>
          <h2 className="text-3xl md:text-4xl text-yellow-300 font-bold mb-4 drop-shadow-lg">
            Nossa Família
          </h2>
          <p className="text-xl md:text-2xl text-white/90 italic">
            Unidos pelo amor, fortalecidos pela fé
          </p>
        </div>

        {/* Contador para o Natal */}
        <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 mb-8 border-2 border-yellow-300/30" style={{ animation: 'glow 2s ease-in-out infinite' }}>
          <div className="text-center mb-6">
            <Star className="w-16 h-16 mx-auto text-yellow-300 mb-4" style={{ animation: 'twinkle 2s ease-in-out infinite' }} />
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">
              Contagem Regressiva para o Natal
            </h3>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { value: countdown.days, label: 'Dias' },
              { value: countdown.hours, label: 'Horas' },
              { value: countdown.minutes, label: 'Minutos' },
              { value: countdown.seconds, label: 'Segundos' }
            ].map((item, idx) => (
              <div key={idx} className="bg-gradient-to-br from-red-500/30 to-green-500/30 rounded-2xl p-6 text-center backdrop-blur-sm border border-white/20">
                <div className="text-5xl md:text-6xl font-bold text-white mb-2">
                  {item.value}
                </div>
                <div className="text-base md:text-lg text-white/90 font-semibold">
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mensagem Principal */}
        <div className="bg-gradient-to-r from-green-500/20 via-red-500/20 to-green-500/20 backdrop-blur-xl rounded-3xl p-8 mb-8 border-2 border-white/20">
          <div className="text-center">
            <Gift className="w-12 h-12 mx-auto text-red-400 mb-4" style={{ animation: 'pulse 2s ease-in-out infinite' }} />
            <p className="text-lg md:text-2xl text-white leading-relaxed font-medium">
              Que neste Natal, nossa família seja abençoada com muita saúde, paz e alegria! 
              <br /><br />
              Que o amor que nos une se fortaleça ainda mais, e que o próximo ano nos traga 
              momentos inesquecíveis juntos! 
              <br /><br />
              Gratidão por cada um de vocês! 🙏✨
            </p>
          </div>
        </div>

        {/* Mensagens para membros da família */}
        <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 mb-8 border-2 border-white/20">
          <h3 className="text-2xl md:text-3xl font-bold text-white text-center mb-8">
            💝 Mensagens Especiais
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {familyMessages.map((member, idx) => (
              <div
                key={idx}
                className="bg-gradient-to-br from-red-500/20 to-green-500/20 backdrop-blur-sm rounded-2xl p-6 border border-white/30 transform hover:scale-105 transition-all"
                style={{
                  animation: `slideIn 0.6s ease-out ${idx * 0.1}s backwards`
                }}
              >
                <div className="flex items-center gap-3 mb-3">
                  <Heart className="w-8 h-8 text-red-400 fill-red-400" />
                  <h4 className="text-xl md:text-2xl font-bold text-yellow-300">
                    {member.name}
                  </h4>
                </div>
                <p className="text-white/90 text-base md:text-lg">
                  {member.message}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Galeria de Fotos */}
        <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 border-2 border-white/20">
          <h3 className="text-2xl md:text-3xl font-bold text-white text-center mb-8">
            📸 Nossos Melhores Momentos
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {familyPhotos.map((photo, idx) => (
              <div
                key={idx}
                className="relative group"
                style={{
                  animation: `slideIn 0.6s ease-out ${idx * 0.15}s backwards`
                }}
              >
                <div className="relative overflow-hidden rounded-2xl border-4 border-yellow-300/40 shadow-2xl transform transition-all duration-300 hover:scale-105 hover:border-yellow-300">
                  <img
                    src={photo}
                    alt={`Família ${idx + 1}`}
                    className="w-full h-70 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-0 left-0 right-0 p-4">
                      <p className="text-white text-center font-semibold text-lg">
                        {photoCaptions[idx]}
                      </p>
                    </div>
                  </div>
                  <div className="absolute top-3 right-3">
                    <Sparkles className="w-7 h-7 text-yellow-300 drop-shadow-lg" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Votos de Ano Novo */}
        <div className="bg-gradient-to-r from-yellow-500/20 via-red-500/20 to-green-500/20 backdrop-blur-xl rounded-3xl p-8 mt-8 border-2 border-white/20">
          <div className="text-center">
            <h3 className="text-3xl md:text-4xl font-bold text-yellow-300 mb-4">
              ✨ Feliz Ano Novo! ✨
            </h3>
            <p className="text-xl md:text-2xl text-white leading-relaxed">
              Que 2026 seja repleto de realizações, prosperidade e muita união familiar!
              <br />
              Nossos sonhos se tornarão realidade! 🎆
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-8 text-white/70">
          <p className="text-base">Feito com muito amor para nossa família por Luiz Felipe Lopes ❤️</p>
          <p className="text-sm mt-2">Natal {currentTime.getFullYear()}</p>
        </div>
      </div>
    </div>
  );
}