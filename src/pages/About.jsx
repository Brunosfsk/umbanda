import { useRef, useEffect } from "react";
import { Canvas } from "@react-three/fiber";
import CloudsBackground from "../components/CloudsBackground";

export default function Page() {
  const ref = useRef(null);

  useEffect(() => {
    if (ref.current) {
      ref.current.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  return (
    <>
      {/* Nuvens 3D com movimento usando o novo CloudsBackground */}
      <div className="fixed inset-0 pointer-events-none -z-10">
        <Canvas camera={{ position: [0, 0, 10], fov: 75 }}>
          <CloudsBackground intensity={0.9} opacity={0.45} color="#ffffff" />
        </Canvas>
      </div>

      <section ref={ref} className="relative grid py-50 z-10" id="sec-1">
        <div className="container mx-auto px-4 my-8 text-xl">
          <h1 className="text-5xl font-extrabold leading-none tracking-tight md:text-5xl lg:text-6xl py-4 mb-20">
            <span>Nossa História</span>
          </h1>

          <div className="space-y-20">
            {/* Primeiros Passos */}
            <div>
              <h2 className="text-4xl font-bold mb-8">
                <span>Primeiros Passos</span>
              </h2>

              <div className="text-justify leading-relaxed space-y-4">
                <p>
                  A história da Casa de Umbanda Pai Benedito e Mãe Iemanjá
                  começou com uma jovem chamada Luciana, que desde criança
                  demonstrava uma conexão especial com o mundo espiritual.
                  Nascida em uma família simples, ela sempre teve visões e
                  sonhos que a conectavam com entidades de luz.
                </p>

                <p>
                  Aos 12 anos, Luciana teve seu primeiro contato direto com Pai
                  Benedito, que se manifestou durante uma oração familiar. A
                  partir desse momento, sua jornada espiritual tomou um rumo
                  definitivo, guiada pela sabedoria e amor deste grande
                  protetor.
                </p>
              </div>
            </div>

            {/* Formação Espiritual */}
            <div>
              <h2 className="text-4xl font-bold mb-8">
                <span>Formação Espiritual</span>
              </h2>

              <div className="text-justify leading-relaxed space-y-4">
                <p>
                  Durante sua adolescência e juventude, Luciana dedicou-se
                  intensamente aos estudos espirituais. Frequentou diversos
                  terreiros, aprendeu com médiuns experientes e desenvolveu suas
                  habilidades mediúnicas sob a orientação de mestres
                  respeitados.
                </p>

                <p>
                  Foi neste período que Mãe Iemanjá se manifestou pela primeira
                  vez, trazendo mensagens de amor maternal e proteção. A conexão
                  com a Rainha do Mar fortaleceu ainda mais sua missão de servir
                  como ponte entre os mundos físico e espiritual.
                </p>
              </div>
            </div>

            {/* Jornada para os EUA */}
            <div>
              <h2 className="text-4xl font-bold mb-8">
                <span>Jornada para os Estados Unidos</span>
              </h2>

              <div className="text-justify leading-relaxed space-y-4">
                <p>
                  Em busca de novas oportunidades e seguindo orientações
                  espirituais, Luciana emigrou para os Estados Unidos. Mesmo
                  longe de sua terra natal, manteve viva a chama da Umbanda,
                  praticando discretamente e ajudando a comunidade brasileira
                  local com consultas e trabalhos espirituais.
                </p>

                <p>
                  Durante anos, ela trabalhou incansavelmente para
                  estabelecer-se no novo país, sempre com o apoio e orientação
                  de seus guias espirituais. Pai Benedito e Mãe Iemanjá nunca a
                  abandonaram, fortalecendo sua fé e determinação.
                </p>
              </div>
            </div>

            {/* Fundação da Casa Sagrada */}
            <div>
              <h2 className="text-4xl font-bold mb-8">
                <span>Fundação da Casa Sagrada</span>
              </h2>

              <div className="text-justify leading-relaxed space-y-4">
                <p>
                  Após anos de preparação e com a bênção de seus guias, Mãe
                  Luciana recebeu a orientação para fundar oficialmente a Casa
                  de Umbanda Pai Benedito e Mãe Iemanjá. O terreiro foi
                  estabelecido como um espaço sagrado de cura, caridade e
                  desenvolvimento espiritual.
                </p>

                <p>
                  Hoje, nossa casa serve como um farol de esperança para todos
                  aqueles que buscam orientação espiritual, cura e paz. Mantemos
                  vivas as tradições da Umbanda, sempre com amor, respeito e
                  dedicação aos nossos irmãos encarnados e desencarnados.
                </p>
              </div>
            </div>

            {/* Citação Inspiradora */}
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg p-8 shadow-sm border-l-4 border-blue-500">
              <blockquote className="text-2xl italic text-center text-gray-700">
                "A caridade é o maior dos ensinamentos. Através dela,
                encontramos o caminho da luz e da evolução espiritual."
              </blockquote>
              <cite className="block text-right mt-4 text-lg font-semibold text-gray-600">
                - Mãe Luciana
              </cite>
            </div>

            {/* Nossa Missão */}
            <div>
              <h2 className="text-4xl font-bold mb-8">
                <span>Nossa Missão</span>
              </h2>

              <div className="text-justify leading-relaxed space-y-4">
                <p>
                  Nossa missão é servir como instrumento de amor e caridade,
                  oferecendo orientação espiritual, cura e apoio a todos que nos
                  procuram. Trabalhamos incansavelmente para manter vivas as
                  tradições da Umbanda, sempre com respeito, humildade e
                  dedicação.
                </p>

                <p>
                  Acreditamos que através da fé, do amor e da caridade, podemos
                  transformar vidas e contribuir para um mundo mais justo e
                  fraterno. Nossa casa está sempre de portas abertas para
                  receber todos os filhos de fé.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
