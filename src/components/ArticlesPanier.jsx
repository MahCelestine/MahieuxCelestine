import '../App.css'
import { Button } from './Button'

function ArticlesPanier() {
    return (
        <div className='border border-gray-200 rounded-md p-4 mb-4 shadow'>
            <p className="text-sm text-gray-500 text-right pb-2">Quantité: <span className="font-semibold text-lg text-gray-700 font-mono px-4">2</span></p>
            <div className="flex flex-col md:grid md:grid-cols-12 gap-4 items-start">
                <div className="w-full md:col-span-3">
                    <img src="/images/red.jpg" alt="Peinture à l'huile" className='w-full h-48 md:h-32 rounded-xl object-contain' />
                </div>
                <div className="w-full md:col-span-6 flex flex-col gap-3">

                    <div>
                        <h3>Peinture à l'huile</h3>
                        <p className="text-gray-600">Taille <span className="font-semibold font-mono">27 mL </span> Couleur <span className="font-semibold font-mono">135-2</span></p>
                    </div>
                    <div className="flex flex-wrap items-center gap-4">
                        <Button variant="primary">Supprimer</Button>
                    </div>
                </div>
                <div className="w-full md:col-span-3 md:text-right">
                    <div className="flex justify-between md:block">
                        <div className="md:mb-2">
                            <p className="text-sm text-gray-400 md:text-right">Prix unitaire</p>
                            <h2>$ 20.00</h2>
                        </div>
                    </div>
                </div>
            </div>
            <p className="text-sm text-gray-500 md:text-right">Sous-total: <span className='font-semibold text-lg text-gray-700 font-mono'>$ 40.00</span></p>
        </div>
    )
}

export default ArticlesPanier