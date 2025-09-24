import { useRef, useEffect } from "react";
import * as THREE from "three";

const NUM_LIGHTS = 5; // número de relâmpagos
const LIGHT_POSITIONS = [
  [5000, 8000, 5000],
  [15000, 10000, -5000],
  [30000, 12000, 8000],
  [40000, 15000, 10000],
  [-20000, 10000, -10000],
]; // posições dos flashes (você pode randomizar também)

export default function Lights() {
  const lightsRef = useRef([]);

  useEffect(() => {
    const intervals = [];

    const getLightningColor = () => {
      const hue = 0.55 + Math.random() * 0.1; // Azul claro
      const saturation = 0.2 + Math.random() * 0.2; // Pouco saturado
      const lightness = 0.8 + Math.random() * 0.2; // Bem claro
      const color = new THREE.Color();
      color.setHSL(hue, saturation, lightness);
      return color;
    };

    LIGHT_POSITIONS.forEach((pos, index) => {
      const flash = () => {
        const light = lightsRef.current[index];
        if (!light) return;

        light.intensity = Math.random() * 10000 + 10000; // Intensidade forte
        light.color = getLightningColor();

        setTimeout(() => {
          light.intensity = 0;
        }, Math.random() * 300 + 100);
      };

      //   const interval = setInterval(flash, Math.random() * 4000 + 1000);
      const interval = setInterval(flash, Math.random() * 15000 + 5000);
      intervals.push(interval);
    });

    return () => intervals.forEach(clearInterval);
  }, []);

  return (
    <>
      {LIGHT_POSITIONS.map((pos, i) => (
        <pointLight
          key={i}
          ref={(el) => (lightsRef.current[i] = el)}
          position={pos}
          intensity={0}
          distance={100000} // Alcança objetos muito distantes
          decay={1}
          castShadow
        />
      ))}
    </>
  );
}
