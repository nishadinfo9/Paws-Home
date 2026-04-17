import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Heart } from "lucide-react";
import Image from "next/image";

interface CardComponentProps {
  pet: {
    name: string;
    image: string;
    type: string;
    age: string;
    description: string;
    traits: string;
  };
}

export function CardComponent({ pet }: CardComponentProps) {
  const { name, image, type, age, description, traits } = pet;

  return (
    <Card className="relative mx-auto w-full max-w-sm pt-0 ">
      <div className="absolute inset-0 z-30 aspect-video bg-black/35" />
      <Image
        height={500}
        width={500}
        src={image}
        alt="Event cover"
        className="aspect-video h-full w-full object-cover"
      />
      <div className="absolute top-5 left-5 bg-amber-200 text-foreground py-1 px-2 rounded-full">
        {type}
      </div>
      <div className="absolute top-5 right-5 text-amber-200 p-1 rounded-full">
        <Heart className="hover:text-amber-500" />
      </div>
      <CardHeader>
        <CardAction className="bg-amber-200 rounded-full py-1 px-2">
          {age}
        </CardAction>
        <CardTitle>{name}</CardTitle>
        <CardDescription>{description}</CardDescription>
        <div>{traits}</div>
      </CardHeader>
      <CardFooter>
        <Button className="w-full text-lg font-medium p-5 rounded-full bg-amber-500 text-white">
          Adopt
        </Button>
      </CardFooter>
    </Card>
  );
}
