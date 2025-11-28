import '../App.css'
import ArticlesPanier from '../components/ArticlesPanier.jsx'
import Footer from '../components/Footer.jsx'
import NavPrincipal from '../components/NavPrincipal.jsx'
import TotalPanier from '../components/TotalPanier.jsx'

export default function Panier() {
    return (
        <>
            <NavPrincipal />
            <div className='px-8'>
                <h1>Panier</h1>
                <h3 className='py-2'>Vérifiez vos articles avant de passer au paiement</h3>
                <h2 className='pt-4 pb-2'>Articles</h2>
                <div className='flex flex-col md:flex-row gap-10 justify-between'>
                    <div className='md:w-3/4'>
                        <ArticlesPanier />
                        <ArticlesPanier />
                    </div>
                    <div className='md:1/4'>
                        <TotalPanier />
                    </div>
                </div>
            </div>
            <Footer />
        </>
    )
}