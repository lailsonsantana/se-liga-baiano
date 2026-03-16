'use client'

import { MainInfo } from "../layout/MainInfo"

interface Home1Props {

}

export const Home1: React.FC = () => {
    return(
        <div className="relative flex flex-col md:flex-row items-center justify-around gap-8 bg-[#DCE6F2] p-8 pt-32 pb-32 mb-8">
            <div className="z-10 flex flex-col">
                <h1 className="text-7xl md:text-9xl font-black leading-[1.2] tracking-tighter">
                    <span className="text-[#0476D9]">SE </span>
                    <span className="text-[#D90404]">LIGA</span>
                    <br />
                    <span className="text-[#0476D9]">BAIANO</span>
                </h1>
                <p className="text-[#0476D9] font-medium text-xl -mt-2.5 ml-2 uppercase tracking-[0.3em]">
                    Informação e Utilidade pública
                </p>
            </div>

            
                
                <MainInfo />
            

            
        </div>
    )
}