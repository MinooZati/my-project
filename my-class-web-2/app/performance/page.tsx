import PerformanceImage from "@/public/performance.jpg";
import Hero from "../components/hero";

export default function PerformancePage() {
  return (
    <Hero
      imgData={PerformanceImage}
      imgAlt="image for PerformancePage "
      title="we serve high performance applications"
    />
  );
}
