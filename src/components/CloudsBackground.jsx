import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Clouds, Cloud } from "@react-three/drei";
import * as THREE from "three";

export default function CloudsBackground({
  intensity = 1.5,
  opacity = 0.8,
  color = "#ffffff"
}) {
  const cloudsRef = useRef();
  const cloud1Ref = useRef();
  const cloud2Ref = useRef();
  const cloud3Ref = useRef();

  // Animação mais dinâmica das nuvens
  useFrame((state) => {
    const time = state.clock.elapsedTime;
    
    // Movimento do grupo principal de nuvens
    if (cloudsRef.current) {
      cloudsRef.current.rotation.y = Math.sin(time * 0.15) * 0.3;
      cloudsRef.current.rotation.x = Math.sin(time * 0.08) * 0.1;
      cloudsRef.current.position.x = Math.sin(time * 0.12) * 2;
      cloudsRef.current.position.y = Math.cos(time * 0.09) * 1.5;
      cloudsRef.current.position.z = Math.sin(time * 0.06) * 0.8;
    }
    
    // Movimento individual das nuvens secundárias
    if (cloud1Ref.current) {
      cloud1Ref.current.rotation.z = Math.sin(time * 0.2) * 0.2;
      cloud1Ref.current.position.y = Math.sin(time * 0.18) * 1 + 2;
    }
    
    if (cloud2Ref.current) {
      cloud2Ref.current.rotation.y = Math.cos(time * 0.16) * 0.25;
      cloud2Ref.current.position.x = Math.cos(time * 0.14) * 1.5 - 6;
    }
    
    if (cloud3Ref.current) {
      cloud3Ref.current.rotation.x = Math.sin(time * 0.22) * 0.15;
      cloud3Ref.current.position.y = Math.cos(time * 0.11) * 1.2 + 4;
      cloud3Ref.current.position.z = Math.sin(time * 0.13) * 1 - 5;
    }
  });

  return (
    <>
      {/* Luz ambiente forte para garantir visibilidade */}
      <ambientLight intensity={2} color="#ffffff" />
      
      {/* Nuvens principais - versão com mais movimento */}
      <group ref={cloudsRef}>
        <Clouds material={THREE.MeshBasicMaterial}>
          {/* Nuvem principal grande e branca */}
          <Cloud 
            segments={20} 
            bounds={[15, 5, 5]} 
            volume={15} 
            color="#ffffff"
            opacity={1}
            position={[0, 0, 0]}
          />
        </Clouds>
      </group>
      
      {/* Nuvens secundárias com movimento individual */}
      <group ref={cloud1Ref}>
        <Clouds material={THREE.MeshBasicMaterial}>
          <Cloud 
            seed={1} 
            scale={1.5} 
            volume={8} 
            color="#ffffff" 
            opacity={0.9}
            position={[8, 2, -3]}
          />
        </Clouds>
      </group>
      
      <group ref={cloud2Ref}>
        <Clouds material={THREE.MeshBasicMaterial}>
          <Cloud 
            seed={2} 
            scale={1.2} 
            volume={6} 
            color="#ffffff"
            opacity={0.8}
            position={[-6, -1, -2]}
          />
        </Clouds>
      </group>
      
      <group ref={cloud3Ref}>
        <Clouds material={THREE.MeshBasicMaterial}>
          <Cloud 
            seed={3} 
            scale={1.8} 
            volume={10} 
            color="#ffffff"
            opacity={0.7}
            position={[0, 4, -5]}
          />
        </Clouds>
      </group>
    </>
  );
}
