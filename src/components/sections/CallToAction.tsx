interface CallToActionProps {

}

export const CallToAction: React.FC = () => {
    return (


        <section className="w-full bg-[#0476D9] relative overflow-hidden">
            {/* Elementos Decorativos de Fundo (Faixas Diagonais) */}
            <div className="absolute inset-0 opacity-10">
                <div className="absolute transform -skew-x-12 bg-white w-20 h-full left-[20%]"></div>
                <div className="absolute transform -skew-x-12 bg-white w-10 h-full left-[25%]"></div>
            </div>

            <div className="max-w-[1400px] mx-auto px-6 py-12 md:py-16 relative z-10">
                <div className="flex flex-col lg:flex-row items-center justify-between gap-8">

                    {/* Texto Esquerda */}
                    <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
                        <span className="bg-yellow-400 text-[#0476D9] px-3 py-1 rounded-md font-black italic uppercase text-sm mb-4">
                            Comunidade Ativa
                        </span>
                        <h2 className="text-4xl md:text-5xl lg:text-6xl font-black italic text-white uppercase leading-[0.9] tracking-tighter">
                            Sentiu falta de <br />
                            <span className="text-yellow-400">algo importante?</span>
                        </h2>
                    </div>

                    {/* Descrição Central (Opcional, dá corpo à faixa) */}
                    <p className="hidden xl:block text-white/70 max-w-xs font-bold italic uppercase text-sm border-l-2 border-[#D90404] pl-4">
                        Ajude a manter as informações <br />
                        de Vitória da Conquista <br />
                        sempre atualizadas.
                    </p>

                    {/* Botão Direita */}
                    <div className="w-full lg:w-auto">
                        <button className="group relative w-full lg:w-auto overflow-hidden bg-[#D90404] px-12 py-6 rounded-xl transition-all hover:scale-105 active:scale-95 shadow-xl">
                            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                            <span className="relative flex items-center justify-center gap-3 text-white font-black italic uppercase text-2xl tracking-tight">
                                Quero Colaborar
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                </svg>
                            </span>
                        </button>
                    </div>

                </div>
            </div>

            
            <div className="w-full h-0.5 bg-[#D90404]"></div>
        </section>
    )
}