import React from "react";
import { Card } from "flowbite-react";
import { SlCalender } from "react-icons/sl";
import { IoTimeOutline } from "react-icons/io5";
import { TbRating18Plus } from "react-icons/tb";

const DetailsPoster = ({
  poster_path,
  runtime,
  release_date,
  hasAdultContent,
}) => {
  return (
    <div>
      <Card className="overflow-hidden p-0 bg-white border-gray-200 dark:bg-slate-900 dark:border-slate-800">
        <img
          src={`https://image.tmdb.org/t/p/w342/${poster_path}`}
          alt="Movie Poster Image"
          className="w-full h-auto object-cover rounded-t-lg"
        />
        <div className="p-4 flex items-center gap-2 flex-wrap font-bebas font-bold">
          <section className="flex items-center gap-1 text-slate-700 bg-gray-100 border border-gray-200 dark:text-slate-400 dark:bg-slate-900/50 dark:border-slate-700 w-fit py-2 px-4 rounded-3xl text-sm font-medium tracking-tight">
            <IoTimeOutline className="text-slate-500 dark:text-slate-400" />
            <span>{runtime} mins</span>
          </section>
          <section className="flex items-center gap-2 text-slate-700 bg-gray-100 border border-gray-200 dark:text-slate-400 dark:bg-slate-900/50 dark:border-slate-700 w-fit py-2 px-4 rounded-3xl text-sm font-medium tracking-tight">
            <SlCalender className="text-slate-500 dark:text-slate-400" />
            <span>{release_date}</span>
          </section>
          <section className="flex items-center gap-1 text-slate-700 bg-gray-100 border border-gray-200 dark:text-slate-400 dark:bg-slate-900/50 dark:border-slate-700 w-fit py-2 px-4 rounded-3xl text-sm font-medium ">
            <TbRating18Plus className="text-slate-500 dark:text-slate-400 text-xl" />
            <span
              className={`${hasAdultContent ? "text-red-500" : "text-slate-400"}`}
            >
              {hasAdultContent ? "Adult Content Warning" : "No Adult Content"}
            </span>
          </section>
        </div>
      </Card>
    </div>
  );
};

export default DetailsPoster;
