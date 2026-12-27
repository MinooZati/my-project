import ReliabilityImage from "@/public/reliability.jpg";
import Hero from "../components/hero";

export default function ReliabilityPage() {
  return (
    <Hero
      imgData={ReliabilityImage}
      imgAlt="image for ReliabilityPage "
      title="we serve high reliability hosting"
    />
  );
}
