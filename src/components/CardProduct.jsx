import '../App.css'
import { Button } from './Button'

function CardProduct() {
    return (
        <div className='shadow-wl rounded-md p-6 w-80'>
            <img src="/images/red.jpg" />
            <h2>Peinture à l'huile</h2>
            <p className='text-sm text-gray-600'>Peinture à l'huile pigmenté et semi-transparent</p>
            <h2 className='py-4'>$ 20.00</h2>
            <div className='flex flex-row justify-between pb-4'>
                <p>★★★★☆</p>
                <a className="ml-4 text-indigo-600">12 reviews</a>
            </div>
            <div className='flex flex-row pb-4'>
                <div className='flex flex-row mr-2'>
                    <div className='w-8 h-8 rounded-full mr-2 bg-red-600'></div>
                    <p className='text-gray-600 pt-1'>Red</p>
                </div>
                <div className='flex flex-row mr-2'>
                    <div className='w-8 h-8 rounded-full mr-2 bg-red-600'></div>
                    <p className='text-gray-600 pt-1'>Red</p>
                </div>
                <div className='flex flex-row mr-2'>
                    <div className='w-8 h-8 rounded-full mr-2 bg-red-600'></div>
                    <p className='text-gray-600 pt-1'>Red</p>
                </div>
            </div>
            <Button variant="panier">Ajouter au panier</Button>
        </div>
    )
}

export default CardProduct
