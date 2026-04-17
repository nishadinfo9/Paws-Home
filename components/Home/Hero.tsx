import Image from "next/image";
import { Button } from "../ui/button";
import { Heart } from "lucide-react";

const Hero = () => {
  return (
    <div className="flex px-10 py-20 gap-10">
      <div className="flex-1">
        <div className="font-bold py-3 px-5 rounded-full bg-pink-100 text-amber-500 w-60 mb-4 flex gap-2 items-center">
          <Heart />
          <p className=" ">Open For Adoption</p>
        </div>
        <h1 className="text-7xl font-bold mb-4">
          Find Your New <span className="text-amber-500">Best Friend</span>
        </h1>
        <p className="text-lg mb-6">
          {`I'm a passionate developer specializing in building amazing web
          applications. Explore my projects and get in touch!`}
        </p>
        <div className="flex gap-5">
          <Button className="text-lg font-medium p-5 rounded-full bg-amber-500 text-white">
            Meet Our Pets <Heart fontSize={30} />
          </Button>
          <Button className="text-lg font-medium p-5 rounded-full bg-white border-2 border-amber-500 text-amber-500">
            Our Mission
          </Button>
        </div>
      </div>
      <div className="flex-1">
        <Image className="w-xl" src="/pet.png" alt="pet adoption" height={500} width={500} />
      </div>
    </div>
  );
};

export default Hero;
