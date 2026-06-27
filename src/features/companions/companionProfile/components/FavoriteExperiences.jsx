import { Compass, Utensils, Moon, ShoppingBag, Heart } from "lucide-react";

export default function FavoriteExperiences() {
  const experiences = [
    {
      title: "Pyramid Archeology Tours",
      description: "Deep dive into Giza Plateau",
      icon: Compass,
    },
    {
      title: "Hidden Food Markets",
      description: "Authentic Koshary & Falafel",
      icon: Utensils,
    },
    {
      title: "Cairo Night Walk",
      description: "El Moez Street history",
      icon: Moon,
    },
    {
      title: "Khan el-Khalili Bazaar",
      description: "Master the art of haggling",
      icon: ShoppingBag,
    },
  ];

  return (
    <div className="w-full bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-gray-100 transition-all">
      {/* Header Section */}
      <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-50">
        <div className="p-2 bg-[#003366]/5 rounded-lg text-[#003366]">
          <Heart size={24} />
        </div>
        <div>
          <h3 className="text-xl font-bold text-[#003366] leading-tight">
            Favorite Experiences
          </h3>
          <p className="text-xs text-[#94A3B8] font-medium mt-0.5">
            Curated custom local activities
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {experiences.map((exp, index) => {
          const IconComponent = exp.icon;
          return (
            <div
              key={index}
              className="flex items-center gap-4 p-5 rounded-2xl bg-[#F8FAFC] border border-gray-100 hover:border-[#003366]/20 transition-all group cursor-pointer"
            >
              <div className="w-12 h-12 rounded-xl bg-white shadow-sm flex items-center justify-center text-[#003366] group-hover:bg-[#003366] group-hover:text-white transition-colors">
                <IconComponent className="w-6 h-6" />
              </div>
              <div className="flex flex-col">
                <span className="text-[16px] font-extrabold text-[#003366]">
                  {exp.title}
                </span>
                <span className="text-[13px] text-slate-500 font-medium">
                  {exp.description}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
