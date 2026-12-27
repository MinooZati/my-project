import ScaleImage from "@/public/scale.jpg";
import Hero from "../components/hero";

export default function ScalePage() {
  return (
    <Hero
      imgData={ScaleImage}
      imgAlt="image for ScalePage "
      title=" Scale your app"
    />
  );
}
