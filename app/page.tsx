import CodeEntry from "@/components/CodeEntry";
import CRTWarp from "@/components/shaders/CRTWrap";
export default function Home() {
  return (
    <div className="relative h-screen">
      <CRTWarp
        color="#06b6d4"
        backgroundColor="#ec4899"
        mask="aperture"
        curvature={0.25}
        persistence={0.4}
        lightMode={false}
        speed={0.5}
        variation={0}
        waveAmplitude={0.3}
        waveFrequency={2.5}
        levels={3}
        columns={80}
        corners={0}
        scanlineStrength={0.6}
        scanlineFrequency={200}
        maskStrength={0.3}
        bloom={1.5}
        bloomRadius={1}
        rgbShift={0.003}
        noise={0.1}
        flicker={0.15}
        interference={0.2}
        vignette={0.3}
        brightness={1}
        intro
        mouseReact
        mouseStrength={0.5}
        changeOnClick
        dpr={2}
        paused={false}
      />
      <div className="absolute inset-0 grid place-items-center">
        <CodeEntry />
      </div>
    </div>
  );
}
