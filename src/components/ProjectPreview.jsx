import React from "react";
import { Canvas } from "@react-three/fiber";

function RotatingBox() {
  return (
    <mesh rotation={[0.6, 0.6, 0]}>
      <boxGeometry args={[1.4, 1, 0.3]} />
      <meshStandardMaterial color={"#ff8cff"} metalness={0.6} roughness={0.4} />
    </mesh>
  );
}

export default function ProjectPreview() {
  return (
    <div className="preview-canvas" style={{ height: 160 }}>
      <Canvas camera={{ position: [0, 0, 3] }}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 5, 5]} />
        <RotatingBox />
      </Canvas>
    </div>
  );
}
