import { useRef, useEffect } from "react";

export default function Page() {
  const ref = useRef(null);

  useEffect(() => {
    if (ref.current) {
      ref.current.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  return (
    <>
      {/* Nuvens suaves */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-20 left-16 w-80 h-40 bg-white/15 rounded-full blur-3xl animate-pulse" style={{animationDuration: '3s'}}></div>
        <div className="absolute top-48 right-12 w-64 h-32 bg-white/12 rounded-full blur-3xl animate-pulse" style={{animationDuration: '4s', animationDelay: '1s'}}></div>
        <div className="absolute top-80 left-1/4 w-72 h-36 bg-white/10 rounded-full blur-3xl animate-pulse" style={{animationDuration: '3.5s', animationDelay: '2s'}}></div>
        <div className="absolute bottom-40 right-20 w-88 h-44 bg-white/18 rounded-full blur-3xl animate-pulse" style={{animationDuration: '4.5s', animationDelay: '0.5s'}}></div>
        <div className="absolute bottom-16 left-12 w-76 h-38 bg-white/14 rounded-full blur-3xl animate-pulse" style={{animationDuration: '3.8s', animationDelay: '3s'}}></div>
        <div className="absolute top-1/2 right-1/4 w-56 h-28 bg-white/16 rounded-full blur-3xl animate-pulse" style={{animationDuration: '3.2s', animationDelay: '1.5s'}}></div>
        <div className="absolute bottom-1/4 left-1/3 w-68 h-34 bg-white/13 rounded-full blur-3xl animate-pulse" style={{animationDuration: '4.2s', animationDelay: '2.5s'}}></div>
      </div>
      
      <section ref={ref} className="relative grid py-50 z-10" id="sec-1">
        <div className="container mx-auto px-4 my-8 text-xl">
          <h1 className="text-5xl font-extrabold leading-none tracking-tight md:text-5xl lg:text-6xl py-4 mb-20">
            <span>Calendário de Giras</span>
          </h1>

          <div className="space-y-12">
            {/* Introdução */}
            <div className="text-justify leading-relaxed space-y-4">
              <p>
                Confira nosso calendário de giras e trabalhos espirituais. Cada sessão é uma 
                oportunidade de conexão com os guias espirituais, cura e desenvolvimento 
                mediúnico. Venha participar e sentir a energia transformadora da Umbanda.
              </p>
              
              <p>
                <strong>Horário das Giras:</strong> Todas as quartas-feiras às 19h30 e sábados às 19h30.<br />
                <strong>Local:</strong> Casa de Umbanda Pai Benedito e Mãe Iemanjá
              </p>
            </div>

            {/* Calendário 2025 */}
            <div>
              <h2 className="text-4xl font-bold mb-8">
                <span>Programação 2025</span>
              </h2>

              <div className="space-y-12">
                {/* Abril 2025 */}
                <div>
                  <h3 className="text-3xl font-bold mb-6 text-center bg-gray-100 py-4 rounded-lg">
                    ABRIL 2025
                  </h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <div className="text-2xl font-bold text-center mb-2">02</div>
                      <p className="text-center">Exús/Pombagiras/Exús Mirins</p>
                    </div>
                    
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <div className="text-2xl font-bold text-center mb-2">09</div>
                      <p className="text-center">Pretos Velhos e Ciganos</p>
                    </div>
                    
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <div className="text-2xl font-bold text-center mb-2">16</div>
                      <p className="text-center">Caboclos e Boiadeiros</p>
                    </div>
                    
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <div className="text-2xl font-bold text-center mb-2">23</div>
                      <p className="text-center">Baianos e Marinheiros</p>
                    </div>
                    
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <div className="text-2xl font-bold text-center mb-2">30</div>
                      <p className="text-center">Malandros</p>
                    </div>
                  </div>
                </div>

                {/* Junho 2025 */}
                <div>
                  <h3 className="text-3xl font-bold mb-6 text-center bg-gray-100 py-4 rounded-lg">
                    JUNHO 2025
                  </h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <div className="text-2xl font-bold text-center mb-2">06</div>
                      <p className="text-center">Exús/Pombagiras/Exús Mirins</p>
                    </div>
                    
                    <div className="bg-yellow-100 p-4 rounded-lg border-2 border-yellow-400">
                      <div className="text-2xl font-bold text-center mb-2">13</div>
                      <p className="text-center font-bold">FESTA DE CIGANOS</p>
                      <p className="text-center text-sm mt-1">Evento Especial</p>
                    </div>
                    
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <div className="text-2xl font-bold text-center mb-2">20</div>
                      <p className="text-center">Caboclos e Boiadeiros</p>
                    </div>
                    
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <div className="text-2xl font-bold text-center mb-2">27</div>
                      <p className="text-center">Baianos e Marinheiros</p>
                    </div>
                  </div>
                </div>

                {/* Julho 2025 */}
                <div>
                  <h3 className="text-3xl font-bold mb-6 text-center bg-gray-100 py-4 rounded-lg">
                    JULHO 2025
                  </h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    <div className="bg-red-100 p-4 rounded-lg border-2 border-red-400">
                      <div className="text-2xl font-bold text-center mb-2">04</div>
                      <p className="text-center">Feriado (Independência)</p>
                      <p className="text-center text-sm mt-1">Não haverá gira</p>
                    </div>
                    
                    <div className="bg-yellow-100 p-4 rounded-lg border-2 border-yellow-400">
                      <div className="text-2xl font-bold text-center mb-2">11</div>
                      <p className="text-center font-bold text-sm">FESTA DOS GUARDIÕES DA ESQUERDA</p>
                      <p className="text-center text-xs mt-1">(Exús, Pombagiras, Exús e Pombagiras Mirins)</p>
                      <p className="text-center text-sm mt-1">Evento Especial</p>
                    </div>
                    
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <div className="text-2xl font-bold text-center mb-2">18</div>
                      <p className="text-center">Pretos Velhos e Ciganos</p>
                    </div>
                    
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <div className="text-2xl font-bold text-center mb-2">25</div>
                      <p className="text-center">Caboclos e Boiadeiros</p>
                    </div>
                  </div>
                </div>

                {/* Agosto 2025 */}
                <div>
                  <h3 className="text-3xl font-bold mb-6 text-center bg-gray-100 py-4 rounded-lg">
                    AGOSTO 2025
                  </h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <div className="text-2xl font-bold text-center mb-2">01</div>
                      <p className="text-center">Exús/Pombagiras/Exús Mirins</p>
                    </div>
                    
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <div className="text-2xl font-bold text-center mb-2">08</div>
                      <p className="text-center">Pretos Velhos e Ciganos</p>
                    </div>
                    
                    <div className="bg-red-100 p-4 rounded-lg border-2 border-red-400">
                      <div className="text-2xl font-bold text-center mb-2">15</div>
                      <p className="text-center">Não haverá atendimento</p>
                    </div>
                    
                    <div className="bg-red-100 p-4 rounded-lg border-2 border-red-400">
                      <div className="text-2xl font-bold text-center mb-2">22</div>
                      <p className="text-center">Não haverá atendimento</p>
                    </div>
                    
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <div className="text-2xl font-bold text-center mb-2">29</div>
                      <p className="text-center">Malandros</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Informações Importantes */}
            <div>
              <h2 className="text-4xl font-bold mb-8">
                <span>Informações Importantes</span>
              </h2>

              <div className="space-y-6">
                <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg p-6 shadow-sm">
                  <h3 className="text-2xl font-bold mb-4 text-gray-800">Orientações para Participação</h3>
                  <div className="space-y-3 text-lg text-gray-700">
                    <p><strong>Vestuário:</strong> Roupas brancas ou cores claras são recomendadas</p>
                    <p><strong>Chegada:</strong> Recomendamos chegar 15 minutos antes do início</p>
                    <p><strong>Primeira visita:</strong> Entre em contato conosco para orientações especiais</p>
                    <p><strong>Contribuição:</strong> Não é obrigatória, mas sempre bem-vinda</p>
                  </div>
                </div>

                <div className="text-justify leading-relaxed space-y-4">
                  <p>
                    <strong>Sobre as Giras:</strong> Cada tipo de gira tem suas características 
                    específicas. Os Pretos Velhos trazem sabedoria e cura, os Caboclos força 
                    e proteção, os Exús desobsessão e limpeza espiritual, e assim por diante.
                  </p>
                  
                  <p>
                    <strong>Eventos Especiais:</strong> As festas marcadas no calendário são 
                    celebrações especiais com rituais diferenciados e maior duração. 
                    Nesses dias, a programação pode se estender além do horário habitual.
                  </p>
                  
                  <p>
                    <strong>Alterações:</strong> O calendário pode sofrer alterações em caso 
                    de necessidades especiais ou datas comemorativas não previstas. 
                    Sempre confirme por telefone antes de sua visita.
                  </p>
                </div>
              </div>
            </div>

            {/* Mensagem Final */}
            <div className="text-center py-8">
              <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg p-8 shadow-sm">
                <p className="text-xl italic leading-relaxed text-gray-700">
                  "Venha participar de nossas giras e sentir a energia transformadora 
                  dos nossos guias espirituais."
                </p>
                <p className="text-lg mt-4 font-medium text-gray-800">
                  Todos são bem-vindos em nossa casa de caridade.
                </p>
                <p className="text-lg mt-2 text-gray-800">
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
