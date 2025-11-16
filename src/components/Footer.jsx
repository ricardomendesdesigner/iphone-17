function Footer() {
  const sections = [
    {
      title: "Comprar e Saber Mais",
      links: [
        "iPhone 17 Pro",
        "iPhone 17 Pro Max",
        "Comparar Modelos",
        "Acessórios",
      ],
    },

    {
      title: "Especificações",
      links: ["Características técnicas", "Câmera", "Bateria", "Display"],
    },

    {
      title: "Suporte",
      links: ["Suporte ao iPhone", "AppleCare", "iOS 19", "Contato"],
    },

    {
      title: "Apple",
      links: ["Sobre a Apple", "Newsroom", "Privacidade", "Carreiras"],
    },
  ];

  const buttonLinks = ["Política de Privacidade", "Termos de Uso", "Vendas"];

  return (
    <footer className="border-t border-gray-800 bg-gray-900">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="mb-8 grid gap-8 md:grid-cols-4">
          {sections.map((section, index) => (
            <div key={index}>
              <h4 className="mb-4 font-semibold">{section.title}</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <a className="cursor-pointer hover:text-white" href="">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-gray-800 pt-6">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <p className="text-gray-300 text-md">Copyright &copy; 2025 Apple Inc. Todos os direitos reservados</p>
            <div className="flex gap-6 text-sm text-gray-400">
              {buttonLinks.map((buttonText, buttonIndex) => (
                <a
                  href="#"
                  key={buttonIndex}
                  className="cursor-pointer hover:text-white"
                >
                  {buttonText}
                </a>
              ))}
            </div>
          </div>
          <p className="mt-6 text-xs text-gray-500">
            Site criado para fins educacionais.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
