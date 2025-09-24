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
        <div className="absolute top-20 left-16 w-40 h-40 bg-white/12 rounded-full blur-3xl animate-pulse" style={{animationDuration: '8s'}}></div>
        <div className="absolute top-40 right-20 w-36 h-36 bg-white/15 rounded-full blur-3xl animate-pulse" style={{animationDuration: '10s', animationDelay: '2s'}}></div>
        <div className="absolute bottom-40 left-1/4 w-44 h-44 bg-white/10 rounded-full blur-3xl animate-pulse" style={{animationDuration: '12s', animationDelay: '4s'}}></div>
        <div className="absolute bottom-24 right-1/3 w-32 h-32 bg-white/18 rounded-full blur-3xl animate-pulse" style={{animationDuration: '9s', animationDelay: '1s'}}></div>
        <div className="absolute top-1/2 left-2/3 w-28 h-28 bg-white/16 rounded-full blur-3xl animate-pulse" style={{animationDuration: '11s', animationDelay: '3s'}}></div>
        <div className="absolute top-1/3 left-1/2 w-48 h-48 bg-white/14 rounded-full blur-3xl animate-pulse" style={{animationDuration: '7s', animationDelay: '1.5s'}}></div>
        <div className="absolute bottom-1/3 right-1/4 w-34 h-34 bg-white/13 rounded-full blur-3xl animate-pulse" style={{animationDuration: '13s', animationDelay: '2.5s'}}></div>
      </div>
      
      <section className="relative grid py-50 z-10" id="sec-1">
        <div className="container mx-auto px-4 my-8 text-xl">
          <h1 className="text-5xl font-extrabold leading-none tracking-tight md:text-5xl lg:text-6xl py-4 mb-20">
            <span>Guardiões</span>
          </h1>
          
          <div className="space-y-16">
            {/* Exú */}
            <div className="grid grid-cols-24 gap-4 items-center">
              <div className="col-span-12">
                <h2 className="text-4xl font-bold mb-6">
                  <span>Exú</span>
                </h2>
                <div className="space-y-4 text-justify leading-relaxed">
                  <p>
                    Exú é o guardião dos caminhos, o mensageiro entre os mundos espiritual e material. 
                    Ele é responsável por abrir e fechar os caminhos, proteger os terreiros e facilitar 
                    a comunicação com outros orixás.
                  </p>
                  <p>
                    Na Umbanda, Exú trabalha sempre para o bem, sendo um protetor incansável que 
                    atua na justiça divina. Ele desfaz demandas negativas, protege contra energias 
                    ruins e ajuda na resolução de problemas materiais e espirituais.
                  </p>
                  <p>
                    Contrariando preconceitos, Exú não é uma entidade maléfica. Ele é um trabalhador 
                    da luz que atua nos planos mais densos para nos proteger e orientar, sempre 
                    respeitando o livre arbítrio e as leis cósmicas.
                  </p>
                </div>
              </div>
              <div className="col-span-12 flex items-center justify-center">
                <div className="w-[70%] h-64 bg-gradient-to-br from-red-800 to-black rounded-lg shadow-lg flex items-center justify-center">
                  <h3 className="text-4xl font-bold text-white text-center">EXÚ</h3>
                </div>
              </div>
            </div>

            {/* Pombagira */}
            <div className="grid grid-cols-24 gap-4 items-center">
              <div className="col-span-12 text-center">
                <img
                  src="/img/guards/pombagira.jpg"
                  alt="Pombagira"
                  className="w-[70%] mx-auto shadow-lg rounded"
                />
              </div>
              <div className="col-span-12">
                <h2 className="text-4xl font-bold mb-6">
                  <span>Pombagira</span>
                </h2>
                <div className="space-y-4 text-justify leading-relaxed">
                  <p>
                    Pombagira é a guardiã feminina, companheira de trabalho de Exú. Ela atua 
                    especialmente nas questões relacionadas ao amor, relacionamentos, autoestima 
                    e empoderamento feminino.
                  </p>
                  <p>
                    Com sua energia forte e determinada, Pombagira ajuda as pessoas a se libertarem 
                    de relacionamentos tóxicos, a desenvolverem sua autoconfiança e a encontrarem 
                    o amor verdadeiro, sempre baseado no respeito mútuo.
                  </p>
                  <p>
                    Ela ensina sobre a importância da independência emocional e financeira, 
                    orientando principalmente as mulheres a reconhecerem seu valor e a não 
                    aceitarem menos do que merecem em suas vidas.
                  </p>
                </div>
              </div>
            </div>

            {/* Preto Velho */}
            <div className="grid grid-cols-24 gap-4 items-center">
              <div className="col-span-12">
                <h2 className="text-4xl font-bold mb-6">
                  <span>Preto Velho</span>
                </h2>
                <div className="space-y-4 text-justify leading-relaxed">
                  <p>
                    Os Pretos Velhos são espíritos de grande evolução que se manifestam como 
                    anciãos sábios, trazendo a experiência de vidas dedicadas ao trabalho e 
                    ao sofrimento, transformados em sabedoria e amor.
                  </p>
                  <p>
                    Com sua paciência infinita e palavras doces, eles oferecem conselhos, 
                    cura espiritual e emocional. São especialistas em descarregos, limpezas 
                    espirituais e em trazer paz para corações aflitos.
                  </p>
                  <p>
                    Fumando seus cachimbos sagrados, os Pretos Velhos trabalham com ervas, 
                    benzimentos e orações, sempre com muito amor e humildade, ensinando sobre 
                    a importância da fé, da paciência e da perseverança.
                  </p>
                </div>
              </div>
              <div className="col-span-12 flex items-center justify-center">
                <div className="w-[70%] h-64 bg-gradient-to-br from-amber-700 to-yellow-900 rounded-lg shadow-lg flex items-center justify-center">
                  <h3 className="text-4xl font-bold text-white text-center">PRETO VELHO</h3>
                </div>
              </div>
            </div>

            {/* Caboclo */}
            <div className="grid grid-cols-24 gap-4 items-center">
              <div className="col-span-12 flex items-center justify-center">
                <div className="w-[70%] h-64 bg-gradient-to-br from-green-700 to-emerald-900 rounded-lg shadow-lg flex items-center justify-center">
                  <h3 className="text-4xl font-bold text-white text-center">CABOCLO</h3>
                </div>
              </div>
              <div className="col-span-12">
                <h2 className="text-4xl font-bold mb-6">
                  <span>Caboclo</span>
                </h2>
                <div className="space-y-4 text-justify leading-relaxed">
                  <p>
                    Os Caboclos são espíritos guerreiros que representam a força da natureza 
                    e a sabedoria dos povos nativos. Eles trabalham com a energia das matas, 
                    dos rios e de todos os elementos naturais.
                  </p>
                  <p>
                    Com sua energia vibrante e determinada, os Caboclos ajudam na cura através 
                    de ervas medicinais, na proteção contra energias negativas e na orientação 
                    para questões práticas da vida.
                  </p>
                  <p>
                    Eles ensinam sobre coragem, determinação e conexão com a natureza. 
                    São excelentes para trabalhos de desobsessão, proteção e para dar 
                    força e ânimo àqueles que estão desanimados ou sem direção.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
