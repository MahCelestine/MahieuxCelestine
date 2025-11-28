import { StrictMode, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
// import './index.css' // Pour les tokens CSS

// Pages
import Homepage from './pages/Homepage.jsx'
import StyleGuide from './pages/StyleGuide.jsx'
import AllProducts from './pages/AllProducts.jsx'
import Panier from './pages/Panier.jsx'
import Product from './pages/Product.jsx'

// export const ThemeContext = createContext()
// function SwitchThemeProvider((children)){
//   const [theme, setTheme] = useState("light");

//   const swtichTheme = () => {
//     <ThemeContext.Provider
//   };

//   return (

//   )
// }

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/styleguide" element={<StyleGuide />} />
        <Route path="/touslesproduits" element={<AllProducts />} />
        <Route path="/panier" element={<Panier />} />
        <Route path="/produit" element={<Product />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)