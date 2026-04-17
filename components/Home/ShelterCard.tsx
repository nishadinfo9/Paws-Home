import React from "react";

interface ShelterCardProps {
  info: {
    icon: React.ReactNode;
    name: string;
    value: string;
  };
}

const ShelterCard = ({ info }: ShelterCardProps) => {
  return (
    <div className="border p-4 h-40 w-80 rounded-lg shadow-md flex flex-col items-center justify-center text-center gap-2">
      <div>{info.icon}</div>
      <h3 className="text-2xl font-bold">{info.name}</h3>
      <p>{info.value}</p>
    </div>
  );
};

export default ShelterCard;
