import { useRef, useEffect } from "react";

export default function Page() {
  const mainRef = useRef(null);

  useEffect(() => {
    // =======
    return () => {};
  });

  return (
    <>
      {/* Nuvens suaves */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div
          className="absolute top-16 left-20 w-48 h-32 bg-white/12 rounded-full blur-3xl animate-pulse"
          style={{ animationDuration: "8s" }}
        ></div>
        <div
          className="absolute top-32 right-16 w-40 h-28 bg-white/15 rounded-full blur-3xl animate-pulse"
          style={{ animationDuration: "10s", animationDelay: "2s" }}
        ></div>
        <div
          className="absolute bottom-32 left-1/4 w-56 h-36 bg-white/10 rounded-full blur-3xl animate-pulse"
          style={{ animationDuration: "12s", animationDelay: "4s" }}
        ></div>
        <div
          className="absolute bottom-20 right-1/3 w-44 h-30 bg-white/18 rounded-full blur-3xl animate-pulse"
          style={{ animationDuration: "9s", animationDelay: "1s" }}
        ></div>
        <div
          className="absolute top-1/2 left-1/2 w-36 h-24 bg-white/14 rounded-full blur-3xl animate-pulse"
          style={{ animationDuration: "11s", animationDelay: "3s" }}
        ></div>
        <div
          className="absolute top-1/3 left-3/4 w-52 h-34 bg-white/16 rounded-full blur-3xl animate-pulse"
          style={{ animationDuration: "7s", animationDelay: "1.5s" }}
        ></div>
        <div
          className="absolute bottom-1/4 right-1/5 w-38 h-26 bg-white/13 rounded-full blur-3xl animate-pulse"
          style={{ animationDuration: "13s", animationDelay: "2.5s" }}
        ></div>
      </div>

      <section className="relative grid py-50 z-10" id="sec-1">
        <div className="container mx-auto px-4 my-8 text-xl">
          <h1 className="text-5xl font-extrabold leading-none tracking-tight md:text-5xl lg:text-6xl py-4 mb-20">
            <span>Doações</span>
          </h1>

          <div className="space-y-12">
            {/* Introdução */}
            <div className="text-justify leading-relaxed space-y-4">
              <p>
                A Casa de Umbanda Pai Benedito e Mãe Iemanjá é mantida através
                da generosidade e solidariedade de seus filhos e simpatizantes.
                Suas contribuições são fundamentais para manter nosso terreiro
                funcionando e para que possamos continuar oferecendo nossos
                trabalhos espirituais à comunidade.
              </p>

              <p>
                Toda doação, independente do valor, é recebida com gratidão e
                carinho. Os recursos são utilizados para a manutenção do espaço
                sagrado, compra de materiais para os rituais, alimentação
                oferecida durante as giras e apoio às famílias necessitadas que
                frequentam nossa casa.
              </p>
            </div>

            {/* Formas de Contribuir */}
            <div>
              <h2 className="text-4xl font-bold mb-8">
                <span>Como Contribuir</span>
              </h2>

              <div className="space-y-8">
                {/* Doações Presenciais */}
                <div>
                  <h3 className="text-2xl font-bold mb-4">
                    Doações Presenciais
                  </h3>
                  <div className="text-justify leading-relaxed space-y-4">
                    <p>
                      Durante nossas giras e trabalhos espirituais, você pode
                      fazer sua contribuição diretamente no terreiro. Aceitamos
                      doações em dinheiro, alimentos não perecíveis, produtos de
                      limpeza e higiene, velas, flores e outros materiais
                      utilizados nos rituais.
                    </p>

                    <p>
                      <strong>Horários de funcionamento:</strong>
                      <br />
                      Quartas-feiras: 19h às 22h
                      <br />
                      Sábados: 19h às 23h
                      <br />
                      Domingos: 15h às 18h (Trabalhos especiais)
                    </p>
                  </div>
                </div>

                {/* Transferência Bancária */}
                <div>
                  <h3 className="text-2xl font-bold mb-4">
                    Transferência Bancária
                  </h3>
                  <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg p-6 shadow-sm">
                    <p className="text-lg mb-4">
                      <strong>
                        Em breve disponibilizaremos os dados bancários para
                        transferências.
                      </strong>
                    </p>
                    <p className="text-gray-600">
                      Estamos organizando uma conta específica para receber as
                      doações de forma mais organizada e transparente. Em breve
                      divulgaremos os dados bancários.
                    </p>
                  </div>
                </div>

                {/* PIX */}
                <div>
                  <h3 className="text-2xl font-bold mb-4">PIX</h3>
                  <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg p-6 shadow-sm">
                    <p className="text-lg mb-4">
                      <strong>
                        Em breve disponibilizaremos a chave PIX para doações.
                      </strong>
                    </p>
                    <p className="text-gray-600">
                      O PIX facilitará muito as contribuições, permitindo
                      doações rápidas e seguras. Aguarde que em breve
                      divulgaremos nossa chave PIX.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Áreas de Impacto */}
            <div>
              <h2 className="text-4xl font-bold mb-8">
                <span>Como Suas Doações Ajudam</span>
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <h3 className="text-xl font-bold">Manutenção do Terreiro</h3>
                  <p className="text-justify leading-relaxed">
                    Conservação do espaço sagrado, limpeza, energia elétrica,
                    água e pequenos reparos necessários para manter nosso
                    terreiro sempre acolhedor e em condições adequadas para os
                    trabalhos espirituais.
                  </p>
                </div>

                <div className="space-y-4">
                  <h3 className="text-xl font-bold">Materiais Ritualísticos</h3>
                  <p className="text-justify leading-relaxed">
                    Velas, incensos, flores, ervas, bebidas, charutos e demais
                    elementos necessários para a realização dos trabalhos
                    espirituais e oferendas aos orixás e entidades.
                  </p>
                </div>

                <div className="space-y-4">
                  <h3 className="text-xl font-bold">Alimentação Comunitária</h3>
                  <p className="text-justify leading-relaxed">
                    Preparação das refeições oferecidas durante as giras,
                    fortalecendo os laços de fraternidade e garantindo que
                    ninguém saia do terreiro com fome. A comida é sagrada e une
                    nossa comunidade.
                  </p>
                </div>

                <div className="space-y-4">
                  <h3 className="text-xl font-bold">Ações Sociais</h3>
                  <p className="text-justify leading-relaxed">
                    Apoio às famílias em situação de vulnerabilidade,
                    distribuição de cestas básicas, roupas e outros itens de
                    necessidade básica para nossa comunidade e pessoas que nos
                    procuram em momentos difíceis.
                  </p>
                </div>
              </div>
            </div>

            {/* Contato */}
            <div>
              <h2 className="text-4xl font-bold mb-8">
                <span>Contato</span>
              </h2>

              <div className="space-y-4 text-justify leading-relaxed">
                <p>
                  Para mais informações sobre doações ou para combinar a entrega
                  de donativos, entre em contato conosco:
                </p>

                <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg p-6 shadow-sm">
                  <p>
                    <strong>Telefone:</strong> (11) 99999-9999
                  </p>
                  <p>
                    <strong>WhatsApp:</strong> (11) 99999-9999
                  </p>
                  <p>
                    <strong>Endereço:</strong> [Endereço do terreiro]
                  </p>
                  <p>
                    <strong>Responsável:</strong> Mãe Luciana
                  </p>
                </div>
              </div>
            </div>

            {/* Mensagem Final */}
            <div className="text-center py-8">
              <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg p-8 shadow-sm">
                <p className="text-xl italic leading-relaxed">
                  "Quem dá aos pobres, empresta a Deus, e Ele lhe pagará o seu
                  benefício."
                </p>
                <p className="text-lg mt-4 font-medium">
                  Que Oxalá abençoe a todos que contribuem com nossa casa
                  espiritual.
                </p>
                <p className="text-lg mt-2">
                  <strong>Axé!</strong>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
