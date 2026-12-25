import { Suspense, useRef, useState } from 'react';
import { PointMaterial, Points } from '@react-three/drei';
import { Canvas, useFrame } from '@react-three/fiber';
import * as random from 'maath/random';
import type { Points as PointsType } from 'three';

const Stars = () => {
  const ref = useRef<PointsType | null>(null);
  const [positions] = useState(() => random.inSphere(new Float32Array(4_998), { radius: 1.2 }) as Float32Array);

  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.x -= delta / 10;
      ref.current.rotation.y -= delta / 15;
    }
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={positions} stride={3} frustumCulled={false}>
        <PointMaterial transparent color="#fff" size={0.002} sizeAttenuation depthWrite={false} />
      </Points>
    </group>
  );
};

/** Load with React.lazy: three.js is the largest part of the site and only decoration. */
const StarBackground = () => (
  <div className="w-full h-auto fixed inset-0 -z-10" aria-hidden="true">
    <Canvas camera={{ position: [0, 0, 1] }}>
      <Suspense fallback={null}>
        <Stars />
      </Suspense>
    </Canvas>
  </div>
);

export default StarBackground;
