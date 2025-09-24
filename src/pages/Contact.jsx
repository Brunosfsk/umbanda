import { useRef, useEffect } from "react";
import { Canvas } from "@react-three/fiber";
import { Clouds, Cloud } from "@react-three/drei";
import * as THREE from "three";

export default function Page() {
  const ref = useRef(null);

  useEffect(() => {
    if (ref.current) {
      ref.current.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  return (
    <>
      {/* Nuvens 3D como na página inicial */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <Canvas camera={{ position: [0, 0, 10], fov: 75 }}>
          <ambientLight intensity={0.8} />
          <directionalLight position={[10, 10, 5]} intensity={0.5} />
          <Clouds material={THREE.MeshBasicMaterial}>
            <Cloud segments={40} bounds={[10, 2, 2]} volume={10} color="white" opacity={0.4} />
            <Cloud seed={1} scale={2} volume={5} color="white" fade={100} opacity={0.35} />
            <Cloud seed={2} position={[5, -2, -5]} scale={1.5} volume={3} color="white" opacity={0.3} />
            <Cloud seed={3} position={[-3, 3, -3]} scale={1.2} volume={4} color="white" opacity={0.4} />
            <Cloud seed={4} position={[2, 4, -8]} scale={1.8} volume={6} color="white" opacity={0.25} />
            <Cloud seed={5} position={[-8, -1, 2]} scale={1.3} volume={4} color="white" opacity={0.3} />
          </Clouds>
        </Canvas>
      </div>

      <section ref={ref} className="relative grid py-50 z-10" id="sec-1">
        <div className="container mx-auto px-4 my-8 text-xl">
          <h1 className="text-5xl font-extrabold leading-none tracking-tight md:text-5xl lg:text-6xl py-4 mb-20">
            <span>Contato</span>
          </h1>

          <div className="space-y-12">
            {/* Introdução */}
            <div className="text-justify leading-relaxed space-y-4">
              <p>
                Estamos aqui para acolhê-lo e responder suas dúvidas. Nossa Casa de Umbanda 
                Pai Benedito e Mãe Iemanjá está sempre de portas abertas para receber aqueles 
                que buscam orientação espiritual, cura e paz.
              </p>
              
              <p>
                Venha conhecer nosso terreiro e nossa comunidade. Todos são bem-vindos, 
                independente de sua religião ou crença. O amor e a caridade não fazem distinção.
              </p>
            </div>

            {/* Informações de Contato */}
            <div>
              <h2 className="text-4xl font-bold mb-8">
                <span>Informações de Contato</span>
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Endereço */}
                <div className="space-y-4">
                  <div className="flex items-center space-x-3 mb-4">
                    <svg className="w-8 h-8 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <h3 className="text-2xl font-bold text-gray-700">Endereço</h3>
                  </div>
                  <div className="text-justify leading-relaxed">
                    <p>
                      <strong>Casa de Umbanda Pai Benedito e Mãe Iemanjá</strong><br />
                      [Endereço completo será disponibilizado em breve]<br />
                      [Cidade - Estado - CEP]
                    </p>
                    
                    <p className="mt-4">
                      <strong>Ponto de Referência:</strong><br />
                      [Informações de localização serão fornecidas por contato]
                    </p>
                  </div>
                </div>

                {/* Telefones */}
                <div className="space-y-4">
                  <div className="flex items-center space-x-3 mb-4">
                    <svg className="w-8 h-8 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    <h3 className="text-2xl font-bold text-gray-700">Telefones</h3>
                  </div>
                  <div className="text-justify leading-relaxed">
                    <p>
                      <strong>Mãe Luciana:</strong><br />
                      Telefone: (11) 99999-9999<br />
                      WhatsApp: (11) 99999-9999
                    </p>
                    
                    <p className="mt-4">
                      <strong>Horário de Atendimento:</strong><br />
                      Segunda a Sexta: 9h às 18h<br />
                      Sábados: 9h às 12h
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Horários de Funcionamento */}
            <div>
              <div className="flex items-center space-x-3 mb-8">
                <svg className="w-10 h-10 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <h2 className="text-4xl font-bold text-gray-700">
                  <span>Horários de Funcionamento</span>
                </h2>
              </div>

              <div className="space-y-6">
                <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg p-6 shadow-sm">
                  <div className="flex items-center space-x-3 mb-4">
                    <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <h3 className="text-2xl font-bold text-gray-800">Giras e Trabalhos Espirituais</h3>
                  </div>
                  <div className="space-y-2 text-lg">
                    <p><strong>Quartas-feiras:</strong> 19h às 22h - Gira de Preto Velho</p>
                    <p><strong>Sábados:</strong> 19h às 23h - Gira de Caboclo e Exú</p>
                    <p><strong>Domingos:</strong> 15h às 18h - Trabalhos especiais (conforme calendário)</p>
                  </div>
                </div>

                <div className="text-justify leading-relaxed space-y-4">
                  <p>
                    <strong>Importante:</strong> Recomendamos entrar em contato antes de sua primeira 
                    visita para receber orientações sobre vestuário adequado e procedimentos do terreiro.
                  </p>
                  
                  <p>
                    Em datas especiais e festividades dos orixás, os horários podem ser alterados. 
                    Consulte nosso calendário de giras ou entre em contato para confirmar.
                  </p>
                </div>
              </div>
            </div>

            {/* Como Chegar */}
            <div>
              <h2 className="text-4xl font-bold mb-8">
                <span>Como Chegar</span>
              </h2>

              <div className="space-y-4 text-justify leading-relaxed">
                <p>
                  <strong>Transporte Público:</strong><br />
                  [Informações sobre linhas de ônibus e estações de metrô próximas 
                  serão disponibilizadas em breve]
                </p>

                <p>
                  <strong>De Carro:</strong><br />
                  [Orientações para acesso de veículo e estacionamento serão 
                  fornecidas por contato telefônico]
                </p>

                <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg p-4 shadow-sm">
                  <div className="flex items-start space-x-3">
                    <svg className="w-5 h-5 text-gray-600 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                    </svg>
                    <div>
                      <p className="text-lg text-gray-700 leading-relaxed">
                        <strong className="text-gray-800">Dica:</strong> Para facilitar sua chegada, entre em contato conosco 
                        e forneceremos orientações detalhadas sobre a melhor rota a partir 
                        de sua localização.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Primeira Visita */}
            <div>
              <h2 className="text-4xl font-bold mb-8">
                <span>Primeira Visita</span>
              </h2>

              <div className="space-y-4 text-justify leading-relaxed">
                <p>
                  Se esta é sua primeira visita ao nosso terreiro, algumas orientações 
                  importantes para que você se sinta acolhido e respeitoso ao ambiente sagrado:
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-xl font-bold mb-3">Vestuário Adequado</h3>
                    <ul className="space-y-2">
                      <li>• Roupas brancas ou cores claras</li>
                      <li>• Evitar roupas muito justas ou decotadas</li>
                      <li>• Calçados fechados ou sandálias simples</li>
                      <li>• Evitar objetos de metal em excesso</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold mb-3">Comportamento no Terreiro</h3>
                    <ul className="space-y-2">
                      <li>• Manter silêncio durante os trabalhos</li>
                      <li>• Não fotografar sem autorização</li>
                      <li>• Respeitar o espaço sagrado</li>
                      <li>• Seguir as orientações dos dirigentes</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Mensagem Final */}
            <div className="text-center py-8">
              <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg p-6 shadow-sm">
                <div className="flex items-center space-x-3 mb-4">
                  <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                  <h3 className="text-2xl font-bold text-gray-800">Mensagem Final</h3>
                </div>
                <div className="space-y-4 text-lg text-gray-700">
                  <p>
                    Nosso terreiro é um espaço sagrado de acolhimento, cura e crescimento espiritual. 
                    Venha com o coração aberto e encontre a paz que sua alma busca.
                  </p>
                  <p>
                    Que os Orixás iluminem seu caminho e que você encontre aqui o que precisa 
                    para sua jornada espiritual.
                  </p>
                  <p className="text-xl font-semibold text-gray-800">
                    Axé!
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
