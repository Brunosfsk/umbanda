import { useEffect, useRef, useState } from "react";
import { Link, NavLink } from "react-router";
import "./App.css";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Gallery from "./obj/Gallery";

export default function Landing() {
  const [progress, setProgress] = useState(0);
  const mainRef = useRef(null);
  const sec2 = useRef(null);
  const sec3 = useRef(null);
  const sec4 = useRef(null);
  const saoJorge = useRef(null);
  const santaBarbara = useRef(null);
  const saoJorgeLink = useRef(null);
  const santaBarbaraLink = useRef(null);

  useEffect(() => {
    // =======
    return () => {};
  });

  useGSAP(
    () => {
      gsap
        .timeline({
          // paused: "true",
          scrollTrigger: {
            trigger: sec2.current,
            endTrigger: sec3.current,
            start: "top center",
            end: "bottom bottom",
            scrub: 2,
          },
        })
        .fromTo(
          santaBarbara.current,
          {
            xPercent: 100,
            yPercent: 100,
            opacity: 0,
          },
          { xPercent: 0, yPercent: 0, opacity: 1 }
        );

      const tl = gsap.timeline({
        paused: "true",
        scrollTrigger: {
          trigger: sec3.current,
          endTrigger: sec4.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 2,
          pin: sec3.current,
          // pin: true,
          // pinSpacing: false,
          preventOverlaps: true,
          // markers: true,
          // onUpdate: (self) => {
          //   Logger.debug("2", self.start, self.end);
          // },
        },
      });
      tl.to(document.body, { duration: 0.5 });
      tl.to(santaBarbara.current, {
        xPercent: 70,
        yPercent: -70,
        opacity: 0,
      });
      tl.fromTo(
        santaBarbaraLink.current,
        {
          // x: "80%",
          yPercent: 0,
          opacity: 1,
        },
        {
          // x: "80%",
          yPercent: -100,
          opacity: 0,
        },
        "<"
      );
      tl.to(document.body, { duration: 0.5 });
      tl.fromTo(
        saoJorge.current,
        {
          xPercent: -50,
          yPercent: 100,
          opacity: 0,
          duration: 1,
        },
        {
          xPercent: 0,
          yPercent: -20,
          opacity: 1,
        },
        "<"
      );
      tl.fromTo(
        saoJorgeLink.current,
        {
          // x: "80%",
          yPercent: 0,
          opacity: 0,
        },
        {
          yPercent: -100,
          opacity: 1,
        },
        "<"
      );
      tl.to(document.body, { duration: 1 });
      tl.to(saoJorge.current, {
        xPercent: 80,
        yPercent: -80,
        opacity: 0,
      });
      tl.to(
        saoJorgeLink.current,
        {
          yPercent: -100,
          opacity: 0,
        },
        "<"
      );
      tl.to(document.body, { duration: 1 });

      const pins = document.querySelectorAll(".pin-spacer");
      pins.forEach((pin) => {
        if (pin) pin.style.opacity = 0;
      });
      ScrollTrigger.addEventListener("refresh", () => {
        pins.forEach((pin) => {
          if (pin) pin.style.opacity = 1;
        });
      });
    },
    { scope: mainRef }
  );

  return (
    <div ref={mainRef}>
      <section className="relative grid h-[100vh]" id="sec-1">
        <div className="container mx-auto px-4 my-8 hero-inner flex items-center">
          <div className="flex items-center">
            <div className="logo-container w-50 p-4">
              <img src="/logo.png" className="logo" />
            </div>
            <div className="logo-content w-60 p-4 pr-0 border-l">
              Second Secred Umbanda Temple Mother Iansã and Father Ogum in
              Kissimmee
            </div>
          </div>
        </div>
      </section>

      <section
        className="relative h-[100vh] content-center"
        id="sec-2"
        ref={sec2}
      >
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-24 gap-4">
            <div className="col-span-10 col-start-14">
              {/* <div className="w-[50%] border-l-2 pl-4">Quem somos</div> */}
              <p className="text-left text-1xl font-semibold">
                Somos um Terreiro de Umbanda em Kissimmee. Com muito amor e
                respeito pela nossa religião e com o auxílio da espiritualidade,
                buscamos a prática da caridade. Que através de nosso trabalho a
                evolução esteja presente em nós.
              </p>
            </div>
            <div className="col-span-12 col-start-7 flex justify-center">
              <div className="self-center font-black ">
                <div className="text-4xl font-black p-10 pl-0">
                  Onde fé, esperança e caridade se encontram.
                </div>
                <div className="">
                  <NavLink className="border-degrade" tag={Link} to="/about">
                    Nossa história &rarr;
                  </NavLink>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        ref={sec3}
        className="relative h-[100vh] content-center"
        id="sec-3"
      >
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-24 gap-4 ">
            <div className="col-span-6 col-start-6">
              {/* <div className="w-[50%] border-l-2 pl-4">Quem somos</div> */}
              <p className="text-left text-1xl font-semibold">
                Iansã, sincretizada com Santa Bárbara e Ogum, sincretizado com
                São Jorge, são os padroeiros de nossa Casa Santa. Eles seguem
                nos dando força e abrindo os caminhos para que através do amor,
                continuemos a fazer a caridade.
              </p>
              <div className="mt-20">
                <div className="absolute" ref={santaBarbaraLink}>
                  <NavLink className="border-degrade" tag={Link} to="/saints">
                    Conheça Santa Bárbara &rarr;
                  </NavLink>
                </div>
                <div className="absolute" ref={saoJorgeLink}>
                  <NavLink
                    className="border-degrade"
                    tag={Link}
                    to="/saints#sao-jorge-sobre"
                  >
                    Conheça São Jorge &rarr;
                  </NavLink>
                </div>
              </div>
            </div>
            <div className="relative col-span-12 col-start-13">
              <img
                src="/img/santa-barbara.png"
                width="100%"
                className="degrade"
                style={{
                  position: "absolute",
                  left: 0,
                  top: 0,
                  opacity: 0,
                  transition: "all",
                }}
                ref={santaBarbara}
              />
              <img
                src="/img/sao-jorge.png"
                width="100%"
                className="degrade"
                style={{
                  position: "absolute",
                  left: 0,
                  top: 0,
                  opacity: 0,
                }}
                ref={saoJorge}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="relative h-[100vh] content-center z-2" id="sec-4">
        <div>
          <Gallery />
        </div>
      </section>
      <section
        className="relative h-[100vh] content-center"
        id="sec-5"
        ref={sec4}
      >
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-24 gap-4">
            <div className="col-span-12 text-center content-center text-shadow-lg">
              <div className="text-5xl mb-4">Conheça nossa casa</div>
              <div className="text-3xl  mb-4">Será uma honra te receber!</div>
              <div className="text-2xl font-semibold mb-4">Com amor,</div>
              <div className="text-4xl font-semibold dancing mb-4">
                Mãe Luciana de Iansã &<br />
                Pai Marcelo de Ogum
              </div>
            </div>
            <div className="relative col-span-12 col-start-13 ">
              <img
                src="https://static.wixstatic.com/media/0276ba_7628afebf9d242059985bc3fc098bcfc~mv2.jpg/v1/fill/w_490,h_507,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/0276ba_7628afebf9d242059985bc3fc098bcfc~mv2.jpg"
                width="100%"
                className="mask-b-from-50% mask-radial-[50%_50%] mask-radial-from-80%"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
