'use client'


import React from 'react';
import { MainInfo } from '../layout/MainInfo';
import { CardInfo } from '../layout/CardInfo';

interface HomeProps {

}

export const Home: React.FC = () => {

    const curiosidades = [
    { id: 1, img: "museu1.jpg", cidade: "Vitória da Conquista", texto: "Há um museu histórico incrível no centro.", tema: "Cultura" },
    { id: 2, img: "paroquia.jpg", cidade: "Vitória da Conquista", texto: "Confissões na paróquia Nossa Senhora Aparecida as terças e quintas",tema: "Religião"  },
    { id: 3, img: "restaurante.jpeg", cidade: "Vitória da Conquista", texto: "Restaurante popular no centro serve refeições a R$ 3,80", tema: "Utilidade Pública" },
    { id: 4, img: "dires.png", cidade: "Vitória da Conquista", texto: "Fornecimento gratuito de remédios", tema: "Saúde"},
    { id: 5, img: "animal.jpg", cidade: "Vitória da Conquista", texto: "Centro de apoio à saude animal", tema: "Animais"},
    { id: 6, img: "biblioteca.jpg", cidade: "Vitória da Conquista", texto: "Biblioteca pública no centro", tema: "Educação"}
  ];
    return (
        <div className="flex flex-col   overflow-x-hidden">
            <section id="home" className="py-12 px-6 lg:px-20 space-y-24">

 
                <div className="max-w-2xl mx-auto w-full">
                    <div className="relative flex items-center bg-white rounded-2xl shadow-xl p-2 border border-gray-100">
                        <div className="pl-4 text-gray-400">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                        </div>
                        <input
                            type="text"
                            placeholder="Encontre benefícios, cultura e mais..."
                            className="w-full p-4 outline-none text-gray-700 bg-transparent"
                        />
                        <button className="bg-[#0476D9] text-white px-6 py-3 rounded-xl font-bold hover:bg-blue-700 transition-colors">
                            Buscar
                        </button>
                    </div>
                </div>

                {/* SEÇÃO VOCÊ SABIA - Estilo Galeria de Cards */}
                <div className="flex flex-col items-center space-y-12">
                    <div className="text-center">
                        <h2 className="text-5xl md:text-6xl font-black text-[#D90404] italic">
                            VOCÊ SABIA?
                        </h2>
                        <div className="h-1 w-24 bg-[#DCE6F2] mx-auto mt-2"></div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 p-8">
                    {curiosidades.map((info) => (
                        <CardInfo 
                        key={info.id}
                        item={info.id}
                        image={info.img}
                        title={info.texto}
                        tema={info.tema!}
                        texto={info.texto}
                        />
                    ))}
                    </div>
                </div>
            </section>
        </div>
    );
};