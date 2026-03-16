import React, { useState } from 'react';

// Definindo a estrutura dos dados para facilitar a manutenção
const SLIDES = [
  {
    title: "ID JOVEM",
    category: "Programa Federal",
    highlight: "Viaje de graça,",
    subtitle: "saiba o que é o",
    image: "idjovem.jpg",
    color: "#0476D9",
    description: "A Identidade Jovem é o documento que possibilita acesso aos benefícios de meia-entrada em eventos artístico-culturais e esportivos e também a vagas gratuitas ou com desconto no sistema de transporte interestadual."
  },
  {
    title: "MEIA ENTRADA",
    category: "Cultura",
    highlight: "Cinema e Shows,",
    subtitle: "pague apenas a",
    image: "cultura.jpg", // Substitua pelo seu caminho real
    color: "#D90404",
    description: "Jovens de baixa renda têm direito a pagar metade do valor em ingressos para eventos culturais, cinemas e estádios em todo o território nacional."
  }
];

export const MainInfo: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showInfo, setShowInfo] = useState(false);

  const nextSlide = (e: React.MouseEvent) => {
    e.stopPropagation(); // Evita abrir o modal ao clicar no botão
    setCurrentIndex((prev) => (prev === SLIDES.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev === 0 ? SLIDES.length - 1 : prev - 1));
  };

  const currentSlide = SLIDES[currentIndex];

  return (
    <div className="relative group cursor-pointer max-w-[650px]" onClick={() => setShowInfo(true)}>
      
      {/* Container da Imagem com Overfow Hidden */}
      <div className="relative overflow-hidden rounded-md w-full">
        <img
          src={currentSlide.image}
          className="w-full h-[400px] object-cover transition-all duration-500 ease-in-out"
          alt={currentSlide.title}
        />

        {/* Botões de Navegação */}
        <div className="absolute inset-0 flex items-center justify-between px-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <button 
            onClick={prevSlide}
            className="bg-black/30 hover:bg-black/60 text-white p-2 rounded-full backdrop-blur-sm transition-colors"
          >
            ←
          </button>
          <button 
            onClick={nextSlide}
            className="bg-black/30 hover:bg-black/60 text-white p-2 rounded-full backdrop-blur-sm transition-colors"
          >
            →
          </button>
        </div>

        {/* Overlay de Conteúdo */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-6">
          <span className="text-white/80 text-xs font-bold uppercase tracking-widest mb-1">
            {currentSlide.category}
          </span>
          <h3 className="text-white text-3xl font-black italic uppercase leading-none">
            {currentSlide.highlight} <br /> {currentSlide.subtitle} <br /> 
            <span style={{ color: currentSlide.title === "ID JOVEM" ? "#FACC15" : "white" }}>
              {currentSlide.title}
            </span>
          </h3>
          <p className="text-white/0 group-hover:text-white/100 text-sm mt-2 transition-opacity duration-300">
            Clique para saber mais +
          </p>
        </div>

        {/* Indicadores (Pontinhos) */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
          {SLIDES.map((_, index) => (
            <div 
              key={index}
              className={`h-1.5 w-1.5 rounded-full transition-all ${index === currentIndex ? 'bg-white w-4' : 'bg-white/50'}`}
            />
          ))}
        </div>
      </div>

      {/* Modal de Informações */}
      {showInfo && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm" 
          onClick={() => setShowInfo(false)}
        >
          <div
            className="bg-white rounded-3xl p-8 max-w-lg w-full shadow-2xl relative"
            style={{ borderTop: `8px solid ${currentSlide.color}` }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setShowInfo(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 font-bold"
            >
              ✕
            </button>

            <h2 className="text-4xl font-black mb-4 uppercase" style={{ color: currentSlide.color }}>
              {currentSlide.title}
            </h2>
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p>{currentSlide.description}</p>
            </div>
            
            <button
              onClick={() => setShowInfo(false)}
              className="mt-8 w-full py-3 text-white font-bold rounded-xl hover:scale-105 transition-transform"
              style={{ backgroundColor: currentSlide.color }}
            >
              ENTENDI!
            </button>
          </div>
        </div>
      )}
    </div>
  );
};