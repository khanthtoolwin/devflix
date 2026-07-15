import React from "react";
import { Badge, Card } from "flowbite-react";
import { PiTrademark } from "react-icons/pi";

const CompaniesAndCountries = ({ prodCompanies, prodCountries }) => {
  const COMPANY_LOGO_BASE_URL = "https://image.tmdb.org/t/p/";
  const LOGO_SIZE = "w154";

  const companies = prodCompanies || [];
  const countries = prodCountries || [];
  return (
    <Card className="bg-white border-gray-200 dark:bg-slate-900 dark:border-slate-800 h-full flex flex-col justify-between">
      <div className="space-y-6">
        <div>
          <h5 className="text-xl font-bold tracking-tight text-gray-900 dark:text-white mb-4">
            Production Compan{companies.length !== 1 ? "ies" : "y"}
          </h5>
          {companies.length > 0 ? (
            <div className="grid grid-cols-2 gap-3">
              {companies.slice(0, 4).map((company) => (
                <div
                  key={company.id}
                  className="flex flex-col items-center justify-center p-3 rounded-lg bg-gray-50 border border-gray-100 dark:bg-slate-800/40 dark:border-slate-800 hover:border-gray-300 dark:hover:border-slate-700 transition-colors text-center"
                >
                  {company.logo_path ? (
                    <img
                      src={`${COMPANY_LOGO_BASE_URL}${LOGO_SIZE}${company.logo_path}`}
                      alt={company.name}
                      className="h-8 object-contain mb-2 max-w-[80%] filter brightness-0 dark:invert dark:opacity-80"
                    />
                  ) : (
                    <div className="h-8 flex items-center justify-center text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase mb-2">
                      No Logo <PiTrademark className="text-xl ml-1" />
                    </div>
                  )}
                  <span className="text-xs text-slate-600 dark:text-slate-300 font-medium line-clamp-1 w-full">
                    {company.name}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-slate-500 dark:text-slate-400">
              No production companies listed.
            </p>
          )}
        </div>

        <div className="border-t border-gray-200 dark:border-slate-800/60 pt-4">
          <h6 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2.5">
            Filming & Production Locations
          </h6>
          {countries.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {countries.map((country) => (
                <Badge
                  key={country.iso_3166_1}
                  className="px-2.5 py-1 text-xs font-semibold rounded-md border border-indigo-100 bg-indigo-50 text-indigo-700 dark:border-indigo-900/40 dark:bg-indigo-950/30 dark:text-indigo-500"
                >
                  {country.name} ({country.iso_3166_1})
                </Badge>
              ))}
            </div>
          ) : (
            <p className="text-sm text-slate-500 dark:text-slate-400">
              No production countries listed.
            </p>
          )}
        </div>
      </div>
    </Card>
  );
};

export default CompaniesAndCountries;
