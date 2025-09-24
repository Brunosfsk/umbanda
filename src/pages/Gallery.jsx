import { useState, useRef, useEffect } from "react";
import { useGSAP } from "@gsap/react";

import { RowsPhotoAlbum } from "react-photo-album";
import "react-photo-album/rows.css";

import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

// import optional lightbox plugins
import Fullscreen from "yet-another-react-lightbox/plugins/fullscreen";
import Slideshow from "yet-another-react-lightbox/plugins/slideshow";
import Thumbnails from "yet-another-react-lightbox/plugins/thumbnails";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import "yet-another-react-lightbox/plugins/thumbnails.css";

import photos from "./photos";

export default function Page() {
  const [progress, setProgress] = useState(0);
  const mainRef = useRef(null);
  const [index, setIndex] = useState(-1);

  useEffect(() => {
    return () => {};
  });
  
  useGSAP(() => {}, { scope: mainRef });

  return (
    <>
      {/* Nuvens suaves */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-16 left-16 w-32 h-32 bg-white/12 rounded-full blur-3xl animate-pulse" style={{animationDuration: '6s'}}></div>
        <div className="absolute top-40 right-12 w-28 h-28 bg-white/15 rounded-full blur-3xl animate-pulse" style={{animationDuration: '7s', animationDelay: '1s'}}></div>
        <div className="absolute bottom-32 left-1/4 w-36 h-36 bg-white/10 rounded-full blur-3xl animate-pulse" style={{animationDuration: '8s', animationDelay: '2s'}}></div>
        <div className="absolute bottom-20 right-1/3 w-30 h-30 bg-white/18 rounded-full blur-3xl animate-pulse" style={{animationDuration: '6.5s', animationDelay: '0.5s'}}></div>
        <div className="absolute top-1/2 left-2/3 w-24 h-24 bg-white/16 rounded-full blur-3xl animate-pulse" style={{animationDuration: '7.5s', animationDelay: '1.5s'}}></div>
        <div className="absolute top-1/3 left-1/2 w-34 h-34 bg-white/14 rounded-full blur-3xl animate-pulse" style={{animationDuration: '6.8s', animationDelay: '0.8s'}}></div>
        <div className="absolute bottom-1/3 right-1/4 w-26 h-26 bg-white/13 rounded-full blur-3xl animate-pulse" style={{animationDuration: '7.2s', animationDelay: '1.2s'}}></div>
      </div>
      
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
      `}</style>
      
      <section className="relative grid py-50 z-10" id="sec-1">
        <div className="container mx-auto px-4 my-8 text-xl">
          <h1 className="text-5xl font-extrabold leading-none tracking-tight md:text-5xl lg:text-6xl py-4 mb-8">
            <span>Galeria</span>
          </h1>
          <p className="text-xl leading-relaxed mb-12">
            Confira algumas fotos de nossa Casa Santa e momentos especiais de nossa comunidade espiritual
          </p>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-20 bg-gray-50" ref={mainRef}>
        <div className="container mx-auto px-4">
          {/* Gallery Instructions */}
          <div className="bg-white rounded-xl shadow-lg p-8 mb-12">
            <div className="text-center">
              <h2 className="text-3xl font-bold text-gray-800 mb-4">
                Explore Nossa Galeria
              </h2>
              <p className="text-lg text-gray-600 mb-6 max-w-2xl mx-auto">
                Clique em qualquer foto para visualizá-la em tela cheia. Use os controles para navegar, 
                fazer zoom e ver miniaturas de todas as imagens.
              </p>
              <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-500">
                <div className="flex items-center">
                  <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-8.293l-3-3a1 1 0 00-1.414 0l-3 3a1 1 0 001.414 1.414L9 9.414V13a1 1 0 102 0V9.414l1.293 1.293a1 1 0 001.414-1.414z" clipRule="evenodd" />
                  </svg>
                  Clique para ampliar
                </div>
                <div className="flex items-center">
                  <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                  Navegue com as setas
                </div>
                <div className="flex items-center">
                  <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
                  </svg>
                  Veja miniaturas
                </div>
              </div>
            </div>
          </div>

          {/* Photo Album */}
          <div className="bg-white rounded-xl shadow-lg p-8">
            <RowsPhotoAlbum
              photos={photos}
              targetRowHeight={200}
              onClick={({ index }) => setIndex(index)}
              spacing={12}
              padding={0}
            />
          </div>

          {/* Lightbox */}
          <Lightbox
            slides={photos}
            open={index >= 0}
            index={index}
            close={() => setIndex(-1)}
            plugins={[Fullscreen, Slideshow, Thumbnails, Zoom]}
            carousel={{
              finite: false,
              preload: 2,
            }}
            thumbnails={{
              position: "bottom",
              width: 120,
              height: 80,
              border: 2,
              borderRadius: 8,
              padding: 4,
              gap: 16,
            }}
            zoom={{
              maxZoomPixelRatio: 3,
              zoomInMultiplier: 2,
              doubleTapDelay: 300,
              doubleClickDelay: 300,
              doubleClickMaxStops: 2,
              keyboardMoveDistance: 50,
              wheelZoomDistanceFactor: 100,
              pinchZoomDistanceFactor: 100,
            }}
            slideshow={{
              autoplay: false,
              delay: 3000,
            }}
          />
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg p-8 shadow-sm">
              <div className="flex items-center justify-center space-x-3 mb-6">
                <svg className="w-8 h-8 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                <h3 className="text-3xl md:text-4xl font-bold text-gray-800">
                  Faça Parte da Nossa Comunidade
                </h3>
              </div>
              <p className="text-xl text-gray-700 mb-8 leading-relaxed">
                Venha conhecer nossa Casa Santa pessoalmente e participar de nossos trabalhos espirituais. 
                Será uma honra recebê-lo em nossa família de fé.
              </p>
              <div className="bg-white/20 backdrop-blur-sm border border-white/30 rounded-lg p-6">
                <p className="text-lg text-gray-800 font-semibold mb-2">
                  Trabalhos todas as sextas-feiras às 20h
                </p>
                <p className="text-gray-700">
                  Venha com o coração aberto e receba as bênçãos dos nossos Guias
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
