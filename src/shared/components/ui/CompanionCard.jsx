import { Star, LanguagesIcon, BadgeCheck, MapPin } from "lucide-react";
import Button from "./Button";
import { useLocation, useNavigate } from "react-router-dom";

export default function CompanionCard({
  name,
  image,
  rating,
  experience,
  price,
  description,
  languages = [],
  className = "",
  isCompanion,
  city,
  reviewsCount,
  id,
  
}) {
  const navigate = useNavigate();
  const location = useLocation();

  const inCompanions = location.pathname == "/companions";

  return (
    <div
      className="flex flex-wrap items-center justify-center gap-4 cursor-pointer" 
      onClick={() => {
        window.scrollTo(0, 0);
        {
          inCompanions
            ? navigate(`${id}?isCompanion=${isCompanion}`)
            : navigate(`companions/${id}?isCompanion=${isCompanion}`);
        }
      }}
    >
      <div
        className={`flex- w-80 bg-white rounded-2xl pb-4 overflow-hidden border border-gray-200 hover:-translate-y-1 transition duration-300 ${className}`}
      >
        <img
          className="w-full h-52 object-cover object-center"
          src={image}
          alt={name}
        />

        <div className="flex flex-col p-4">
          <div className="flex justify-between items-center">
            <div className="flex-1">
              <div className="flex items-center gap-1">
                <h2 className="text-lg text-gray-800">{name}</h2>
                {!isCompanion && (
                  <BadgeCheck className="w-4 h-4 mt-1 text-blue-500" />
                )}
              </div>

              <div className="flex items-center gap-1">
                <Star className="w-5 h-5 text-yellow-400" />
                <p className="font-bold text-gray-800">{rating}</p>
                <p className="text-gray-400 text-sm">
                  ({reviewsCount} Reviews)
                </p>
              </div>
            </div>

            <div className="text-right">
              <h4 className="font-semibold text-gray-800">$ {price}</h4>
              <p className="text-gray-400">PER HOUR</p>
            </div>
          </div>
          <div>
            <p className="text-left text-gray-500 my-4 line-clamp-1">
              {description}
            </p>
          </div>
          <div className="text-gray-500 flex flex-col gap-2 font-semibold">
            <div className="flex items-center">
              <LanguagesIcon className="w-5 h-5 mr-1 text-gray-500" />
              {languages.map((lang, index) => (
                <span key={index}>
                  {lang} {index !== languages.length - 1 ? "," : ""}
                  {""}
                </span>
              ))}
            </div>
            <div className="flex items-center justify-between">
              <p className="text-gray-500 text-sm flex font-semibold">
                <MapPin className="w-5 h-5 mr-1 text-gray-500" />
                {city}
              </p>
              {!isCompanion && (
                <p className="text-gray-400 text-sm">
                  ({experience} Years of Exp)
                </p>
              )}
            </div>
          </div>

          <Button
            variant="ghost"
            fullWidth={true}
            className="mt-4 rounded-xl"
            onClick={() => {
              window.scrollTo(0, 0);
              {
                inCompanions ? navigate(`${id}`) : navigate(`companions/${id}`);
              }
            }}
          >
            View Details
          </Button>
        </div>
      </div>
    </div>
  );
}
