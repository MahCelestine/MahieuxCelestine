import '../App.css'

function NavPrincipal() {
    return (
        <nav className="flex justify-between items-center px-8 py-4">
            <div className="flex space-x-4">
                <a href="/" className="text-gray-800 font-medium hover:text-blue-600 transition-colors">Home</a>
                <a href="/touslesproduits" className="text-gray-800 font-medium hover:text-blue-600 transition-colors">Tous les produits</a>
                <a href="/styleguide" className="text-gray-800 font-medium hover:text-blue-600 transition-colors">StyleGuide</a>
            </div>
            <a href="/panier" className="text-gray-800 font-medium hover:text-blue-600 transition-colors px-3 py-1 rounded-md">Panier</a>
        </nav>
    )
}

export default NavPrincipal
