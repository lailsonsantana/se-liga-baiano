
interface CardInfoProps{
    item: number;
    image: string;      // Nova prop para a imagem
    title: string;
    tema: string;
    texto: string;
}

export const CardInfo: React.FC<CardInfoProps> = ({item, image, title, tema, texto}) => {
    return(
        <div key={item} className="group relative overflow-hidden rounded-3xl aspect-4/3 bg-white shadow-lg hover:shadow-[#0476D9]/20 transition-all duration-500 border border-gray-100">

            {/* Badge de Categoria - Pequeno detalhe que diferencia */}
            <div className="absolute top-4 left-4 z-10 bg-[#D90404] text-white text-[12px] font-bold px-3 py-1 rounded-full uppercase tracking-widest shadow-md">
                {tema}
            </div>

            <img
                src={image}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale-30 group-hover:grayscale-0"
                alt={title}
            />

            {/* Overlay de Informação - Sempre visível, mas ganha destaque no hover */}
            <div className="absolute bottom-0 left-0 right-0 p-4">
                <div className="bg-white/40 backdrop-blur-sm p-4 rounded-2xl shadow-lg border border-white/30 transform transition-all duration-300 group-hover:-translate-y-2">

                    {/* Título/Texto visível de cara */}
                    <h4 className="text-[#0476D9] font-black text-sm uppercase mb-1 tracking-tight">
                        Vitória da Conquista
                    </h4>
                    <p className="text-gray-700 text-md font-medium leading-snug">
                        {texto}
                    </p>

                    {/* Botão que surge apenas no Hover para incentivar o clique */}
                    <div className="max-h-0 opacity-0 group-hover:max-h-10 group-hover:opacity-100 group-hover:mt-3 transition-all duration-500 overflow-hidden">
                        <span className="text-[#D90404] text-xs font-bold flex items-center gap-1">
                            VER MAIS
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M9 5l7 7-7 7" />
                            </svg>
                        </span>
                    </div>
                </div>
            </div>
        </div>
    )
}