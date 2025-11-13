import { useState } from "react";



function Colors() {

    const colors = [
        {id: 'blue', 
         name: 'Titânio Azul', 
         image: '/img/iphone-blue.jpg', 
         colorClass: 'bg-blue-500'
        },

        {id: 'silver', 
         name: 'Titânio Natural', 
         image: '/img/iphone-silver.jpg', 
         colorClass: 'bg-gray-300'
        },

        {id: 'orange', 
         name: 'Titânio Laranja', 
         image: '/img/iphone-orange.jpg', 
         colorClass: 'bg-orange-500'
        },
    ];

    const models = [
        {id: 'Pro Max', screen: '6.9 polegadas', storage: '256GB, 512GB, 1TB', battery: '33h de video', weight: '221g'},
        {id: 'Pro', screen: '6.3 polegadas', storage: '128GB, 256GB ou 512GB', battery: '29h de video', weight: '199g'},
        
    ];

    const [selectedColor, setSelectedColor] = useState('blue');

    return (
        <section id="colors" className="bg-black py-20 px-8">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-5xl mb:text-6xl font-bold mb-4">Escolha sua cor</h2>
                    <p className="text-xl text-gray-400">Quatro acabamentos em titanio lindos</p>
                </div>

                <div>
                    <div>
                        <div>
                            <img src={colors.find(color => color.id === selectedColor).image}></img>
                        </div>

                        <div>
                            <div>
                                <h3>{colors.find(color => color.id === selectedColor).name}</h3>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Colors;