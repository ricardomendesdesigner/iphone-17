function Intro() {
  const specs = [
    { value: "6.3", label: "Display Super Retina XDR", color: "text-blue-600" },
    { value: "A18 Pro", label: "Chip mais rápido", color: "text-orange-500" },
    { value: "48MP", label: "Sistema de Câmera", color: "text-blue-600" },
    { value: "29h", label: "Bateria", color: "text-orange-500" },
  ];

  return (
    <section className="bg-black px-6 py-20">
      <div className="mx-auto max-w-5xl text-center">
        <h1 className="mb-6 text-6xl font-bold md:text-8xl">iPhone 17 Pro</h1>
        <p className="text-gradient mb-4 text-2xl font-bold md:text-4xl">
          Titânio. Tão forte. Tão leve. Tão Pro
        </p>
        <p className="mx-auto mb-10 max-w-3xl text-lg text-gray-300 md:text-xl">
          O design mais refinado que já criamos. Titânio de grau aeroespacial.
          Chip A18 Pro. Sistema de câmera Pro revolucionário.
        </p>
      </div>

      <div className="mb-16 flex flex-col items-center justify-center gap-4 md:flex-row">
        <button className="rounded-full bg-blue-600 px-8 py-4 text-lg font-medium text-white shadow-lg shadow-blue-500/50 transition-all duration-300 hover:scale-105 hover:bg-blue-700 cursor-pointer">
          Compre agora
        </button>
        <button className="border-2 border-white rounded-full hover:bg-white hover:text-black text-white px-8 py-4 text-lg font-medium transition-all duration-300 hover:scale-105 cursor-pointer">Saiba mais</button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mx-auto max-w-5xl">
        {specs.map((spec, index) => (
            <div key={index} className="bg-gray-900 rounded-2xl p-6 hover:bg-gray-800 transition-all duration-300 hover:scale-105 cursor-pointer">
                <p className={`text-3xl font-bold ${spec.color}`}>{spec.value}</p>
                <p>{spec.label}</p>
            </div>
        ))}
      </div>
    </section>
  );
}
export default Intro;
