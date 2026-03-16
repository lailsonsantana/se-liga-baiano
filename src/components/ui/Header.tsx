interface HeaderProps{

}
//<img className="w-12 h-12 ml-8" src="/images/ls.png" alt="tags icon"/>
export const Header: React.FC<HeaderProps> = () => {


    return(
        <nav className="flex justify-between bg-[#0476D9] text-white p-4 font-thin text-2xl shadow-2xl">
            

            <ul className="flex items-center space-x-4">
                <li className="relative w-32"> {/* Reservamos o espaço da largura, mas não da altura */}
                    <img 
                        src="seliga.png" 
                        className="w-32 h-32 absolute top-1/2 -translate-y-1/2 left-0 z-10" 
                        alt="Logo"
                    />
                </li>
            </ul>
            <ul className="flex items-center space-x-4">

                <li className=" hover:text-amber-300 p-2 rounded-3xl flex justify-center items-center">
                    <a>Home</a>
                </li>
                <li className="hover:text-amber-300 p-2 rounded-2xl">
                    <a>Sobre</a>
                </li>
                <li className="hover:text-amber-300 p-2 rounded-2xl">
                    <a>Contato</a>
                </li>
                <li className="hover:text-amber-300 p-2 rounded-2xl">
                    <a>Sugestão</a>
                </li>
                
            </ul>

            <ul className="flex items-center space-x-4 text-lg"> 
                <li>
                    <button className="bg-[#D90404] p-2.5 pl-4 pr-4 rounded-4xl">
                        Quero doar
                    </button>
                </li>
            </ul>

            <ul className="flex items-center">
                <li className="hover:text-amber-300 p-2 rounded-2xl">
                    <div className="relative max-w-md mx-auto">
                    <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
                        <svg className="w-4 h-4 text-gray-500" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 20">
                        <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z"/>
                        </svg>
                    </div>
                    <input type="search" id="default-search" className="block w-full p-3 ps-10 text-sm text-gray-900 border border-gray-300 rounded-lg bg-gray-50  outline-none transition-all" placeholder="Buscar informações" required>
                    </input>
                    </div>
                </li>
                <li className="hover:text-amber-300 p-2 rounded-2xl">
                    <img src="perfil.png" className="w-16 h-16 object-cover" />
                </li>
            </ul>
        </nav>
    )

}