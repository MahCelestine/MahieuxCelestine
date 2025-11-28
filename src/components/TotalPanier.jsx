import '../App.css'
import { Button } from './Button'

function ArticlesPanier() {
    return (
        <div className='border border-gray-200 rounded-md p-4 mb-4 shadow'>
            <h2>Résumé de la commande</h2>
            <div className='py-4'>
                <div className='flex flex-row justify-between mb-2'>
                    <p className="text-sm text-gray-500">Articles (4)</p>
                    <p> $ 80.00</p>
                </div>
                <div className='flex flex-row justify-between mb-2'>
                    <p className="text-sm text-gray-500">Livraison</p>
                    <p> Offerte</p>
                </div>
                <p className="text-sm bg-gray-200 text-gray-500 rounded-lg px-3 py-2">La livraison est offerte sur cette commande</p>
            </div>
            <div>
                <div className='flex flex-row justify-between mb-2'>
                    <h3>Total TTC</h3>
                    <h3> $ 80.00</h3>
                </div>
                <p className="text-sm text-gray-500 mb-2">TVA et frais applicables inclus, calculés sur la base des informations fournies.</p>
            </div>
            <div>
                <Button variant="panier">Passer au paiement</Button>
                <button className='text-gray-500 w-full border border-gray-200 hover:bg-red-600 hover:text-white py-3 rounded-md transition-colors duration-200 text-md font-mono mt-2'>Continuer vos achats</button>
            </div>
        </div>
    )
}

export default ArticlesPanier
