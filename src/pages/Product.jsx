import '../App.css'
import Nav from '../components/Nav.jsx'
import Image from '../components/Image.jsx'
import Information from '../components/Information.jsx'
import Footer from '../components/Footer.jsx'
import NavPrincipal from '../components/NavPrincipal.jsx'

export default function Homepage() {
  return (
    <>
      <NavPrincipal />
      <Nav />
      <Image />
      <Information />
      <Footer />
    </>
  )
}