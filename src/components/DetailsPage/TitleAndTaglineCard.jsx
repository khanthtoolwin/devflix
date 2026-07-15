import React from "react";
import { Button, Card } from "flowbite-react";
import { Link } from "react-router-dom";
import { FaRegCirclePlay } from "react-icons/fa6";

const TitleAndTaglineCard = ({ title, homepage, tagline, overview }) => {
  return (
    <Card className="bg-gradient-to-bl from-white to-gray-50 border-gray-200 dark:bg-linear-to-bl dark:from-slate-700 dark:to-black dark:border-slate-800 tracking-tight">
      <div className="flex flex-col md:flex-row gap-4 items-start justify-between">
        <h1 className="font-extrabold text-gray-900 dark:text-white text-3xl md:text-4xl lg:text-5xl uppercase leading-tight">
          {title}
        </h1>
        <Button
          className="px-3 py-2 flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white dark:bg-linear-to-br dark:from-black dark:to-indigo-800 tracking-tight hover:translate-y-0.5 transition-transform duration-200 border-none shrink-0"
          as={Link}
          to={homepage || "#"}
        >
          <FaRegCirclePlay className="mr-2 h-4 w-4" />
          Play Trailer
        </Button>
      </div>
      <p className="italic text-xl text-slate-500 dark:text-slate-400 font-medium">
        {tagline}
      </p>
      <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
        {overview}
      </p>
    </Card>
  );
};

export default TitleAndTaglineCard;
