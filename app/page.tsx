import { CardComponent } from "@/components/Home/CardComponent";
import Features from "@/components/Home/Features";
import Filter from "@/components/Home/Filter";
import Footer from "@/components/Home/Footer";
import Hero from "@/components/Home/Hero";
import Navbar from "@/components/Home/Navbar";
import OurMission from "@/components/Home/OurMission";
import OurShelter from "@/components/Home/OurShelter";

export default function Home() {
  const pets = [
    {
      id: 1,
      name: "Buddy",
      image: "/pet1.jpg",
      type: "Dog",
      age: "2 Years",
      description:
        "Golden Retriever, 3 years old, loves to play fetch and is great with kids.",
      traits: "Playful & Loyal",
    },
    {
      id: 2,
      name: "Whiskers",
      image: "/pet2.jpg",
      type: "Cat",
      age: "1 Year",
      description:
        "Siamese cat, 1 year old, affectionate and enjoys lounging in sunny spots.",
      traits: "Affectionate & Lazy",
    },
    {
      id: 3,
      name: "Max",
      image: "/pet3.jpg",
      type: "Dog",
      age: "4 Years",
      description:
        "Labrador Retriever, 4 years old, energetic and loves outdoor activities.",
      traits: "Energetic & Friendly",
    },
    {
      id: 4,
      name: "Luna",
      image: "/pet4.jpg",
      type: "Cat",
      age: "3 Years",
      description:
        "Maine Coon, 3 years old, gentle and enjoys being around people.",
      traits: "Gentle & Social",
    },
    {
      id: 5,
      name: "Charlie",
      image: "/pet5.jpg",
      type: "Dog",
      age: "1 Year",
      description: "Beagle, 1 year old, friendly and loves to go on walks.",
      traits: "Friendly & Curious",
    },
    {
      id: 6,
      name: "Bella",
      image: "/pet6.jpg",
      type: "Cat",
      age: "2 Years",
      description: "Persian cat, 2 years old, calm and enjoys being pampered.",
      traits: "Calm & Affectionate",
    },
  ];

  return (
    <div className="">
      <Navbar />
      <Hero />
      <Features />
      <Filter />
      <div className="flex flex-wrap px-10 py-20 gap-10">
        {pets.map((item) => (
          <CardComponent key={item.id} pet={item} />
        ))}
      </div>
      <OurMission />
      <OurShelter />
      <Footer />
    </div>
  );
}
