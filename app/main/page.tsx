import MainBackground from "@/components/shaders/MainBackground";
import Photobooth from "@/components/Photobooth";

export default function MainPage() {
  return (
    <main className="relative isolate grid min-h-dvh place-items-center overflow-hidden p-4">
      <MainBackground />
      <Photobooth />
    </main>
  );
}
