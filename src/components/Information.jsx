import '../App.css'
import React, {use, useState} from 'react'
import { Button } from './Button'
import { Colorpicker } from './ColorPicker'
import { SizePicker } from './SizePicker'

function Information() {
    const [selectedColor, setSelectedColor] = useState('red')
    const [selectedSize, setSelectedSize] = useState(null)

    const colorPalette = [
        {value:'red',color: '#e7000b'},
        {value:'orange',color: '#e7600b'},
        {value:'blue',color: '#e7000b'},
        {value:'green',color: '#e7600b'},
    ];

    const sizeLabel = ['176', '178', '135-2', '168', '176t', '178t', '135-2t', '168t'];

    return (
        <div className="pl-8 pt-4 pr-8">
            <h1>Peinture à l'huile 37mL</h1>
            <div className="flex flex-col md:flex-row mt-6">
                <div className="order-2 md:order-2 basis-2/5 md:ml-6">
                    <div>
                        <h2>$20</h2>
                        <p className="pt-6"><span className="text-2xl">★★★★☆</span><a href="#" className="ml-4 text-indigo-600">117 review</a></p>
                    </div>
                    <div className="pt-10">
                        <h3>Color</h3>
                        <div className="flex flex-wrap pt-4">
                            {colorPalette.map((colorOption)=> (
                                <Colorpicker key={colorOption.value} color={colorOption.color} variant={selectedColor === colorOption.value ? 'select' : 'primary'}
                                    onClick={() => setSelectedColor(colorOption.value)}/>
                            ))}
                        </div>
                    </div>
                    <div>
                        <div className="flex flex-row justify-between items-center pt-10">
                            <h3>Size</h3>
                            <a href="#" className="ml-4 text-indigo-600">Color guide</a>
                        </div>

                        <div className="flex flex-wrap gap-2 pt-4 mb-8">
                            {sizeLabel.map((sizeLabel, index) => (
                                <SizePicker key={index} variant={selectedSize === sizeLabel ? 'select' : 'primary'} onClick={() => setSelectedSize(sizeLabel)}>{sizeLabel}</SizePicker>
                            ))}
                        </div>
                    </div>
                    <Button variant='panier'> Ajouter au panier</Button>
                </div>

                <div className="order-3 md:order-1 basis-3/5 md:mr-6 mt-6 md:mt-0">
                    <p className="text-md leading-5">Oat cake apple pie chocolate muffin cheesecake toffee shortbread toffee. Liquorice toffee marzipan muffin carrot cake donut. Brownie jujubes tiramisu jujubes brownie pudding. Bonbon jelly topping marzipan candy canes carrot cake pie danish tart. Chocolate bar tart dessert brownie cheesecake. Chocolate bar caramels donut jelly-o candy canes chocolate. Marzipan pastry lemon drops chocolate macaroon tart chupa chups.</p>
                    <h3 className="pt-8">Highlight</h3>
                    <ul className="list-disc pt-6 pl-4">
                        <li className="text-gray-400"><span className="text-gray-800 text-sm">Pigment intense</span></li>
                        <li className="text-gray-400"><span className="text-gray-800 text-sm">Couleurs variés</span></li>
                        <li className="text-gray-400"><span className="text-gray-800 text-sm">Bonne conservation</span></li>
                        <li className="text-gray-400"><span className="text-gray-800 text-sm">Exellente qualité</span></li>
                    </ul>
                    <h3 className="pt-8">Details</h3>
                    <p className="text-sm pt-8 pb-8">Bonbon jelly topping marzipan candy canes carrot cake pie danish tart. Chocolate bar tart dessert brownie cheesecake. Chocolate bar caramels donut jelly-o candy canes chocolate. Marzipan pastry lemon drops chocolate macaroon tart chupa chups.</p>
                </div>
            </div>
        </div>
    )
}

export default Information
