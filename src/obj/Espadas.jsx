import React, { useEffect, useRef } from "react";
import { useGLTF } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import { degToRad } from "three/src/math/MathUtils.js";
import gsap from "gsap";

export function Model(props) {
  const groupRef = useRef();
  const swordRef = useRef();
  const sword2Ref = useRef();

  const gltf = useGLTF("/bg/medieval_swords.glb");

  const { scene, nodes, materials } = gltf;
  useFrame(() => {});
  useEffect(() => {}, [scene]);

  return (
    <group dispose={null} ref={groupRef}>
      <group
        name="Sketchfab_model"
        rotation={[-Math.PI / 2, 0, 0]}
        scale={0.057}
      >
        <group
          name="4ef53ef4923b4dadbc477ada7d1ccff4fbx"
          rotation={[Math.PI / 2, 0, 0]}
          scale={0.01}
        >
          <mesh
            ref={swordRef}
            name="Type_XV_Type_Xv_Texture_0"
            castShadow
            receiveShadow
            geometry={nodes.Type_XV_Type_Xv_Texture_0.geometry}
            material={materials.Type_Xv_Texture}
            position={[-1739.794, 0, 0]}
            rotation={[-Math.PI / 2, 0, 0]}
            scale={[45.105, 45.105, 9.098]}
            {...props}
          />
        </group>
      </group>
    </group>
  );
}

useGLTF.preload("/bg/medieval_swords.glb");
