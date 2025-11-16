import { useState } from "react";

function Colors() {
  const colors = [
    {
      id: "blue",
      name: "Titânio Azul",
      image: "/img/iphone-blue.jpg",
      colorClass: "bg-blue-500",
    },

    {
      id: "silver",
      name: "Titânio Natural",
      image: "/img/iphone-silver.jpg",
      colorClass: "bg-gray-300",
    },

    {
      id: "orange",
      name: "Titânio Laranja",
      image: "/img/iphone-orange.jpg",
      colorClass: "bg-orange-500",
    },
  ];

  const models = [
    {
      id: "Pro Max",
      screen: "6.9 polegadas",
      storage: "256GB, 512GB, 1TB",
      battery: "33h de video",
      weight: "221g",
    },
    {
      id: "Pro",
      screen: "6.3 polegadas",
      storage: "128GB, 256GB ou 512GB",
      battery: "29h de video",
      weight: "199g",
    },
  ];

  const [selectedColor, setSelectedColor] = useState("blue");

  return (
    <section id="colors" className="bg-black px-8 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 text-center">
          <h2 className="mb:text-6xl mb-4 text-5xl font-bold">
            Escolha sua cor
          </h2>
          <p className="text-xl text-gray-400">
            Quatro acabamentos em titanio lindos
          </p>
        </div>

        <div className="mb-12 flex justify-center">
          <div className="max-3xl relative w-full">
            <div className="relative flex min-h-[500px] items-center justify-center">
              <img
                src={colors.find((color) => color.id === selectedColor).image}
                alt="iphone-17"
                className="mx-auto max-h-[600px] max-w-full"
              ></img>
            </div>

            <div className="absolute right-0 bottom-8 left-0 text-center">
              <div className="inline-block rounded-full bg-black/40 px-8 py-4 backdrop-blur-md">
                <h3 className="text-2xl font-semibold">
                  {colors.find((color) => color.id === selectedColor).name}
                </h3>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-center gap-8">
          {colors.map((color) => (
            <button
              key={color.id}
              onClick={() => setSelectedColor(color.id)}
              className={`relative cursor-pointer transition-all duration-300`}
            >
              <div
                className={`h-16 w-16 rounded-full border-4 ${color.colorClass} ${selectedColor === color.id ? "border-white" : "border-gray-600"}`}
              ></div>
            </button>
          ))}
        </div>

        <div className="mt-20 grid grid-cols-2 gap-8">
          {models.map((model, index) => (
            <div
              key={index}
              className="rounded-3xl border border-gray-800 bg-gradient-to-br from-gray-900 to-transparent p-8"
            >
              <div className="mb-4 text-4xl">📱</div>
              <h3 className="mb-3 text-2xl font-bold">{model.name}</h3>
              <p className="mb-4 text-gray-400">{model.screen}</p>

              <ul className="space-y-2 text-gray-300">
                <li>💾 {model.storage}</li>
                <li>🔋 {model.battery}</li>
                <li>⚖️ {model.weight}</li>
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <button className="mb-8 rounded-full bg-blue-700 
          px-12 py-4 text-lg font-medium text-white transition-all
           duration-300 hover:bg-blue-800 hover:scale-105 shadow-md shadow-blue-500/50 cursor-pointer">
            Compre agora á partir de R$ 9.950,00
          </button>
          <p className="text-gray-500">Ou em até 12x de R$ 774,92 sem juros</p>
        </div>
      </div>
    </section>
  );
}

export default Colors;
