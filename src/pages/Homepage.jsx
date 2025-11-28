import '../App.css'
import { Button } from '../components/Button.jsx'
import CardBestSeller from '../components/CardBestSeller.jsx'
import CardCategorie from '../components/CardCategorie.jsx'
import Footer from '../components/Footer.jsx'
import NavPrincipal from '../components/NavPrincipal.jsx'

export default function Homepage() {
  return (
    <>
      <NavPrincipal />
      <div className='mx-8'>
        {/* <div>
          <p>Nouvelle collection 25</p>
          <h1 className='text-xl'>Des mediums pensés pour <span className='text-red-600'>tous les arts</span>.</h1>
          <p>Des tubes simples, des textures facile à travailler, des couleurs pigmentées. Créer tes meilleurs oeuvres avec le meilleur matériel</p>
          <div>
            <Button variant="primary">Découvrir les nouveautés</Button>
            <Button variant="outline">Voir tous les produits</Button>
          </div>
          <div>
            <p>Livraison offerte dès $ 80.00</p>
            <p>Retour sous 30 jours</p>
            <p>Qualité controlée</p>
          </div>
          <div>
          <img></img>
          <div>
          <h2>Set collection 25</h2>
          <p>Tube de 27mL disponible en 5 couleurs</p>
          </div>
          </div>
        </div> */}
        <div className="bg-white py-12 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <p className="text-gray-600 font-mono text-sm font-semibold">Nouvelle collection 25</p>
                <h1 className='text-4xl md:text-5xl font-bold text-gray-900 leading-tight'>
                  Des mediums pensés pour <span className='text-red-600'>tous les arts</span>.
                </h1>
                <p className="text-lg text-gray-600 max-w-lg">
                  Des tubes simples, des textures facile à travailler, des couleurs pigmentées.
                  Créer tes meilleurs oeuvres avec le meilleur matériel
                </p>
                <div className="flex flex-col md:flex-row gap-4 pt-4">
                  <Button variant="primary" className="w-full md:w-auto">Découvrir les nouveautés</Button>
                  <Button variant="outline" className="w-full md:w-auto">Voir tous les produits</Button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-8">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <p className="text-sm text-gray-600">Livraison offerte dès $80.00</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <p className="text-sm text-gray-600">Retour sous 30 jours</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <p className="text-sm text-gray-600">Qualité controlée</p>
                  </div>
                </div>
              </div>
              <div className="relative">
                <img src="./images/red.jpg" alt="Collection peinture" className="w-full h-96 object-cover shadow-lg" />
                <div className="absolute bottom-6 left-6 bg-white/10 backdrop-blur-sm rounded-lg p-4 shadow-lg">
                  <h2 className="font-bold text-gray-900 text-lg">Set collection 25</h2>
                  <p className="text-gray-600 text-sm mt-1">Tube de 27mL disponible en 5 couleurs</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <h1 className='mt-10'>Catégorie Populaires</h1>
        <p className='font-mono py-4'>Naviguer par type de produit pour trouve ton prochain medium</p>
        <div className='flex flex-row flex-wrap justify-center gap-6'>
          <CardCategorie />
          <CardCategorie />
          <CardCategorie />
          <CardCategorie />
        </div>
        <h1 className='mt-8'>Best Sellers</h1>
        <p className='font-mono py-4'>Les produits les plus appréciées de la communauté</p>
        <div className='flex flex-row flex-wrap justify-center gap-6'>
          <CardBestSeller />
          <CardBestSeller />
          <CardBestSeller />
          <CardBestSeller />
          <CardBestSeller />
        </div>
        <h1 className='mt-8'>Nouveautés</h1>
        <p className='font-mono py-4'>Les dernières couleur fraichement arrivées en stock</p>
        <div className='flex flex-row flex-wrap justify-center gap-6'>
          <CardBestSeller />
          <CardBestSeller />
          <CardBestSeller />
        </div>
        <div className='border border-gray-200 rounded-md px-4 py-2 mt-6'>
        <h1>Reste au courant des prochains drops</h1>
        <div className='flex flex-col sm:flex-row items-center justify-center px-4 py-6 gap-4'>
          <p className='text-gray-600 pt-1'>Reçois les nouveautés, les restocks et des offres exclusives</p>
          <div className='flex flex-col sm:flex-row gap-2 w-full sm:w-96'>
            <input
              className='border border-gray-200 px-4 py-2 rounded text-sm w-full'
              placeholder='Ton email@exemple.com'
            />
            <Button variant='primary'>Ok</Button>
          </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  )
}