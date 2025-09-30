import { Suspense, useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router";
import "./App.css";

import { useGSAP } from "@gsap/react";
import { Canvas } from "@react-three/fiber";
import { gsap } from "gsap";
import { Draggable } from "gsap/Draggable";
import { InertiaPlugin } from "gsap/InertiaPlugin";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Logger from "./Logger";
import Scene from "./Scene";

import { Outlet } from "react-router";

gsap.registerPlugin(
  useGSAP,
  ScrollTrigger,
  ScrollToPlugin,
  Draggable,
  InertiaPlugin
);

let scrolling;

const menuDiffToggle = 50;
const maxTopMenuHide = 220;
// News
// let menuShowing = true;
let menuTimeout;
let menuOnTop = true;

let audioActivated = false;

function App() {
  const pages = ["", "contact"];

  const [menuShowing, setMenuShowingState] = useState(true);
  const [menuNotHide, setMenuNotHide] = useState(true);

  const setMenuShowing = (value) => {
    setMenuShowingState(value);
    setTimeout(() => {
      setMenuNotHide(value);
    }, 500);
  };
  const [menuScroll, setMenuScroll] = useState(0);
  const [progress, setProgress] = useState(0);
  const [positions, setPositions] = useState([]);

  let topBarTimeout;

  const mainRef = useRef(null);
  const soundRef = useRef(null);
  const menuBarRef = useRef(null);

  const sceneRef = useRef(null);

  const navbar = useRef(null);

  const location = useLocation();

  const allPos = [
    [
      [21, 1, 20],
      [21, 1, 20],
    ],
    [
      [0.1, 0.3, 3],
      [-5, -5, 30],
      [-10, -10, 50],
      [-10, -10, 50],
      [-10, -9.6, 35],
      [-10, -9.6, 35],
      [-10, -9.6, 35],
      [10, 0, 20],
      [10, 0, 20],
      [10, 0, 20],
      [-10, -10, 40],
      [-10, -10, 40],
    ],
  ];

  const setMenuOnTop = (onTop) => {
    if (menuOnTop == onTop || !menuBarRef.current) return;
    menuOnTop = onTop;
    if (menuOnTop) {
      menuBarRef.current && menuBarRef.current.classList.remove("bg-white/90");
      setTimeout(() => {
        if (!menuOnTop) return;
        showMenu();
      }, 500);
    } else {
      hideMenu();
      setTimeout(() => {
        if (menuOnTop) return;
        menuBarRef.current && menuBarRef.current.classList.add("bg-white/90");
      }, 500);
    }
  };
  const hideMenu = () => {
    if (menuOnTop || !menuShowing) return;
    setMenuShowing(false);
    menuBarRef.current && menuBarRef.current.classList.add("opacity-0");
    menuTimeout = setTimeout(() => {
      menuTimeout = undefined;
      if (menuOnTop) return;
      menuBarRef.current && menuBarRef.current.classList.add("hidden");
    }, 500);
  };
  const showMenu = () => {
    if (menuShowing) return;
    setMenuShowing(true);
    if (menuTimeout) {
      clearTimeout(menuTimeout);
      menuTimeout = undefined;
    }
    menuBarRef.current && menuBarRef.current.classList.remove("hidden");
    menuTimeout = setTimeout(() => {
      menuBarRef.current && menuBarRef.current.classList.remove("opacity-0");
      menuTimeout = undefined;
    }, 50);
  };

  // let audio;
  // let audios = [];
  // const audioFade = 2;
  // let currentAudioSec;
  let soundBtn;
  let audioInterval;
  useEffect(() => {
    let liElements;
    let liActive = 0;
    let header;

    // audioInterval = setInterval(() => {
    //   if (!audio) return;

    //   const audioSec = Math.floor(audio.currentTime);

    //   if (currentAudioSec != audioSec) {
    //     if (audio.duration - audio.currentTime <= audioFade) {
    //       console.log("FINALIZANDO");
    //       clearInterval(audioInterval);
    //       audioInterval = undefined;

    //       gsap.to(audio, {
    //         volume: 0,
    //         duration: audioFade - 1,
    //         onComplete: () => {
    //           gsap.to(audio, {
    //             volume: 1,
    //             duration: audioFade - 1,
    //             delay: 1,
    //             onComplete: () => {
    //               console.log("complete");
    //             },
    //           });
    //         },
    //       });
    //     }
    //     currentAudioSec = audioSec;
    //     console.log(audioSec);
    //   }
    // }, 500);

    const page = location.pathname.replace(/^\//, "");
    let pageIndex = pages.indexOf(page) + 1;

    const scrollY = window.scrollY || window.pageYOffset;
    if (scrolling) {
      // gsap.to(window, { duration: 0.5, scrollTo: scrollY === 0 ? 1 : 0 });

      // scrolling.scroll((scrolling.progress === 0 && 1) || 0);
      // scrolling.update((scrollY === 0 && 1) || 0);
      scrolling.scroll((scrollY === 0 && 1) || 0);
      setMenuScroll(scrollY);
    }

    const pos = allPos[pageIndex] || allPos[0];

    pos && setPositions(pos);

    const resolveTopBar = (li) => {
      if (li && navbar?.current) {
        const witdhDiff = li.offsetWidth * 0.3;
        const width = li.offsetWidth - witdhDiff;
        const left = li.offsetLeft + witdhDiff / 2;
        navbar.current.style.width = `${width}px`;
        navbar.current.style.left = `${left}px`;
      }
    };

    // const activateAudio = () => {
    //   if (!audios.length) {
    //     audios = document.querySelectorAll("audio");
    //     audio = audios[0];
    //   }

    //   document.removeEventListener("click", activateAudio);
    //   document.removeEventListener("touchstart", activateAudio);
    //   document.removeEventListener("visibilitychange", activateAudio);
    // };
    // document.addEventListener("click", activateAudio);
    // document.addEventListener("touchstart", activateAudio);
    // document.addEventListener("visibilitychange", activateAudio);
    // const toggleAudio = () => {
    //   console.log(`TOGGLE: ${audio.paused}`);
    //   if (audio.paused) {
    //     audio.play();
    //   } else {
    //     audio.pause();
    //   }
    //   toggleSoundBtn();
    // };

    // const toggleSoundBtn = () => {
    //   console.log(`PLAYED: ${audio.paused} : ${audio.played}`);
    //   if (audio.paused) {
    //     soundBtn.classList.remove("played");
    //   } else {
    //     soundBtn.classList.add("played");
    //   }
    // };

    let events = [];

    const addEvent = (el, event, fn) => {
      if (!el.addEventListener) return;
      // console.log(`ADD EVENT: ${event}`);
      events.push([el, event, fn]);
      el.addEventListener(event, fn);
    };
    if (mainRef.current && navbar.current) {
      header = mainRef.current.querySelector("#header");

      // audio = audio || mainRef.current.querySelector("audio");
      soundBtn = mainRef.current.querySelector("#sound");
      // addEvent(document, "visibilitychange", handleVisibility);
      // addEvent(audio, "play", toggleSoundBtn);
      // addEvent(audio, "pause", toggleSoundBtn);
      // console.log(soundBtn);
      // if (soundBtn) {
      //   addEvent(soundBtn, "click", () => {
      //     console.log("CLICKED");
      //     toggleAudio();
      //   });
      // }

      if (header) {
        addEvent(header, "mouseenter", () => {
          // showMenu();
        });
        addEvent(header, "mouseleave", () => {
          // hideMenu();
          resolveTopBar(liElements[liActive]);
        });
      }
      //   // Pega todos os <li> dentro da ul
      liElements = mainRef.current.querySelectorAll("#mainMenu ul li");

      liElements.forEach((li, index) => {
        li.dataset.ind = index;
        // Exemplo: adiciona evento de hover em cada <li>

        addEvent(li, "mouseenter", () => {
          resolveTopBar(li);
          // navbar.current.left = li.getBoundingClientRect().left;
          // Logger.debug(`Mouse sobre o item ${index + 1}:`, li.textContent);
          // Logger.debug(
          //   `DADOS: `,
          //   navbar.current.style.width,
          //   navbar.current.style.left
          // );
        });
        addEvent(li, "mouseleave", () => {
          // Logger.debug(`Mouse saiu do item ${index + 1}`);
          // resolveTopBar(liElements[liActive]);
        });

        li.querySelectorAll("a").forEach((anchor, index) => {
          // anchor.addEventListener("click", function (e) {
          // e.preventDefault();
          // liActive = index;
          // gsap.to(window, {
          //   duration: 1,
          //   scrollTo: { y: this.getAttribute("href") },
          //   ease: "power2.out",
          // });
          // });
        });
      });

      const active =
        mainRef.current.querySelector("#mainMenu ul li a.active") ||
        mainRef.current.querySelector("#mainMenu ul li a");
      liActive = active.parentNode.dataset.ind || 0;
      resolveTopBar(liElements[liActive]);
    }

    // =======
    return () => {
      events.forEach(([el, event, fn], index) => {
        // console.log(`RM EVENT: ${event}`);
        el.removeEventListener(event, fn);
      });
      events = [];
      if (audioInterval) clearInterval(audioInterval);
      // liElements &&
      //   liElements.forEach((li) => {
      //     li.replaceWith(li.cloneNode(true)); // remove os event listeners
      //   });
    };
  }, [location]);

  useGSAP(
    () => {
      let current = 0;

      let scrollL = 0;
      let scrollChange = 0;
      let menuIsShowing = true;

      scrolling = ScrollTrigger.create({
        start: 0,
        end: "max",
        scrub: true,
        onUpdate: (self) => {
          setProgress(self.progress);

          const scrollY = window.scrollY || window.pageYOffset;
          setMenuScroll(scrollY);

          if (scrollY > maxTopMenuHide) {
            if (scrollY > scrollL) {
              // Descendo
              if (scrollChange < 0) scrollChange = 0;
              if (menuIsShowing && ++scrollChange > menuDiffToggle) {
                menuIsShowing = false;
                setMenuShowing(menuIsShowing);
              }
            } else {
              // Subindo
              if (scrollChange > 0) scrollChange = 0;
              if (!menuIsShowing && --scrollChange < -menuDiffToggle) {
                menuIsShowing = true;
                setMenuShowing(menuIsShowing);
              }
            }
            scrollL = scrollY;
          } else {
            if (!menuIsShowing) {
              menuIsShowing = true;
              setMenuShowing(menuIsShowing);
            }
          }

          if (scrollY > maxTopMenuHide) {
            if (scrollY < current - menuDiffToggle) {
              current = scrollY;
            } else if (scrollY > current + menuDiffToggle) {
              current = scrollY;
            }
          }
        },
      });
    },
    { scope: mainRef }
  );

  return (
    <Suspense
      fallback={
        <div className="fixed inset-0 grid place-items-center text-white">
          <div role="status">
            <svg
              aria-hidden="true"
              className="w-8 h-8 text-gray-200 animate-spin dark:text-gray-600 fill-blue-600"
              viewBox="0 0 100 101"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z"
                fill="currentColor"
              />
              <path
                d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z"
                fill="currentFill"
              />
            </svg>
            <span className="sr-only">Loading...</span>
          </div>
        </div>
      }
    >
      <div ref={sceneRef} className="h-[100vh] w-[100vw] fixed z-1">
        <Canvas>
          <Scene progress={progress} positions={positions} />
        </Canvas>
      </div>
      <main ref={mainRef} className="relative max-w-[100vw] z-3">
        <header
          id="header"
          className={"fixed " + ((menuScroll > 100 && " md:p-1 ") || "md:p-10")}
        >
          <div
            ref={menuBarRef}
            className={
              "container mx-auto px-4 my-4 duration-500 ease-in-out rounded-lg transition-all " +
                ((menuScroll > 500 && " bg-white/90 ") || "") +
                ((menuScroll > 220 && !menuShowing && " opacity-0 ") || "") +
                (menuScroll > 220 && !menuNotHide && " hide ") || ""
            }
          >
            <nav className="relative">
              <div className="">
                <div className="relative flex h-16 items-center justify-between">
                  <div className="absolute inset-y-0 left-0 flex items-center sm:hidden">
                    <button
                      type="button"
                      command="--toggle"
                      commandfor="mobile-menu"
                      className="relative inline-flex items-center justify-center rounded-md p-2 text-gray-400 bg-white/30 hover:bg-white/5 hover:text-white focus:outline-2 focus:-outline-offset-1 focus:outline-indigo-200"
                    >
                      <span className="absolute -inset-0.5"></span>
                      <span className="sr-only">Open main menu</span>
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        data-slot="icon"
                        aria-hidden="true"
                        className="size-6 in-aria-expanded:hidden"
                      >
                        <path
                          d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        data-slot="icon"
                        aria-hidden="true"
                        className="size-6 not-in-aria-expanded:hidden"
                      >
                        <path
                          d="M6 18 18 6M6 6l12 12"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </button>
                  </div>
                  <div className="flex flex-1 items-center justify-center sm:items-stretch sm:justify-start">
                    <div
                      id="mainMenu"
                      className="relative hidden sm:ml-6 sm:block"
                    >
                      <ul className="flex space-x-4">
                        <li>
                          <NavLink tag={Link} to="/">
                            Início
                          </NavLink>
                        </li>
                        <li>
                          <NavLink tag={Link} to="/contact">
                            Contato
                          </NavLink>
                        </li>
                        <li>
                          <NavLink tag={Link} to="/calendar">
                            Calendário de Giras
                          </NavLink>
                        </li>
                        <li>
                          <NavLink tag={Link} to="/about">
                            Nossa História
                          </NavLink>
                        </li>
                        <li>
                          <NavLink tag={Link} to="/guard">
                            Guardiões
                          </NavLink>
                        </li>
                        <li>
                          <NavLink tag={Link} to="/gallery">
                            Galeria
                          </NavLink>
                        </li>
                        <li>
                          <NavLink tag={Link} to="/saints">
                            História dos Santos
                          </NavLink>
                        </li>
                        <li>
                          <NavLink tag={Link} to="/donations">
                            Doações
                          </NavLink>
                        </li>
                      </ul>
                      <div ref={navbar} className="navbar"></div>
                      {/* <div className="flex space-x-4">
                        <a
                          href="#"
                          aria-current="page"
                          className="rounded-md px-3 py-2 text-sm font-medium text-white"
                        >
                          Dashboard
                        </a>
                        <a
                          href="#"
                          className="rounded-md px-3 py-2 text-sm font-medium text-gray-300 hover:bg-white/5 hover:text-white"
                        >
                          Team
                        </a>
                        <a
                          href="#"
                          className="rounded-md px-3 py-2 text-sm font-medium text-gray-300 hover:bg-white/5 hover:text-white"
                        >
                          Projects
                        </a>
                        <a
                          href="#"
                          className="rounded-md px-3 py-2 text-sm font-medium text-gray-300 hover:bg-white/5 hover:text-white"
                        >
                          Calendar
                        </a>
                      </div> */}
                    </div>
                  </div>
                  <div className="absolute inset-y-0 right-0 flex items-center pr-2 sm:static sm:inset-auto sm:ml-6 sm:pr-0">
                    {/* <button
                      type="button"
                      className="relative rounded-full p-1 text-gray-400 focus:outline-2 focus:outline-offset-2 focus:outline-indigo-500"
                    >
                      <span className="absolute -inset-1.5"></span>
                      <span className="sr-only">View notifications</span>
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        data-slot="icon"
                        aria-hidden="true"
                        className="size-6"
                      >
                        <path
                          d="M14.857 17.082a23.848 23.848 0 0 0 5.454-1.31A8.967 8.967 0 0 1 18 9.75V9A6 6 0 0 0 6 9v.75a8.967 8.967 0 0 1-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 0 1-5.714 0m5.714 0a3 3 0 1 1-5.714 0"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </button> */}
                    {/* 
                    <el-dropdown className="relative ml-3">
                      <button className="relative flex rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500">
                        <span className="absolute -inset-1.5"></span>
                        <span className="sr-only">Open user menu</span>
                        <img
                          src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
                          alt=""
                          className="size-8 rounded-full bg-gray-800 outline -outline-offset-1 outline-white/10"
                        />
                      </button>

                      <el-menu
                        anchor="bottom end"
                        popover
                        className="w-48 origin-top-right rounded-md bg-white py-1 shadow-lg outline outline-black/5 transition transition-discrete [--anchor-gap:--spacing(2)] data-closed:scale-95 data-closed:transform data-closed:opacity-0 data-enter:duration-100 data-enter:ease-out data-leave:duration-75 data-leave:ease-in"
                      >
                        <a
                          href="#"
                          className="block px-4 py-2 text-sm text-gray-700 focus:bg-gray-100 focus:outline-hidden"
                        >
                          Your profile
                        </a>
                        <a
                          href="#"
                          className="block px-4 py-2 text-sm text-gray-700 focus:bg-gray-100 focus:outline-hidden"
                        >
                          Settings
                        </a>
                        <a
                          href="#"
                          className="block px-4 py-2 text-sm text-gray-700 focus:bg-gray-100 focus:outline-hidden"
                        >
                          Sign out
                        </a>
                      </el-menu>
                    </el-dropdown> */}
                  </div>
                </div>
              </div>
              <el-disclosure
                id="mobile-menu"
                hidden
                className="block sm:hidden bg-white/30"
              >
                <div className="space-y-1 px-2 pt-2 pb-3">
                  <NavLink
                    tag={Link}
                    to="/"
                    className="block rounded-md px-3 py-2 font-medium"
                  >
                    Início
                  </NavLink>

                  <NavLink
                    tag={Link}
                    to="/contact"
                    className="block rounded-md px-3 py-2 font-medium"
                  >
                    Contato
                  </NavLink>

                  <NavLink
                    tag={Link}
                    to="/calendar"
                    className="block rounded-md px-3 py-2 font-medium"
                  >
                    Calendário de Giras
                  </NavLink>

                  <NavLink
                    tag={Link}
                    to="/about"
                    className="block rounded-md px-3 py-2 font-medium"
                  >
                    Nossa História
                  </NavLink>

                  <NavLink
                    tag={Link}
                    to="/guard"
                    className="block rounded-md px-3 py-2 font-medium"
                  >
                    Guardiões
                  </NavLink>

                  <NavLink
                    tag={Link}
                    to="/gallery"
                    className="block rounded-md px-3 py-2 font-medium"
                  >
                    Galeria
                  </NavLink>

                  <NavLink
                    tag={Link}
                    to="/saints"
                    className="block rounded-md px-3 py-2 font-medium"
                  >
                    História dos Santos
                  </NavLink>

                  <NavLink
                    tag={Link}
                    to="/donations"
                    className="block rounded-md px-3 py-2 font-medium"
                  >
                    Doações
                  </NavLink>
                </div>
              </el-disclosure>
            </nav>
          </div>
        </header>

        <div className="w-100 flex items-center justify-end gap-1 mb-4 mr-4 fixed bottom-0 right-0 z-2">
          {/* <button
            ref={soundRef}
            id="sound"
            className="relative overflow-hidden w-10 h-10 rounded-full flex items-center justify-center text-gray-400 font-bold text-1x border-2 border-gray-400"
          >
            <div className="bar"></div>
            <div className="bar"></div>
            <div className="bar"></div>
            <div className="bar"></div>
            <div className="bar"></div>
            <div className="bar"></div>
            <div className="bar"></div>
            <div className="bar"></div>
            <div className="bar"></div>
            <div className="bar"></div>
          </button> */}
          {/* <audio src="/sound.mp3" autoPlay loop></audio>
          <audio src="/sound.mp3" autoPlay loop></audio> */}
          <a
            href="http://wa.me/18636142015"
            target="_blank"
            className="w-10 h-10 rounded-full flex items-center justify-center text-gray-400 font-bold text-1x text-sm "
          >
            <svg
              data-bbox="30 30 140 140"
              viewBox="0 0 200 200"
              xmlns="http://www.w3.org/2000/svg"
              data-type="color"
            >
              <g>
                <path
                  d="M132.7 112c-1.7-.9-10-4.9-11.5-5.4-1.6-.5-2.6-.9-3.8.9-1.1 1.8-4.4 5.4-5.3 6.6-1 1.1-1.9 1.2-3.7.4-1.7-.9-7.2-2.6-13.6-8.2-5.1-4.4-8.4-10-9.4-11.6-1-1.7-.1-2.6.8-3.4.8-.8 1.7-1.9 2.5-3 .9-1 1.1-1.7 1.7-2.8.5-1.1.3-2.1-.2-3s-3.8-9-5.2-12.4c-1.4-3.3-2.8-2.8-3.8-2.8s-2.1-.2-3.2-.2-3 .4-4.5 2.1c-1.6 1.7-5.9 5.8-5.9 13.9 0 8.2 6 16.2 6.8 17.3.9 1.1 11.6 18.5 28.8 25.3 17.2 6.7 17.2 4.5 20.2 4.2 3.1-.3 10-4 11.4-7.9 1.4-3.9 1.4-7.3 1-7.9-.3-.9-1.4-1.3-3.1-2.1z"
                  fill="#0dc143"
                  data-color="1"
                ></path>
                <path
                  d="M101.2 30c-37.9 0-68.7 30.5-68.7 68.2 0 12.9 3.6 24.9 9.9 35.2L30 170l38.1-12.1c9.9 5.4 21.1 8.5 33.2 8.5 37.9 0 68.7-30.5 68.7-68.2-.1-37.7-30.9-68.2-68.8-68.2zm0 125.5c-11.7 0-22.7-3.5-31.8-9.4l-22.1 7.1 7.2-21.3c-6.9-9.4-11-21.1-11-33.6 0-31.7 25.9-57.3 57.8-57.3S159 66.7 159 98.2c0 31.6-25.9 57.3-57.8 57.3z"
                  fill="#0dc143"
                  data-color="1"
                ></path>
              </g>
            </svg>
          </a>
        </div>
        <div className="min-h-[100vh] max-w-[100vw]">
          <Outlet />
        </div>

        <footer className="bg-white dark:bg-gray-900 relative z-20">
          <div className="container mx-auto w-full">
            <div className="grid grid-cols-2 gap-8 px-4 py-6 lg:py-8 md:grid-cols-3">
              <div>
                <h2 className="mb-6 text-sm font-semibold text-gray-900 uppercase dark:text-white">
                  Endereço
                </h2>
                <div className="text-gray-500 dark:text-gray-400 font-big">
                  <address className="mb-4 flex items-center justify-center md:justify-start">
                    <span className="me-3 [&>svg]:h-5 [&>svg]:w-5">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                      >
                        <path d="M11.47 3.84a.75.75 0 011.06 0l8.69 8.69a.75.75 0 101.06-1.06l-8.689-8.69a2.25 2.25 0 00-3.182 0l-8.69 8.69a.75.75 0 001.061 1.06l8.69-8.69z" />
                        <path d="M12 5.432l8.159 8.159c.03.03.06.058.091.086v6.198c0 1.035-.84 1.875-1.875 1.875H15a.75.75 0 01-.75-.75v-4.5a.75.75 0 00-.75-.75h-3a.75.75 0 00-.75.75V21a.75.75 0 01-.75.75H5.625a1.875 1.875 0 01-1.875-1.875v-6.198a2.29 2.29 0 00.091-.086L12 5.43z" />
                      </svg>
                    </span>
                    1531 Eloise Ct Poinciana - FL 34759
                  </address>
                </div>
              </div>
              <div>
                <h2 className="mb-6 text-sm font-semibold text-gray-900 uppercase dark:text-white">
                  Contato
                </h2>
                <div className="text-gray-500 dark:text-gray-400 font-big">
                  <address className="mb-4 flex items-center justify-center md:justify-start">
                    <span className="me-3 [&>svg]:h-5 [&>svg]:w-5">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                      >
                        <path
                          fillRule="evenodd"
                          d="M1.5 4.5a3 3 0 013-3h1.372c.86 0 1.61.586 1.819 1.42l1.105 4.423a1.875 1.875 0 01-.694 1.955l-1.293.97c-.135.101-.164.249-.126.352a11.285 11.285 0 006.697 6.697c.103.038.25.009.352-.126l.97-1.293a1.875 1.875 0 011.955-.694l4.423 1.105c.834.209 1.42.959 1.42 1.82V19.5a3 3 0 01-3 3h-2.25C8.552 22.5 1.5 15.448 1.5 6.75V4.5z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </span>
                    (863) 614-2015
                  </address>
                </div>
              </div>
              <div>
                <h2 className="mb-6 text-sm font-semibold text-gray-900 uppercase dark:text-white">
                  Horários
                </h2>
                <div className="text-gray-500 dark:text-gray-400 font-big">
                  <address className="mb-4 flex items-center justify-center md:justify-start">
                    <span className="me-3 [&>svg]:h-5 [&>svg]:w-5">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 375.084 375.084"
                        fill="currentColor"
                      >
                        <g strokeWidth="0"></g>
                        <g strokeLinecap="round" strokeLinejoin="round"></g>
                        <g>
                          <g>
                            <path d="M187.542,0C83.962,0,0,83.965,0,187.542c0,103.577,83.962,187.542,187.542,187.542 c103.577,0,187.542-83.965,187.542-187.542C375.083,83.965,291.113,0,187.542,0z M187.542,332.041 c-79.678,0-144.5-64.821-144.5-144.499s64.822-144.499,144.5-144.499c79.677,0,144.5,64.821,144.5,144.499 S267.219,332.041,187.542,332.041z"></path>
                            <path d="M176.418,109.261V69.316c0-5.17-3.233-9.223-7.362-9.223c-4.449,0-6.947,1.174-7.434,3.503 c-0.048,0.24-0.124,0.511-0.201,0.802c-0.315,1.081-0.751,1.919-1.291,2.489c-0.874,0.922-2.006,1.525-3.468,1.853 c-0.685,0.153-1.673,0.27-2.958,0.381c-3.495,0.276-6.236,3.246-6.236,6.762c0,3.747,3.966,6.569,9.217,6.569 c1.69,0,3.069,1.381,3.069,3.074v23.728c0,5.083,3.738,9.223,8.332,9.223S176.418,114.347,176.418,109.261z"></path>
                            <path d="M194.913,118.484h23.482c5.164,0,9.223-3.338,9.223-7.593c0-4.257-4.059-7.596-9.223-7.596h-8.911 c0.516-0.382,1.093-0.787,1.705-1.222l4.113-2.921c3.759-2.663,6.431-5.047,8.137-7.305c2.714-3.537,4.101-7.638,4.101-12.175 c0-5.902-1.976-10.749-5.878-14.405c-3.844-3.6-8.989-5.426-15.301-5.426c-8.19,0-14.024,3.186-17.327,9.464 c-0.916,1.747-1.622,3.78-2.083,6.062c-0.475,2.312,0.093,4.663,1.543,6.446c1.438,1.757,3.561,2.766,5.831,2.766 c4.236,0,7.814-2.528,8.325-5.879c0.181-1.255,0.421-1.931,0.589-2.267c0.42-0.874,1.183-1.76,3.608-1.76 c1.784,0,2.511,0.627,2.9,1.096c0.757,0.901,1.129,2.066,1.129,3.54c0,1.918-0.774,3.69-2.366,5.374 c-0.853,0.904-3.074,2.841-8.742,6.894c-5.979,4.267-9.719,8.32-11.353,12.217c-0.874,1.796-1.543,3.702-1.993,5.657 c-0.475,2.054,0,4.113,1.339,5.8C189.374,117.274,192.048,118.484,194.913,118.484z"></path>
                            <path d="M279.62,159.649c-2.096,2.018-3.669,4.275-4.738,6.888c-0.45,1.327-0.798,2.693-1.051,4.096 c-0.3,1.678,0.168,3.351,1.297,4.704c1.388,1.661,3.682,2.648,6.125,2.648c3.928,0,7.338-2.348,8.095-5.587 c0.174-0.727,0.438-1.321,0.805-1.813c0.21-0.297,0.78-1.066,2.858-1.066c1.64,0,2.306,0.511,2.654,0.892 c0.396,0.427,0.925,1.177,0.925,2.774c0,2.612-1.069,3.086-1.622,3.333c-0.216,0.099-0.889,0.345-2.485,0.516 c-3.579,0.381-6.275,3.363-6.275,6.923c0,3.549,2.816,6.524,6.552,6.905c1.537,0.163,2.39,0.402,2.81,0.583 c1.184,0.486,2.282,1.32,2.282,4.041c0,1.711-0.414,2.924-1.261,3.705c-0.925,0.858-1.939,1.261-3.183,1.261 c-2.654,0-3.531-1.045-4.035-2.065c-0.229-0.48-0.402-1.051-0.517-1.718c-0.54-3.05-3.951-5.188-8.293-5.188 c-2.384,0-4.569,1.032-6.022,2.846c-1.363,1.718-1.867,3.951-1.369,6.113c0.492,2.168,1.243,4.107,2.228,5.771 c3.453,5.795,9.53,8.743,18.045,8.743c6.869,0,12.207-2.03,15.864-6.022c3.579-3.928,5.387-8.545,5.387-13.728 c0-5.074-1.651-9.182-4.931-12.214c-0.168-0.159-0.348-0.312-0.51-0.453c0.114-0.129,0.228-0.252,0.342-0.381 c2.306-2.681,3.483-5.978,3.483-9.794c0-5.278-1.91-9.569-5.681-12.742c-3.615-3.05-8.347-4.6-14.058-4.6 c-3.021,0-5.65,0.381-7.824,1.15C283.294,156.933,281.331,158.095,279.62,159.649z"></path>
                            <path d="M189.737,274.636c-2.264,0-4.354,0.336-6.218,1.003c0.15-0.619,0.309-1.159,0.486-1.64c1.213-3.2,2.828-3.633,4.254-3.633 c1.514,0,2.093,0.559,2.423,1.039c0.181,0.276,0.31,0.528,0.394,0.757c1.183,3.098,6.182,3.435,8.277,3.435 c2.511,0,4.864-1.268,6.149-3.315c1.243-1.975,1.363-4.359,0.307-6.551c-0.997-2.084-2.408-3.921-4.198-5.465 c-3.44-2.966-8.025-4.473-13.609-4.473c-3.939,0-7.416,0.93-10.316,2.779c-2.816,1.796-5.122,4.197-6.857,7.128 c-1.925,3.297-3.233,7.41-3.885,12.244c-0.351,2.618-0.528,6.022-0.528,10.13c0,7.308,1.357,13.415,4.038,18.171 c3.696,6.509,9.494,9.8,17.231,9.8c7.089,0,12.463-2.27,15.97-6.768c3.326-4.258,5.014-9.235,5.014-14.79 c0-5.687-1.777-10.46-5.296-14.177C199.822,276.557,195.234,274.636,189.737,274.636z M190.77,300.18 c-1.514,1.994-4.57,1.904-6.366-0.216c-1.033-1.213-1.537-2.811-1.537-4.888c0-3.717,1.384-4.786,1.853-5.152 c0.805-0.637,1.678-0.925,2.747-0.925c1.309,0,2.3,0.444,3.209,1.429c0.943,1.033,1.42,2.696,1.42,4.937 C192.103,297.43,191.667,299.003,190.77,300.18z"></path>
                            <path d="M84.067,154.81c-6.026,0-11.019,2.087-14.844,6.188c-3.762,4.038-5.668,9.328-5.668,15.696 c0,6.29,1.966,11.241,5.854,14.709c3.786,3.374,8.196,5.086,13.108,5.086c2.294,0,4.372-0.337,6.224-1.003 c-0.132,0.559-0.273,1.057-0.433,1.483c-1.156,3.177-2.798,3.603-4.242,3.603c-1.438,0-1.973-0.48-2.147-0.637 c-0.264-0.252-0.471-0.516-0.633-0.828c-1.402-2.75-5.453-3.723-8.503-3.723c-2.489,0-4.828,1.284-6.095,3.35 c-1.258,2.061-1.327,4.528-0.177,6.78c1.12,2.203,2.693,4.077,4.699,5.554c3.645,2.703,7.815,4.084,12.388,4.084 c9.445,0,16.297-4.858,19.807-14.052c1.735-4.558,2.612-10.244,2.612-16.909c0-6.894-0.928-12.592-2.759-16.934 C99.839,159.109,93.204,154.81,84.067,154.81z M87.067,181.252c-0.742,0.492-1.504,0.724-2.318,0.724 c-2.465,0-3.198-0.895-3.435-1.186c-0.79-0.963-1.201-2.705-1.201-5.029c0-2.663,0.597-4.482,1.783-5.404 c0.708-0.559,1.538-0.817,2.6-0.817c1.471,0,2.48,0.441,3.272,1.438c0.928,1.156,1.402,2.876,1.402,5.102 C89.171,179.91,87.61,180.907,87.067,181.252z"></path>
                            <path d="M246.569,128.383l-66.362,49.29c-5.456,4.044-6.593,11.752-2.54,17.207c2.417,3.243,6.122,4.96,9.881,4.96 c0.429,0,0.847-0.156,1.279-0.204l60.036,81.341c1.207,1.64,3.068,2.498,4.96,2.498c1.261,0,2.546-0.385,3.645-1.195 c2.732-2.018,3.31-5.866,1.298-8.599l-58.985-79.905l61.453-45.649c5.452-4.044,6.587-11.749,2.534-17.204 C259.708,125.471,252.009,124.323,246.569,128.383z"></path>
                          </g>
                        </g>
                      </svg>
                    </span>
                    Toda sexta-feira às 8pm
                  </address>
                </div>
              </div>
            </div>
            <div className="px-4 py-6 bg-gray-100 dark:bg-gray-700 md:flex md:items-center md:justify-between">
              <span className="text-sm text-gray-500 dark:text-gray-300 sm:text-center">
                © 2023{" "}
                <a href="https://www.umbandaorlando.com/">Umbanda Orlando</a>.
                Todos os direitos reservados.
              </span>
              <div className="flex mt-4 sm:justify-center md:mt-0 space-x-5 rtl:space-x-reverse">
                <a
                  href="https://www.facebook.com/share/15HRMT71RQ/?mibextid=LQQJ4d"
                  target="_blank"
                  className="text-gray-400 hover:text-gray-900 dark:hover:text-white"
                >
                  <svg
                    className="w-4 h-4"
                    aria-hidden="true"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="currentColor"
                    viewBox="0 0 8 19"
                  >
                    <path
                      fillRule="evenodd"
                      d="M6.135 3H8V0H6.135a4.147 4.147 0 0 0-4.142 4.142V6H0v3h2v9.938h3V9h2.021l.592-3H5V3.591A.6.6 0 0 1 5.592 3h.543Z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span className="sr-only">Facebook page</span>
                </a>
                <a
                  href="https://www.instagram.com/secondsacredumbanda/"
                  target="_blank"
                  className="text-gray-400 hover:text-gray-900 dark:hover:text-white"
                >
                  <svg
                    className="w-4 h-4"
                    aria-hidden="true"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <g strokeWidth="0"></g>
                    <g strokeLinecap="round" strokeLinejoin="round"></g>
                    <g>
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M11.9962 0.0078125C8.73824 0.0078125 8.32971 0.021622 7.05019 0.080003C5.77333 0.138241 4.90129 0.341051 4.13824 0.637622C3.34938 0.944146 2.68038 1.35434 2.01343 2.02124C1.34652 2.68819 0.936333 3.35719 0.629809 4.14605C0.333238 4.9091 0.130429 5.78115 0.0721905 7.058C0.0138095 8.33753 0 8.74605 0 12.0041C0 15.262 0.0138095 15.6705 0.0721905 16.9501C0.130429 18.2269 0.333238 19.099 0.629809 19.862C0.936333 20.6509 1.34652 21.3199 2.01343 21.9868C2.68038 22.6537 3.34938 23.0639 4.13824 23.3705C4.90129 23.667 5.77333 23.8698 7.05019 23.9281C8.32971 23.9864 8.73824 24.0002 11.9962 24.0002C15.2542 24.0002 15.6627 23.9864 16.9422 23.9281C18.2191 23.8698 19.0911 23.667 19.8542 23.3705C20.643 23.0639 21.312 22.6537 21.979 21.9868C22.6459 21.3199 23.0561 20.6509 23.3627 19.862C23.6592 19.099 23.862 18.2269 23.9202 16.9501C23.9786 15.6705 23.9924 15.262 23.9924 12.0041C23.9924 8.74605 23.9786 8.33753 23.9202 7.058C23.862 5.78115 23.6592 4.9091 23.3627 4.14605C23.0561 3.35719 22.6459 2.68819 21.979 2.02124C21.312 1.35434 20.643 0.944146 19.8542 0.637622C19.0911 0.341051 18.2191 0.138241 16.9422 0.080003C15.6627 0.021622 15.2542 0.0078125 11.9962 0.0078125ZM7.99748 12.0041C7.99748 14.2125 9.78776 16.0028 11.9962 16.0028C14.2047 16.0028 15.995 14.2125 15.995 12.0041C15.995 9.79557 14.2047 8.00529 11.9962 8.00529C9.78776 8.00529 7.99748 9.79557 7.99748 12.0041ZM5.836 12.0041C5.836 8.60181 8.594 5.84381 11.9962 5.84381C15.3984 5.84381 18.1564 8.60181 18.1564 12.0041C18.1564 15.4062 15.3984 18.1642 11.9962 18.1642C8.594 18.1642 5.836 15.4062 5.836 12.0041ZM18.3998 7.03996C19.1949 7.03996 19.8394 6.39548 19.8394 5.60043C19.8394 4.80538 19.1949 4.16086 18.3998 4.16086C17.6048 4.16086 16.9603 4.80538 16.9603 5.60043C16.9603 6.39548 17.6048 7.03996 18.3998 7.03996Z"
                      ></path>
                    </g>
                  </svg>
                  <span className="sr-only">Instagram</span>
                </a>
              </div>
            </div>
          </div>
        </footer>
      </main>
    </Suspense>
  );
}

export default App;
