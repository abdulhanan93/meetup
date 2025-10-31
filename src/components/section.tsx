import React from "react";
import Button from "./button";

interface SectionProps {
  title: string;
  content: string;
  showButton?: boolean;
  imgSrc?: string;
}

const Section: React.FC<SectionProps> = ({ title, content, showButton = true, imgSrc }) => {
  return (
    <div className="my-8 p-6 bg-gray-100 rounded-lg flex flex-col md:flex-row items-center gap-6">
      {imgSrc && <img src={imgSrc} alt={title} className="w-1/2 rounded" />}
      <div className="flex-1">
        <h2 className="text-2xl font-bold mb-4">{title}</h2>
        <p className="mb-4">{content}</p>
        {showButton && <Button text="Click Me" />}
      </div>
    </div>
  );
};

export default Section;
