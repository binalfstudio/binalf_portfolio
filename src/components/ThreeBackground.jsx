import { Suspense, lazy } from 'react';

const Scene3D = lazy(() => import('./Scene3D'));

export default function ThreeBackground() {
  return (
    <div className="fixed inset-0 -z-10" aria-hidden="true">
      <Suspense fallback={null}>
        <Scene3D />
      </Suspense>
      <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-background/60 to-background pointer-events-none" />
    </div>
  );
}
