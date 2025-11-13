function Highlights() {
  const specs2 = [
    { value: "48MP", label: "Principal", labelP: "Sensor quad-pixel com foco automático", color: "text-blue-500" },
    { value: "12MP", label: "Ultra Wide", labelP: "Campo de visão 120° com modo noturno", color: "text-orange-500" },
    { value: "12MP", label: "Telefoto 5x", labelP: "Zoom óptico de 5x com estabilizaçao", color: "text-blue-500" },
  ];

  return (
    <section className="bg-black px-6 py-20" id="design">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-5xl font-bold">Design revulucionário</h2>
          <p className="text-xl text-gray-400">
            Cada detalhe foi pensado para criar uma melhor experiência.
          </p>
        </div>

        <div className="mb-16 grid grid-cols-2 gap-8">
          <div className="rounded-3xl bg-gray-900 p-8">
            <img
              className="mb-4 w-full rounded-2xl"
              src="../../public/img/titanium-design.jpg"
              alt="Iphone-titanium"
            />
            <h3 className="mb-2 text-3xl font-bold">Titanium Premium</h3>
            <p className="text-gray-300">
              Estrutura de Titânio de grau aeroespacial. O smartphone mais forte
              e leve.
            </p>
          </div>

          <div className="rounded-3xl bg-gray-900 p-8">
            <img
              className="mb-4 w-full rounded-2xl"
              src="../../public/img/ios-features.jpg"
              alt="ios 2025"
            />
            <h3 className="mb-2 text-3xl font-bold">iOS 26</h3>
            <p className="text-gray-300">
              O sistema operacional mais avançado do mundo com IA integrada.
            </p>
          </div>
        </div>

        <div className="mb-16 rounded-3xl bg-gray-900 p-12" id="performace">
          <h3 className="text-gradient mb-6 text-4xl font-bold">A18 Pro</h3>
          <p className="mb-6 text-gray-300">
            O chip mais poderoso em um smartphone.
          </p>
          <img
            className="mb-4 w-full rounded-2xl"
            src="../../public/img/chip-a18-pro.jpg"
            alt="Chop A18"
          />

          <ul className="space-y-3 text-gray-300">
            <li>CPU 20% mais rápida</li>
            <li>GPU 25% mais eficiente</li>
            <li>Neural Engine com 16 núcleos</li>
            <li>Ray tracing acelerado por hardware</li>
          </ul>
        </div>

        <div className="text-center">
            <h3 className="text-center text-3xl mb-6">Sistema de câmera Pro avançado</h3>
          <div className="mx-auto grid max-w-6xl grid-cols-2 items-center justify-center gap-6 md:grid-cols-3">
            {specs2.map((spec2, index) => (
              <div
                key={index}
                className="cursor-pointer rounded-2xl bg-gray-900 p-6 transition-all duration-300 hover:scale-105 hover:bg-gray-800"
              >
                <h3 className={`text-3xl font-bold mb-3 ${spec2.color}`}>
                  {spec2.value}
                </h3>
                <p>{spec2.label}</p>
                <p className="text-gray-400 text-sm">{spec2.labelP}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Highlights;
