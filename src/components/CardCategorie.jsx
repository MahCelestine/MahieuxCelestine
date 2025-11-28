import '../App.css'

function CardCategorie() {
    return (
        <div className="border border-gray-200 rounded-lg w-110 shadow-xl">
            <div className='px-4 pt-6'>
            <p className='text-gray-600 font-mono'>Catégorie</p>
            <h2 className='pb-2'>Peinture à l'huile</h2>
            </div>
            <img src="./images/red.jpg" className='w-full h-30 object-cover rounded-lg' />
        </div>
    )
}

export default CardCategorie
