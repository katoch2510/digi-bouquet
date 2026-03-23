import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Billboard, useTexture, Float, Stars } from '@react-three/drei';
import * as THREE from 'three';

function Flower3D({ position, seed, image, color, isMobile }) {
   // Legacy links don't have .image defined, map based on color:
   let safeImage = image;
   if (!safeImage) {
      if (color === 'yellow') safeImage = '/flowers/sunflower.png';
      else if (color === 'purple' || color === 'blue') safeImage = '/flowers/blue_orchid.png';
      else if (color === 'white') safeImage = '/flowers/white_lily.png';
      else safeImage = '/flowers/red_rose.png';
   }
   
   const texture = useTexture(safeImage);
   
   return (
     <Float speed={isMobile ? 1 : 2 + seed} rotationIntensity={isMobile ? 0.2 : 0.5} floatIntensity={isMobile ? 0.2 : 0.5} position={position}>
       <Billboard follow={true} lockX={false} lockY={false} lockZ={false}>
         <mesh>
           <planeGeometry args={[isMobile ? 2.0 : 2.8, isMobile ? 2.0 : 2.8]} />
           <meshBasicMaterial map={texture} transparent={true} depthWrite={false} side={THREE.DoubleSide} alphaTest={0.01} />
         </mesh>
       </Billboard>
     </Float>
   );
}

export default function ThreeBouquetViewer({ bouquet, isSharePage = false }) {
   const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
   
   const getColorHex = (color) => {
      switch(color) {
         case 'pink': return '#ff00ff';
         case 'purple': return '#b026ff';
         case 'yellow': return '#facc15';
         default: return '#3b82f6';
      }
   };

   // Generate positions in a sphere-like bouquet arrangement using golden spiral
   const flowers = useMemo(() => {
      if (!bouquet || bouquet.length === 0) return [];
      
      return bouquet.map((item, i) => {
         const fraction = (i + 0.5) / bouquet.length; // 0 to 1
         const phi = Math.acos(1 - fraction); // distributing only over the top hemisphere
         const golden_ratio = (1 + Math.sqrt(5)) / 2;
         const theta = 2 * Math.PI * i / golden_ratio;
         
         const r = Math.min(2.0, 1.2 + bouquet.length * 0.1); 
         
         const x = r * Math.sin(phi) * Math.cos(theta);
         const y = (r * Math.cos(phi) * 0.8) + 1.2; // flatten dome and hoist up to cradle wrap
         const z = r * Math.sin(phi) * Math.sin(theta);
         
         return {
            ...item,
            position: [x, y, z],
            seed: i
         };
      });
   }, [bouquet]);

   return (
     <div className="w-full h-full absolute inset-0 overflow-hidden" style={{ touchAction: 'none' }}>
       <Canvas camera={{ position: [0, 1.5, isSharePage ? 8.5 : 10], fov: 45 }} gl={{ antialias: !isMobile, alpha: true, powerPreference: isMobile ? 'low-power' : 'high-performance' }}>
          <ambientLight intensity={0.7} />
          <pointLight position={[10, 10, 10]} intensity={isMobile ? 1 : 2} />
          
          <OrbitControls 
            target={[0, 0.8, 0]}
            enablePan={false} 
            enableZoom={!isSharePage} 
            minDistance={4} 
            maxDistance={15}
            autoRotate={!isMobile}
            autoRotateSpeed={isMobile ? 0 : 1.0}
            maxPolarAngle={Math.PI / 1.5}
          />
          
          <group position={[0, 0.7, 0]}>
             {/* Top Flared Paper */}
             <mesh position={[0, -0.4, 0]}>
                <cylinderGeometry args={[1.8, 0.4, 1.8, 32, 1, true]} />
                <meshStandardMaterial color="#1f1f1f" side={THREE.DoubleSide} roughness={0.9} />
             </mesh>
             
             {/* Bottom Handle */}
             <mesh position={[0, -1.9, 0]}>
                <cylinderGeometry args={[0.4, 0.35, 1.5, 32]} />
                <meshStandardMaterial color="#1f1f1f" roughness={0.9} />
             </mesh>
             
             {/* Red Ribbon Band */}
             <mesh position={[0, -1.15, 0]}>
                <cylinderGeometry args={[0.42, 0.42, 0.3, 32]} />
                <meshStandardMaterial color="#dc2626" roughness={0.3} metalness={0.1} />
             </mesh>
             
             {/* Ribbon Bow Left */}
             <mesh position={[-0.3, -1.15, 0.35]} rotation={[0.4, -0.2, -Math.PI / 4]}>
                <torusGeometry args={[0.25, 0.08, 16, 32]} />
                <meshStandardMaterial color="#dc2626" roughness={0.3} metalness={0.1} />
             </mesh>
             
             {/* Ribbon Bow Right */}
             <mesh position={[0.3, -1.15, 0.35]} rotation={[0.4, 0.2, Math.PI / 4]}>
                <torusGeometry args={[0.25, 0.08, 16, 32]} />
                <meshStandardMaterial color="#dc2626" roughness={0.3} metalness={0.1} />
             </mesh>
             
             {/* Ribbon Tail Left */}
             <mesh position={[-0.2, -1.6, 0.4]} rotation={[0, 0, -0.2]}>
                <planeGeometry args={[0.15, 0.8]} />
                <meshStandardMaterial color="#dc2626" side={THREE.DoubleSide} roughness={0.3} />
             </mesh>
             
             {/* Ribbon Tail Right */}
             <mesh position={[0.2, -1.6, 0.4]} rotation={[0, 0, 0.2]}>
                <planeGeometry args={[0.15, 0.8]} />
                <meshStandardMaterial color="#dc2626" side={THREE.DoubleSide} roughness={0.3} />
             </mesh>
          </group>

          {flowers.map((f, i) => (
             <React.Suspense key={i} fallback={null}>
               <Flower3D position={f.position} image={f.image} color={f.color} seed={f.seed} isMobile={isMobile} />
             </React.Suspense>
          ))}
       </Canvas>
     </div>
   );
}
