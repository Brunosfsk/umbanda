import React, { useRef, useEffect, useState, useMemo } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { degToRad } from "three/src/math/MathUtils.js";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  PerspectiveCamera,
  Environment,
  useGLTF,
  OrbitControls,
  StatsGl,
  useTexture,
  useVideoTexture,
  useHelper,
  Shadow,
  Sky as SkyImpl,
  Clouds,
  Cloud,
} from "@react-three/drei";

import gsap from "gsap";
import * as THREE from "three";
import { Model as Espadas } from "./obj/Espadas";
import { Model as Espada } from "./obj/Espada";
import { Model as Mundo } from "./obj/Mundo3";
import Lights from "./Lights";
import LightsR from "./LightsR";

let currentSegment = 0;
let cameraRef;
let worldPlayed = true;
let direction = 1;

export default function Scene({ progress, positions }) {
  const [state, setState] = useState(false);
  const swordRef = useRef(null);
  const swordsRef = useRef(null);
  const mundoRef = useRef(null);
  const light1Ref = useRef(null);
  cameraRef = useRef(null);

  useEffect(() => {
    cameraRef.current &&
      cameraRef.current.stated &&
      positions &&
      updateCamPos();
  }, [progress, cameraRef.current]);

  const segmentCount = 5;
  const segmentProgress = 1 / segmentCount;
  const updateCamPos = () => {
    let segmentIndex;
    let percentage = 0;

    segmentIndex = Math.floor(progress / segmentProgress);
    percentage = (progress % segmentProgress) / segmentProgress;

    let currentPosition = positions[segmentIndex] || positions[0];
    let nextPosition = positions[segmentIndex + 1] || positions[1];
    if (currentSegment != segmentIndex) {
      currentSegment = segmentIndex;
    }
    const [startX, startY, startZ] = currentPosition;
    const [endX, endY, endZ] = nextPosition;
    const x = startX + (endX - startX) * percentage;
    const y = startY + (endY - startY) * percentage;
    const z = startZ + (endZ - startZ) * percentage;

    gsap.to(cameraRef.current.position, {
      x,
      y,
      z,
      ease: "power1.out",
    });
  };
  useGSAP(() => {
    // swordRef.current.position.set(0.7, 0, 0);
    swordsRef.current.rotation.set(0.1, 0.2, Math.PI);
    cameraRef.current.stated = false;

    if (progress === 0) {
      positions &&
        gsap.to(cameraRef.current.position, {
          x: positions[0][0],
          y: positions[0][1],
          z: positions[0][2],
          duration: 2,
          ease: "power1.out",
        });
    } else {
      cameraRef.current.stated = true;
    }
    gsap.to(swordsRef.current.rotation, {
      x: degToRad(0),
      y: degToRad(0),
      z: degToRad(130),
      duration: 0.3,
      delay: 2,
    });
    gsap.to(swordRef.current.rotation, {
      x: degToRad(0),
      y: degToRad(0),
      z: degToRad(230),
      duration: 0.4,
      ease: "power1.out",
      delay: 2,
      onComplete: () => {
        setTimeout(() => {
          cameraRef.current.stated = true;
        }, 3);
      },
    });
    ScrollTrigger.refresh(true);
  });

  useFrame(() => {
    if (worldPlayed) {
      mundoRef.current.rotation.y += 0.001;
    }
  });
  return (
    <>
      <PerspectiveCamera
        ref={cameraRef}
        fov={25}
        near={1}
        far={10000}
        makeDefault
        position={[0, 2, 5]}
      ></PerspectiveCamera>
      <directionalLight
        ref={light1Ref}
        color={"#fff"}
        intensity={10}
        position={[0, 5, 10]}
        rotation={[180, 0, 90]}
      />
      <Espada ref={swordRef} />
      <Espadas ref={swordsRef} position={[0, 0, 8]} />
      <Mundo ref={mundoRef} position={[-10, -10.3, 30]} rotation={[0, 0, 0]} />
      <Clouds material={THREE.MeshBasicMaterial}>
        <Cloud segments={40} bounds={[10, 2, 2]} volume={10} color="white" />
        <Cloud seed={1} scale={2} volume={5} color="white" fade={100} />
      </Clouds>
      <Lights />
      <LightsR scale={[10, 10, 10]} />
      <Stairway position={[-10, -10, 18]} />
    </>
  );
}

function Stairway(props) {
  const steps = [];
  for (let i = 0; i < 20; i++) {
    steps.push(
      <mesh key={i} position={[0, i * 0.5, i * -1]}>
        <Cloud
          opacity={0.5}
          speed={0.4}
          width={10}
          depth={1.5}
          segments={20}
        />
        <boxGeometry args={[20, 0.5, 2]} />
        <meshStandardMaterial color="#8B4513" />
      </mesh>
    );
  }

  return (
    <group {...props}>
      {steps}
      <Cloud
        position={[0, 10, -20]}
        opacity={0.8}
        speed={0.2}
        width={20}
        depth={5}
        segments={40}
      />
    </group>
  );
}
