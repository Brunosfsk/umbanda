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
        <div className="absolute top-12 left-12 w-32 h-80 bg-white/15 rounded-full blur-3xl animate-pulse" style={{animationDuration: '8s'}}></div>
        <div className="absolute top-40 right-8 w-28 h-72 bg-white/12 rounded-full blur-3xl animate-pulse" style={{animationDuration: '10s', animationDelay: '2s'}}></div>
        <div className="absolute bottom-40 left-1/5 w-36 h-88 bg-white/10 rounded-full blur-3xl animate-pulse" style={{animationDuration: '12s', animationDelay: '4s'}}></div>
        <div className="absolute bottom-16 right-1/4 w-30 h-76 bg-white/18 rounded-full blur-3xl animate-pulse" style={{animationDuration: '9s', animationDelay: '1s'}}></div>
        <div className="absolute top-2/3 left-2/3 w-24 h-64 bg-white/16 rounded-full blur-3xl animate-pulse" style={{animationDuration: '11s', animationDelay: '3s'}}></div>
        <div className="absolute top-1/4 left-1/2 w-34 h-84 bg-white/14 rounded-full blur-3xl animate-pulse" style={{animationDuration: '7s', animationDelay: '1.5s'}}></div>
        <div className="absolute bottom-1/3 right-1/3 w-26 h-68 bg-white/13 rounded-full blur-3xl animate-pulse" style={{animationDuration: '13s', animationDelay: '2.5s'}}></div>
      </div>
      
      <section className="relative grid py-50 z-10" id="sec-1">
        <div className="container mx-auto px-4 my-8 text-xl">
          <h1 className="text-5xl font-extrabold leading-none tracking-tight md:text-5xl lg:text-6xl py-4 mb-20">
            <span>História dos Santos</span>
          </h1>

          <div className="space-y-20">
            {/* Santa Bárbara */}
            <div>
              <h2 className="text-4xl font-bold mb-8">
                <span>Santa Bárbara</span>
              </h2>
              
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
                <div className="lg:col-span-1">
                  <img
                    src="/img/saints/santa-barbara.jpg"
                    alt="Santa Bárbara"
                    className="w-full max-w-sm mx-auto shadow-lg rounded"
                  />
                </div>
                
                <div className="lg:col-span-2 space-y-4 text-justify leading-relaxed">
                  <p>
                    Santa Bárbara nasceu na cidade de Nicomédia, na Ásia Menor (atual Turquia), 
                    no século III. Era filha de Dióscoro, um homem rico e influente, mas de 
                    temperamento violento e pagão.
                  </p>
                  
                  <p>
                    Devido à sua extraordinária beleza, seu pai a mantinha trancada em uma torre 
                    para protegê-la dos pretendentes. Durante esse período de reclusão, Bárbara 
                    teve tempo para contemplar a criação e chegou à conclusão de que deveria 
                    existir um único Deus criador de todas as coisas.
                  </p>
                  
                  <p>
                    Quando soube que alguns cristãos moravam secretamente na cidade, procurou-os 
                    e foi por eles instruída na fé cristã, recebendo o batismo às escondidas. 
                    Seu pai havia mandado construir uma casa de banhos com duas janelas, mas 
                    Bárbara mandou abrir uma terceira, em honra da Santíssima Trindade.
                  </p>
                  
                  <p>
                    Quando Dióscoro descobriu a conversão da filha, ficou furioso. Bárbara fugiu, 
                    mas foi capturada e entregue ao prefeito Martiniano, que a submeteu a terríveis 
                    torturas para fazê-la renunciar à fé cristã. Como ela se manteve firme, foi 
                    condenada à morte.
                  </p>
                  
                  <p>
                    No dia da execução, seu próprio pai foi o carrasco. Junto com ela foi martirizada 
                    também Juliana, uma cristã que havia se apresentado voluntariamente para 
                    acompanhar Bárbara na morte. Após a execução, Dióscoro foi atingido por um 
                    raio e morreu instantaneamente.
                  </p>
                  
                  <p>
                    Santa Bárbara é invocada contra raios, tempestades e morte súbita. É padroeira 
                    dos bombeiros, mineiros, artilheiros e de todos aqueles que trabalham com 
                    explosivos. Sua festa é celebrada no dia 4 de dezembro.
                  </p>
                </div>
              </div>

              <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg p-6 shadow-sm">
                <h3 className="text-2xl font-bold mb-4 text-gray-800">Oração a Santa Bárbara</h3>
                <p className="italic text-lg leading-relaxed text-gray-700">
                  "Santa Bárbara, virgem e mártir, que preferistes a morte à negação da fé, 
                  intercedei por nós junto a Deus. Protegei-nos dos raios e tempestades, 
                  das desgraças e da morte súbita. Concedei-nos a graça de permanecermos 
                  fiéis a Jesus Cristo até o fim de nossas vidas. Amém."
                </p>
              </div>
            </div>

            {/* São Jorge */}
            <div>
              <h2 className="text-4xl font-bold mb-8">
                <span>São Jorge</span>
              </h2>
              
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
                <div className="lg:col-span-2 space-y-4 text-justify leading-relaxed">
                  <p>
                    São Jorge nasceu na Capadócia (atual Turquia) no século III, filho de pais 
                    cristãos. Seu pai era oficial do exército romano e sua mãe era natural da 
                    Palestina. Após a morte do pai, Jorge mudou-se com a mãe para a Palestina.
                  </p>
                  
                  <p>
                    Seguindo os passos do pai, Jorge ingressou no exército romano e, devido à 
                    sua coragem e habilidade militar, rapidamente ascendeu na carreira, tornando-se 
                    oficial da guarda pessoal do imperador Diocleciano.
                  </p>
                  
                  <p>
                    Quando Diocleciano iniciou uma violenta perseguição aos cristãos, Jorge 
                    apresentou-se publicamente como cristão e protestou contra as injustiças 
                    cometidas contra os seguidores de Cristo. O imperador, surpreso com a 
                    atitude de um de seus melhores soldados, tentou dissuadi-lo oferecendo-lhe 
                    terras e dinheiro.
                  </p>
                  
                  <p>
                    Como Jorge manteve-se firme em sua fé, foi submetido a diversas torturas: 
                    foi açoitado, teve sal esfregado em suas feridas, foi colocado numa roda 
                    cheia de espadas que cortavam sua carne, e bebeu veneno, mas nada conseguiu 
                    matá-lo ou fazê-lo renunciar à sua fé.
                  </p>
                  
                  <p>
                    Finalmente, foi decapitado no dia 23 de abril de 303, em Nicomédia. Antes 
                    de morrer, pediu a Deus que protegesse todos aqueles que venerassem suas 
                    relíquias e invocassem seu nome.
                  </p>
                  
                  <p>
                    A devoção a São Jorge espalhou-se rapidamente pelo mundo cristão. A famosa 
                    lenda do dragão, embora não tenha base histórica, simboliza a vitória do 
                    bem sobre o mal, da fé sobre a incredulidade.
                  </p>
                </div>
                
                <div className="lg:col-span-1">
                  <img
                    src="/img/saints/sao-jorge.jpg"
                    alt="São Jorge"
                    className="w-full max-w-sm mx-auto shadow-lg rounded"
                  />
                </div>
              </div>

              <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg p-6 shadow-sm">
                <h3 className="text-2xl font-bold mb-4 text-gray-800">Oração a São Jorge</h3>
                <p className="italic text-lg leading-relaxed text-gray-700">
                  "Eu andarei vestido e armado com as armas de São Jorge, para que meus inimigos, 
                  tendo pés, não me alcancem; tendo mãos, não me peguem; tendo olhos, não me 
                  vejam; nem em pensamentos eles possam me fazer mal. Armas de fogo o meu corpo 
                  não alcançarão; facas e lanças se quebrem sem o meu corpo tocar; cordas e 
                  correntes se arrebentem sem o meu corpo amarrar. Jesus Cristo me proteja e 
                  me defenda com o poder de sua santa e divina graça. Virgem de Nazaré me cubra 
                  com seu manto sagrado e divino, protegendo-me em todas as minhas dores e 
                  aflições. E Deus, com sua divina misericórdia e grande poder, seja meu defensor 
                  contra as maldades e perseguições dos meus inimigos. Glorioso São Jorge, em 
                  nome de Deus, estenda-me o seu escudo e as suas poderosas armas, defendendo-me 
                  com a sua força e com a sua grandeza, e que debaixo das patas de seu fiel ginete 
                  meus inimigos fiquem humildes e submissos a vós. Assim seja com o poder de Deus, 
                  de Jesus e da falange do Divino Espírito Santo. São Jorge Rogai por nós."
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
