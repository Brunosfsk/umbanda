import { useState, useRef, useEffect, Suspense, useLayoutEffect } from "react";
import "./Gallery.css";

import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

function Gallery() {
  const [progress, setProgress] = useState(0);
  const galleryRef = useRef(null);

  useEffect(() => {
    const wrapper = document.querySelector(".wrapper");
    const boxes = gsap.utils.toArray(".card");
    const thumbnails = gsap.utils.toArray(
      "li",
      document.querySelector(".thumbnails")
    );
    let activeElement;
    let previousElement;
    let nextElement;

    const loop = horizontalLoop(boxes, {
      paused: true,
      speed: 0.5,
      draggable: true, // make it draggable
      center: true, // active element is the one in the center of the container rather than th left edge
      onChange: (element, index) => {
        // when the active element changes, this function gets called.
        //remove classes from elements that won't get called anytime soon.
        activeElement && activeElement.classList.remove("active");
        previousElement &&
          previousElement
            .querySelector("img")
            .classList.remove("previous-element");
        nextElement &&
          nextElement.querySelector("img").classList.remove("next-element");
        activeElement &&
          activeElement.querySelector("img").classList.remove("active-element");
        element.classList.add("active");
        activeElement = element;

        //define previous and next card elements
        if (index === 0) {
          previousElement = boxes[boxes.length - 1];
          nextElement = boxes[1];
        } else if (index === boxes.length - 1) {
          previousElement = boxes[index - 1];
          nextElement = boxes[boxes.length - boxes.length];
        } else {
          previousElement = boxes[index - 1];
          nextElement = boxes[index + 1];
        }

        //add classes to apply will-change through css
        previousElement.querySelector("img").classList.add("previous-element");
        nextElement.querySelector("img").classList.add("next-element");
        element.querySelector("img").classList.add("active-element");

        // animate active, previous and next elements
        gsap.to(activeElement.querySelector("img"), {
          opacity: 1,
          scale: 1,
          rotateY: 0,
          transformOrigin: "50% 50%",
          x: 0,
        });
        gsap.to(previousElement.querySelector("img"), {
          opacity: 0.7,
          scale: 0.9,
          transformOrigin: "50% 50%",
          rotateY: -45,
          x: "7vh",
        });
        gsap.to(nextElement.querySelector("img"), {
          opacity: 0.7,
          scale: 0.9,
          transformOrigin: "50% 50%",
          rotateY: 45,
          x: "-7vh",
        });
      },
    });

    boxes.forEach((box, i) =>
      box.addEventListener("click", () =>
        loop.toIndex(i, { duration: 0.8, ease: "power1.inOut" })
      )
    );

    // Buttons & thumbnails
    document
      .querySelector(".go-one")
      .addEventListener("click", () =>
        loop.toIndex(0, { duration: 0.4, ease: "power1.inOut" })
      );

    document
      .querySelector(".go-two")
      .addEventListener("click", () =>
        loop.toIndex(1, { duration: 0.4, ease: "power1.inOut" })
      );

    document
      .querySelector(".go-three")
      .addEventListener("click", () =>
        loop.toIndex(2, { duration: 0.4, ease: "power1.inOut" })
      );

    document
      .querySelector(".go-four")
      .addEventListener("click", () =>
        loop.toIndex(3, { duration: 0.4, ease: "power1.inOut" })
      );

    document
      .querySelector(".go-five")
      .addEventListener("click", () =>
        loop.toIndex(4, { duration: 0.4, ease: "power1.inOut" })
      );

    document
      .querySelector(".go-right")
      .addEventListener("click", () =>
        loop.next({ duration: 0.4, ease: "power1.inOut" })
      );
    document
      .querySelector(".go-left")
      .addEventListener("click", () =>
        loop.previous({ duration: 0.4, ease: "power1.inOut" })
      );

    // Thumbnails animation
    thumbnails.forEach(function (thumbnail, index) {
      gsap.set(thumbnail, {
        zIndex: 10 - index,
      });
    });

    let tl = gsap.timeline();
    thumbnails.forEach(function (thumbnail, index) {
      tl.to(
        thumbnail,
        {
          y: 240 - index * 60,
          rotation: 10 * index,
          ease: "power2.in",
        },
        "<"
      );
      tl.to(
        ".thumbnails",
        {
          height: 100,
        },
        "<"
      );
    });
    document
      .querySelector(".thumbnails")
      .addEventListener("mouseenter", () => tl.reverse());
    document
      .querySelector(".thumbnails")
      .addEventListener("mouseleave", () => tl.play());

    function horizontalLoop(items, config) {
      items = gsap.utils.toArray(items);
      config = config || {};
      let onChange = config.onChange,
        lastIndex = 0,
        tl = gsap.timeline({
          repeat: config.repeat,
          onUpdate:
            onChange &&
            function () {
              let i = tl.closestIndex();
              if (lastIndex !== i) {
                lastIndex = i;
                onChange(items[i], i);
              }
            },
          paused: config.paused,
          defaults: { ease: "none" },
          onReverseComplete: () =>
            tl.totalTime(tl.rawTime() + tl.duration() * 100),
        }),
        length = items.length,
        startX = items[0].offsetLeft,
        times = [],
        widths = [],
        spaceBefore = [],
        xPercents = [],
        curIndex = 0,
        indexIsDirty = false,
        center = config.center,
        pixelsPerSecond = (config.speed || 1) * 100,
        snap =
          config.snap === false ? (v) => v : gsap.utils.snap(config.snap || 1),
        timeOffset = 0,
        container =
          center === true
            ? items[0].parentNode
            : gsap.utils.toArray(center)[0] || items[0].parentNode,
        totalWidth,
        getTotalWidth = () =>
          items[length - 1].offsetLeft +
          (xPercents[length - 1] / 100) * widths[length - 1] -
          startX +
          spaceBefore[0] +
          items[length - 1].offsetWidth *
            gsap.getProperty(items[length - 1], "scaleX") +
          (parseFloat(config.paddingRight) || 0),
        populateWidths = () => {
          let b1 = container.getBoundingClientRect(),
            b2;
          items.forEach((el, i) => {
            widths[i] = parseFloat(gsap.getProperty(el, "width", "px"));
            xPercents[i] = snap(
              (parseFloat(gsap.getProperty(el, "x", "px")) / widths[i]) * 100 +
                gsap.getProperty(el, "xPercent")
            );
            b2 = el.getBoundingClientRect();
            spaceBefore[i] = b2.left - (i ? b1.right : b1.left);
            b1 = b2;
          });
          gsap.set(items, {
            xPercent: (i) => xPercents[i],
          });
          totalWidth = getTotalWidth();
        },
        timeWrap,
        populateOffsets = () => {
          timeOffset = center
            ? (tl.duration() * (container.offsetWidth / 2)) / totalWidth
            : 0;
          center &&
            times.forEach((t, i) => {
              times[i] = timeWrap(
                tl.labels["label" + i] +
                  (tl.duration() * widths[i]) / 2 / totalWidth -
                  timeOffset
              );
            });
        },
        getClosest = (values, value, wrap) => {
          let i = values.length,
            closest = 1e10,
            index = 0,
            d;
          while (i--) {
            d = Math.abs(values[i] - value);
            if (d > wrap / 2) {
              d = wrap - d;
            }
            if (d < closest) {
              closest = d;
              index = i;
            }
          }
          return index;
        },
        populateTimeline = () => {
          let i, item, curX, distanceToStart, distanceToLoop;
          tl.clear();
          for (i = 0; i < length; i++) {
            item = items[i];
            curX = (xPercents[i] / 100) * widths[i];
            distanceToStart = item.offsetLeft + curX - startX + spaceBefore[0];
            distanceToLoop =
              distanceToStart + widths[i] * gsap.getProperty(item, "scaleX");
            tl.to(
              item,
              {
                xPercent: snap(((curX - distanceToLoop) / widths[i]) * 100),
                duration: distanceToLoop / pixelsPerSecond,
              },
              0
            )
              .fromTo(
                item,
                {
                  xPercent: snap(
                    ((curX - distanceToLoop + totalWidth) / widths[i]) * 100
                  ),
                },
                {
                  xPercent: xPercents[i],
                  duration:
                    (curX - distanceToLoop + totalWidth - curX) /
                    pixelsPerSecond,
                  immediateRender: false,
                },
                distanceToLoop / pixelsPerSecond
              )
              .add("label" + i, distanceToStart / pixelsPerSecond);
            times[i] = distanceToStart / pixelsPerSecond;
          }
          timeWrap = gsap.utils.wrap(0, tl.duration());
        },
        refresh = (deep) => {
          let progress = tl.progress();
          tl.progress(0, true);
          populateWidths();
          deep && populateTimeline();
          populateOffsets();
          deep && tl.draggable
            ? tl.time(times[curIndex], true)
            : tl.progress(progress, true);
        },
        proxy;
      gsap.set(items, { x: 0 });
      populateWidths();
      populateTimeline();
      populateOffsets();
      window.addEventListener("resize", () => refresh(true));
      function toIndex(index, vars) {
        vars = vars || {};
        Math.abs(index - curIndex) > length / 2 &&
          (index += index > curIndex ? -length : length); // always go in the shortest direction
        let newIndex = gsap.utils.wrap(0, length, index),
          time = times[newIndex];
        if (time > tl.time() !== index > curIndex && index !== curIndex) {
          // if we're wrapping the timeline's playhead, make the proper adjustments
          time += tl.duration() * (index > curIndex ? 1 : -1);
        }
        if (time < 0 || time > tl.duration()) {
          vars.modifiers = { time: timeWrap };
        }
        curIndex = newIndex;
        vars.overwrite = true;
        gsap.killTweensOf(proxy);
        return vars.duration === 0
          ? tl.time(timeWrap(time))
          : tl.tweenTo(time, vars);
      }
      tl.toIndex = (index, vars) => toIndex(index, vars);
      tl.closestIndex = (setCurrent) => {
        let index = getClosest(times, tl.time(), tl.duration());
        if (setCurrent) {
          curIndex = index;
          indexIsDirty = false;
        }
        return index;
      };
      tl.current = () => (indexIsDirty ? tl.closestIndex(true) : curIndex);
      tl.next = (vars) => toIndex(tl.current() + 1, vars);
      tl.previous = (vars) => toIndex(tl.current() - 1, vars);
      tl.times = times;
      tl.progress(1, true).progress(0, true); // pre-render for performance
      if (config.reversed) {
        tl.vars.onReverseComplete();
        tl.reverse();
      }
      if (config.draggable && typeof Draggable === "function") {
        proxy = document.createElement("div");
        let wrap = gsap.utils.wrap(0, 1),
          ratio,
          startProgress,
          draggable,
          dragSnap,
          lastSnap,
          initChangeX,
          wasPlaying,
          align = () =>
            tl.progress(
              wrap(startProgress + (draggable.startX - draggable.x) * ratio)
            ),
          syncIndex = () => tl.closestIndex(true);
        typeof InertiaPlugin === "undefined" &&
          console.warn(
            "InertiaPlugin required for momentum-based scrolling and snapping. https://greensock.com/club"
          );
        draggable = Draggable.create(proxy, {
          trigger: items[0].parentNode,
          type: "x",
          onPressInit() {
            let x = this.x;
            gsap.killTweensOf(tl);
            wasPlaying = !tl.paused();
            tl.pause();
            startProgress = tl.progress();
            refresh();
            ratio = 1 / totalWidth;
            initChangeX = startProgress / -ratio - x;
            gsap.set(proxy, { x: startProgress / -ratio });
          },
          onDrag: align,
          onThrowUpdate: align,
          overshootTolerance: 0,
          inertia: true,
          snap(value) {
            if (Math.abs(startProgress / -ratio - this.x) < 10) {
              return lastSnap + initChangeX;
            }
            let time = -(value * ratio) * tl.duration(),
              wrappedTime = timeWrap(time),
              snapTime = times[getClosest(times, wrappedTime, tl.duration())],
              dif = snapTime - wrappedTime;
            Math.abs(dif) > tl.duration() / 2 &&
              (dif += dif < 0 ? tl.duration() : -tl.duration());
            lastSnap = (time + dif) / tl.duration() / -ratio;
            return lastSnap;
          },
          onRelease() {
            syncIndex();
            draggable.isThrowing && (indexIsDirty = true);
          },
          onThrowComplete: () => {
            syncIndex();
            wasPlaying && tl.play();
          },
        })[0];
        tl.draggable = draggable;
      }
      tl.closestIndex(true);
      lastIndex = curIndex;
      onChange && onChange(items[curIndex], curIndex);
      return tl;
    }
  });

  useGSAP(() => {}, { scope: galleryRef });

  return (
    <div className="page-grid" ref={galleryRef}>
      <div className="gallery">
        <div className="wrapper">
          <div className="card">
            <img className="card-img one" src="" alt="" />
          </div>
          <div className="card">
            <img className="card-img two" src="" alt="" />
          </div>
          <div className="card">
            <img className="card-img three" src="" alt="" />
          </div>
          <div className="card">
            <img className="card-img four" src="" alt="" />
          </div>
          <div className="card">
            <img className="card-img five" src="" alt="" />
          </div>
        </div>
        <ol className="thumbnails">
          <li className="go-one">
            <img className="card-thumbnail one" src="" alt="" />
          </li>
          <li className="go-two">
            <img className="card-thumbnail two" src="" alt="" />
          </li>
          <li className="go-three">
            <img className="card-thumbnail three" src="" alt="" />
          </li>
          <li className="go-four">
            <img className="card-thumbnail four" src="" alt="" />
          </li>
          <li className="go-five">
            <img className="card-thumbnail five" src="" alt="" />
          </li>
        </ol>
        <div className="go-left">
          P<br />r<br />e<br />v
        </div>
        <div className="go-right">
          N<br />e<br />x<br />t
        </div>
      </div>
    </div>
  );
}

export default Gallery;
