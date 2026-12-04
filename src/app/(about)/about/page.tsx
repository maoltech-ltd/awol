import type { Metadata } from "next";
import AboutContent from "./AboutContent";

export const metadata: Metadata = {
  title: "About",
  description:
    "AWOL makes electric mobility, solar energy and smart electronics accessible in Nigeria through reliable products and flexible payment plans.",
};

export default function AboutPage() {
  return <AboutContent />;
}
