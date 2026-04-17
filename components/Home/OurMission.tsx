import { Heart, House, ShieldOffIcon, Users } from "lucide-react";
import MissionCard from "./MissionCard";

const OurMission = () => {
  const mission = [
    {
      icon: <Heart className="text-amber-500" />,
      title: "Our Mission",
      description: "To provide a safe and loving home for pets.",
    },
    {
      icon: <ShieldOffIcon className="text-amber-500" />,
      title: "Our Commitment",
      description:
        "We are committed to ensuring the well-being of every pet in families.",
    },
    {
      icon: <House className="text-amber-500" />,
      title: "Our Vision",
      description: "To create a world where every pet has a loving home.",
    },
    {
      icon: <Users className="text-amber-500" />,
      title: "Our Values",
      description: "Compassion, dedication, and community are at the heart.",
    },
  ];

  return (
    <div className="px-10 py-20 text-center">
      <h1 className="text-4xl font-bold">
        Our <span className="text-amber-500">Mission</span>
      </h1>
      <p className="text-lg font-normal my-10">
        Our mission is to provide a safe and loving home for pets in need while
        connecting them with forever families who will cherish and care for them
        for a lifetime. We are dedicated to promoting responsible pet ownership,
        raising awareness about animal welfare, and fostering a compassionate
        community that values the well-being of all animals.
      </p>
      <div className="flex items-center justify-between gap-5">
        {mission.map((item, index) => (
          <MissionCard key={index} item={item} />
        ))}
      </div>
    </div>
  );
};

export default OurMission;
