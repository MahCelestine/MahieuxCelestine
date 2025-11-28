import '../App.css'

function Image() {
    return (
    <div className="p-6">
        <div className="block md:hidden w-80 m-auto">
            <img src="/images/red.jpg" className="w-full h-auto rounded-xl"/>
        </div>
        <div className="grid grid-cols-5 grid-rows-4 gap-4">
            <div className="col-span-2 row-span-4 hidden md:block"><img src="/images/red.jpg" className="w-full h-auto rounded-xl"/></div>
            <div className="col-span-2 row-span-4 col-start-4 row-start-1 hidden md:block"><img src="/images/rose.jpg" className="w-full h-auto rounded-xl"/></div>
            <div className="row-span-2 col-start-3 row-start-1 hidden md:block"><img src="/images/mid.jpg" className="w-full h-auto rounded-xl"/></div>
            <div className="row-span-2 col-start-3 row-start-3 hidden md:block"><img src="/images/orange.jpg" className="w-full h-auto rounded-xl"/></div>
        </div>
    </div>
    )
}

export default Image
