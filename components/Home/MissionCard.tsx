import { Heart } from "lucide-react";

interface MissionItem {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const MissionCard = ({ item }: { item: MissionItem }) => {
  const { icon, title, description } = item;

  return (
    <div className="flex flex-col bg-gray-200 items-center justify-center gap-4 text-center h-40 w-96 rounded-lg p-5">
      {icon}

      <h3 className="text-xl font-bold">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  );
};

export default MissionCard;
