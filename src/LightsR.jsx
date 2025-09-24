import { useRef, useState, useEffect } from 'react';
import * as THREE from 'three';
import { Line } from '@react-three/drei';

// Função para criar um raio com zigue-zague
function gerarPontosDeRaio(start = [0, 10000, 0], end = [0, 0, 0], zigZags = 10) {
  const points = [];
  for (let i = 0; i <= zigZags; i++) {
    const t = i / zigZags;
    const x = THREE.MathUtils.lerp(start[0], end[0], t) + (Math.random() - 0.5) * 1000;
    const y = THREE.MathUtils.lerp(start[1], end[1], t) + (Math.random() - 0.5) * 500;
    const z = THREE.MathUtils.lerp(start[2], end[2], t) + (Math.random() - 0.5) * 1000;
    points.push(new THREE.Vector3(x, y, z));
  }
  return points;
}

function Raio({ position }) {
  const [pontos, setPontos] = useState(() => gerarPontosDeRaio(
    position,
    [position[0] + Math.random() * 500 - 250, 0, position[2] + Math.random() * 500 - 250]
  ));

  return (
    <Line
      points={pontos}
      color="lightblue"
      lineWidth={2}
      dashed={false}
      opacity={0.8}
      transparent
    />
  );
}

export default function RaiosVisiveis() {
  const [raios, setRaios] = useState([]);

  useEffect(() => {
    const gerarRaio = () => {
      const posX = Math.random() * 80000 - 40000;
      const posZ = Math.random() * 80000 - 40000;
      const novaPos = [posX, 10000, posZ];

      const id = Date.now(); // ou Date.now()
      setRaios((prev) => [...prev, { id, position: novaPos }]);

      setTimeout(() => {
        setRaios((prev) => prev.filter((r) => r.id !== id));
      }, 200); // Raio visível por 200ms
    };

    const intervalo = setInterval(() => {
      gerarRaio();
    }, Math.random() * 15000 + 5000); // Entre 5 e 20s

    return () => clearInterval(intervalo);
  }, []);

  return (
    <>
      {raios.map((raio) => (
        <Raio key={raio.id} position={raio.position} />
      ))}
    </>
  );
}