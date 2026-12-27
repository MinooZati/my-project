import homePageImage from "@/public/home.jpg";
import Image from "next/image";
import Hero from "./components/hero";

export default function Home() {
  return (
    <Hero
      imgData={homePageImage}
      imgAlt="image for home "
      title="Professional Cloud Hosting"
    />
  );
}
