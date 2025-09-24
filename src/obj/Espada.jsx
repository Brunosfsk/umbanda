import { useGLTF } from "@react-three/drei";
import { useEffect, useRef } from "react";

export function Model(props) {
  const { scene, nodes, materials } = useGLTF("/bg/espada1.glb");
  const swordGroup = useRef();
  const mesh1 = useRef();
  const mesh2 = useRef();
  const mesh3 = useRef();

  useEffect(() => {});

  return (
    <group
      dispose={null}
      ref={swordGroup}
      position={[0.7, 0, 0]}
      rotation={[0, 0, Math.PI]}
      scale={[0.1, 0.1, 0.02]}
      {...props}
    >
      <ambientLight intensity={10} />
      <directionalLight position={[-1, -1, -1]} />
      <mesh
        ref={mesh1}
        castShadow
        receiveShadow
        geometry={nodes.Cylinder.geometry}
        material={materials.Material}
        // position={[-0.054, 2.505, -0.002]}
        position={[-0.054, 0, -0.002]}
        rotation={[0, 0, -Math.PI]}
        scale={[0.784, 0.995, 0.336]}
      />
      <mesh
        ref={mesh2}
        castShadow
        receiveShadow
        geometry={nodes.Cube.geometry}
        material={materials["Material.002"]}
        // position={[-0.067, 0.994, -0.001]}
        position={[-0.067, -1.54, -0.001]}
        rotation={[-Math.PI, 0, -Math.PI]}
        scale={[-0.889, -0.038, -0.356]}
      />
      <mesh
        ref={mesh3}
        castShadow
        receiveShadow
        geometry={nodes.Plane001.geometry}
        material={materials["Material.003"]}
        // position={[-0.015, -0.002, -0.049]}
        position={[-0.015, -2.5, -0.049]}
        rotation={[-1.542, 1.57, 3.112]}
      />
    </group>
  );
}

useGLTF.preload("/bg/espada1.glb");
