import '../App.css'
import CardProduct from '../components/CardProduct.jsx'
import Footer from '../components/Footer.jsx'
import NavPrincipal from '../components/NavPrincipal.jsx'

export default function AllProducts() {
    return (
        <>
            <NavPrincipal />
            <div className='px-8 py-2'>
            <h1>Catalogue produits</h1>
            <p className='font-mono py-6'>Explore les collections de nos nombreux type de peinture, de l'acrylique à la peinture à l'huile vous trouverez votre bonheur !</p>
            <div className='w-full border border-gray-200 rounded-md flex flex-row justify-between p-1 flex-wrap'>
                <div className='flex flex-row flex-wrap'>
                <p className='mr-4 bg-gray-300 py-1 px-3 rounded-lg'>All </p>
                <p className='mr-4 bg-red-600 text-white py-1 px-3 rounded-lg'> A l'huile </p>
                <p className='mr-4 bg-gray-300 py-1 px-3 rounded-lg'> Acrylique </p>
                <p className='mr-4 bg-gray-300 py-1 px-3 rounded-lg'> Aquarelle </p>
                </div>
                <div className='flex flex-row'>
                    <p className='text-sm text-gray-600 py-1 pr-3'>Trié par : </p>
                    <div className='border border-gray-200 flex pr-1'>
                        <p className='pr-4 pl-1'>Popularité</p>
                    <p>↓</p>
                    </div>
                </div>
            </div>
            <div className='flex flex-row flex-wrap justify-center gap-6'>
                <CardProduct />
                <CardProduct />
                <CardProduct />
                <CardProduct />
            </div>
            </div>
            <Footer />
        </>
    )
}