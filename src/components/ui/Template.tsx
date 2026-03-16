import { Footer } from "./Footer"
import { Header } from "./Header"

interface TemplateProps{
    children: React.ReactNode
}

export const Template: React.FC<TemplateProps> = ({children}) => {
    return(
        <div className="flex flex-col min-h-screen">
            
            <Header/>


                <main className="flex-1">
                    {children}
                </main>
                

            <Footer/>

        </div>
    )
}