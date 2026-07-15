import React from "react";
import { Card } from "flowbite-react";
import { FaInfoCircle } from "react-icons/fa";
import { FaStar } from "react-icons/fa";
import { formatCurrency } from "../../utils/formatCurrency";
const InsightsAndAnalyticsCard = ({
  avg_rating,
  votes,
  budget,
  revenue,
  genres,
  status,
}) => {
  return (
    <Card className="flex flex-col justify-between bg-gradient-to-tl from-white to-gray-50 border-gray-200 dark:bg-linear-to-tl dark:from-slate-700 dark:to-black dark:border-slate-800 tracking-tight">
      <div className="space-y-4">
        <h5 className="text-xl font-bold tracking-tight text-gray-900 dark:text-white">
          Movie Insights & Analytics
        </h5>
        <p className="text-sm flex items-center gap-1 font-semibold text-amber-700 bg-amber-50 border border-amber-200 dark:text-amber-500 dark:border-slate-700 dark:bg-slate-900/50 w-fit py-2 px-4 rounded-3xl">
          <FaStar className="text-sm" />
          {avg_rating?.toFixed(1) || "N/A"}/10 ({votes} votes)
        </p>

        <div className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
          <div className="flex justify-between border-b border-gray-200 dark:border-slate-800 pb-1">
            <span>Budget:</span>
            <span className="font-semibold text-gray-900 dark:text-white">
              {formatCurrency(budget)}
            </span>
          </div>
          <div className="flex justify-between">
            <span>Revenue:</span>
            <span
              className={`font-semibold ${
                revenue > budget
                  ? "text-emerald-600 dark:text-emerald-400"
                  : "text-red-600 dark:text-red-500"
              }`}
            >
              {formatCurrency(revenue)}
            </span>
          </div>
        </div>
      </div>

      <div className="flex items-center flex-wrap gap-2 mt-4">
        {genres?.map((genre) => (
          <div
            key={genre.id}
            className="text-xs font-medium text-slate-600 bg-gray-100 border border-gray-200 dark:text-slate-400 dark:border-slate-700 dark:bg-slate-900/50 py-1 px-3 rounded-3xl"
          >
            <span>{genre.name}</span>
          </div>
        ))}
      </div>

      <p className="text-sm font-semibold text-sky-700 bg-sky-50 border border-sky-100 dark:text-sky-400 dark:border-slate-700 dark:bg-slate-900/50 w-fit py-2 px-4 rounded-3xl flex items-center gap-1 lowercase tracking-tight mt-4">
        <FaInfoCircle />
        Status: {status}
      </p>
    </Card>
  );
};

export default InsightsAndAnalyticsCard;
