import { Clock, LocationEdit, PhoneCall } from "lucide-react";
import React from "react";
import ShelterCard from "./ShelterCard";
import { Button } from "../ui/button";

const OurShelter = () => {
  const shilterInfo = [
    {
      icon: <LocationEdit />,
      name: "Location",
      value: "1234 Main Street, Anytown, USA",
    },
    {
      icon: <Clock />,
      name: "Hours",
      value: "Monday - Saturday: 10am - 6pm, Sunday: Closed",
    },
    {
      icon: <PhoneCall />,
      name: "Contact",
      value: "Phone: (555) 123-4567, Email: info@ourshelter.org",
    },
  ];

  return (
    <div className="text-center py-20 px-10">
      <h1 className="text-4xl font-bold py-10">
        Our <span className="text-amber-500">Shelter</span>
      </h1>

      <p>
        Welcome to our animal shelter! We are a non-profit organization
        dedicated to rescuing and rehoming abandoned and neglected animals. Our
        team of volunteers works tirelessly to provide medical care, food, and a
        safe haven for these wonderful creatures until they find their forever
        homes.
      </p>
      <div className="flex flex-wrap justify-center gap-6 mt-8">
        {shilterInfo.map((info, index) => (
          <ShelterCard key={index} info={info} />
        ))}
      </div>
      <Button
        variant="outline"
        className="mt-10 font-bold text-3xl p-8 rounded-full border-2 border-amber-500 hover:bg-amber-500 hover:text-white transition-colors duration-300"
      >
        <LocationEdit className="mr-2 text-5xl"  fontSize={50}/>
        Get Directions
      </Button>
    </div>
  );
};

export default OurShelter;
