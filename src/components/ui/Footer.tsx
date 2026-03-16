interface FooterProps{

}

export const Footer: React.FC<FooterProps> = () => {


    return(
        <footer className="bg-[#0476D9] text-white py-4 ">
            <div className="container mx-auto text-start p-2">
                © Lailson Santana, 2026 . Todos os direitos reservados.
            </div>
        </footer>
    )

}