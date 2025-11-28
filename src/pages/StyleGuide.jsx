import '../App.css'
import { useState } from 'react'
import Footer from '../components/Footer.jsx'
import NavPrincipal from '../components/NavPrincipal.jsx'
import { Button } from '../components/Button.jsx'
import { Colorpicker } from '../components/ColorPicker.jsx'
import { SizePicker } from '../components/SizePicker.jsx'

function StyleGuide() {
  const [selectedColor, setSelectedColor] = useState('red')
  const [selectedSize, setSelectedSize] = useState(null)

  const colorPalette = [
    { value: 'red', color: '#e7000b' },
    { value: 'orange', color: '#e7600b' },
    { value: 'blue', color: '#e7000b' },
    { value: 'green', color: '#e7600b' },
  ];

  const sizeLabel = ['176', '178', '135-2', '168', '176t', '178t', '135-2t', '168t'];
  return (
    <>
      <NavPrincipal />
      <h1 className="ml-8">Guide de Style</h1>
      <div className="m-8 p-4 border border-gray-300 rounded-lg">
        <h3>Color Selector</h3>
        <div className="flex flex-wrap pt-4">
          {colorPalette.map((colorOption) => (
            <Colorpicker key={colorOption.value} color={colorOption.color} variant={selectedColor === colorOption.value ? 'select' : 'primary'}
              onClick={() => setSelectedColor(colorOption.value)} />
          ))}
        </div>
      </div>
      <div className="m-8 p-4 border border-gray-300 rounded-lg">
        <div className="flex flex-row justify-between items-center">
          <h3>Size Selector</h3>
          <a href="#" className="ml-4 text-indigo-600">Color guide</a>
        </div>

        <div className="flex flex-wrap gap-2 pt-4 mb-8">
          {sizeLabel.map((sizeLabel, index) => (
            <SizePicker key={index} variant={selectedSize === sizeLabel ? 'select' : 'primary'} onClick={() => setSelectedSize(sizeLabel)}>{sizeLabel}</SizePicker>
          ))}
        </div>
      </div>
      <div className="m-8 p-4 border border-gray-300 rounded-lg">
        <h3>Button</h3>
        <Button variant='primary'>Primary</Button>
        <Button variant='outline'>Outline</Button>
        <Button variant='panier'>Panier</Button>
      </div>
      <div className="m-8 p-4 border border-gray-300 rounded-lg">
        <h3>Texte</h3>
        <h1>Titre en h1</h1>
        <h2>Titre en h2</h2>
        <h3>Titre en h3</h3>
        <p>Texte normal</p>
      </div>
      <div className='m-8 p-4 border border-gray-300 rounded-lg'>
        <h3>Palette couleur</h3>
        <div className='w-10 h-10 rounded-full mr-4 bg-red-600'><h3 className='pl-12 pt-1'>#e7000b</h3></div>
        <div className='w-10 h-10 rounded-full bg-gray-300 pt-1'><h3 className='pl-12 pt-1'>#d1d5dc</h3></div>
        <div className='w-10 h-10 rounded-full border border-gray-300 pt-1'><h3 className='pl-12 pt-1'>#ffffff</h3></div>
      </div>
      <Footer />
    </>
  )
}

export default StyleGuide
