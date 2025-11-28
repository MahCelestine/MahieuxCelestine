import '../App.css'
import { Button } from './Button'

function CardBestSeller() {
    return (
        <div className="border border-gray-200 rounded-lg w-85 shadow-xl">
            <img src="./images/red.jpg" className='w-full h-50 object-cover rounded-lg' />
            <div className='px-4 pt-2'>
            <p className='text-gray-600 font-mono'>Peinture</p>
            <h2 className='py-4'>Peinture à l'huile</h2>
            <p className='text-gray-600 text-sm'>Tube métalique, 27mL, pigmenté, semi-transparent</p>
            <div className='flex flex-row justify-between p-2'>
                <h2 className='pt-1'>$ 20.00</h2>
                <a href="/produit" className='bg-red-600 rounded-md text-white hover:bg-white hover:text-gray-800 hover:border hover:border-gray-200 py-2 px-3'>Voir</a>
            </div>
            </div>
        </div>
    )
}

export default CardBestSeller
