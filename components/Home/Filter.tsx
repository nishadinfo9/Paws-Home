import React from "react";
import { Button } from "../ui/button";

const Filter = () => {
  return (
    <div className="flex items-center justify-center gap-10">
      <div className="flex items-center justify-center gap-5">
        <h2>Type: </h2>
        <Button className="text-lg font-medium p-5 rounded-full bg-amber-500 text-white">
          All
        </Button>
        <Button>Dogs</Button>
        <Button>Cats</Button>
      </div>
      <div className="flex items-center justify-center gap-5">
        <h2>Age: </h2>
        <Button className="text-lg font-medium p-5 rounded-full bg-amber-500 text-white">
          All Age
        </Button>
        <Button>1-2 years</Button>
        <Button>3-5 years</Button>
        <Button>6-10 years</Button>
      </div>
    </div>
  );
};

export default Filter;
