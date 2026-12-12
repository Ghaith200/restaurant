import type { Metadata } from "next";
import HomePageContent from "./components/HomePageContent";

export const metadata: Metadata = {
  title: "My Chief — Good Food, Great Company",
  description: "Gather round at My Chief for freshly made favourites, thoughtful ingredients, and good food shared with great company.",
};

export default function HomePage() {
  return <HomePageContent />;
}
