interface InformationsProps {

}

export const Informations: React.FC = () => {
    return (


        <section className="w-full pb-24 px-6 lg:px-20 mt-8">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col items-center mb-12">
                    <h2 className="text-4xl md:text-5xl font-black text-[#0476D9] italic uppercase tracking-tighter">
                        Explore por Categorias
                    </h2>
                    <div className="h-1.5 w-32 bg-[#D90404] mt-2"></div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
                    {[
                        { nome: 'Cultura', icone: '🎨', cor: '#0476D9' },
                        { nome: 'Religião', icone: '⛪', cor: '#0476D9' },
                        { nome: 'Saúde', icone: '🏥', cor: '#0476D9' },
                        { nome: 'Educação', icone: '📚', cor: '#0476D9' },
                        { nome: 'Animais', icone: '🐾', cor: '#0476D9' },
                        { nome: 'Utilidades', icone: '💡', cor: '#0476D9' },
                    ].map((cat) => (
                        <button
                            key={cat.nome}
                            className="relative overflow-hidden group bg-white border-2 border-gray-100 p-8 rounded-2xl flex flex-col items-center transition-all duration-300 hover:border-[#0476D9] hover:shadow-[0_10px_40px_-15px_rgba(4,118,217,0.3)]"
                        >
                            {/* Efeito de fundo no hover */}
                            <div className="absolute inset-0 bg-gradient-to-br from-[#0476D9]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                            <span className="text-4xl mb-4 group-hover:scale-125 transition-transform duration-300">
                                {cat.icone}
                            </span>

                            <span className="text-lg font-black italic uppercase text-gray-800 group-hover:text-[#0476D9] transition-colors">
                                {cat.nome}
                            </span>

                            {/* Detalhe visual inferior (traço) */}
                            <div className="absolute bottom-0 left-0 w-0 h-1 bg-[#D90404] group-hover:w-full transition-all duration-500"></div>
                        </button>
                    ))}
                </div>
            </div>
        </section>
    )
}