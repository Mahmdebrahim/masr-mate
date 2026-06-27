import { Star } from "lucide-react";
// Using placeholders - you can swap with actual images later
const lailaImg = "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400";
const omarImg = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400";

export default function TopRatedCompanions() {
  const companions = [
    {
      id: 1,
      name: "Laila Hassan",
      role: "Cairo Museums & Art Specialist",
      rating: 4.8,
      price: 22,
      img: lailaImg,
    },
    {
      id: 2,
      name: "Omar Farouk",
      role: "Desert Safari & Adventure Expert",
      rating: 5.0,
      price: 30,
      img: omarImg,
    },
  ];

  return (
    <section className="flex flex-col gap-8 mt-8 border-t border-slate-200 pt-16">
      <h2 className="text-[32px] font-extrabold text-[#003366]">
        Other Top-Rated Companions
      </h2>

      <div className="grid grid-cols-3 gap-6">
        {companions.map((companion) => (
          <div
            key={companion.id}
            className="group rounded-3xl bg-white border border-slate-100 shadow-sm overflow-hidden hover:shadow-xl transition-all duration-300"
          >
            <div className="relative h-64 overflow-hidden">
              <img
                src={companion.img}
                alt={companion.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-white/90 backdrop-blur-sm flex items-center gap-1 shadow-sm">
                <Star className="w-4 h-4 fill-[#C5A059] text-[#C5A059]" />
                <span className="text-[14px] font-bold text-[#003366]">
                  {companion.rating}
                </span>
              </div>
            </div>
            
            <div className="p-6 flex flex-col gap-1">
              <h4 className="text-[18px] font-extrabold text-[#003366]">
                {companion.name}
              </h4>
              <p className="text-[14px] text-slate-500 font-medium">
                {companion.role}
              </p>
              
              <div className="flex items-center justify-between mt-4">
                <div className="flex items-baseline gap-1">
                  <span className="text-[20px] font-black text-[#003366]">
                    ${companion.price}
                  </span>
                  <span className="text-[12px] font-bold text-slate-400">/hr</span>
                </div>
                <button className="text-[14px] font-bold text-[#C5A059] hover:underline">
                  View Profile
                </button>
              </div>
            </div>
          </div>
        ))}

        {/* Explore All Card */}
        <div className="rounded-3xl border-2 border-dashed border-slate-200 bg-slate-50/50 flex flex-col items-center justify-center p-8 gap-4 text-center">
          <p className="text-[18px] font-bold text-[#003366]">
            Want more options?
          </p>
          <button className="px-8 py-3 rounded-xl bg-[#C5A059] text-white font-bold text-[14px] hover:bg-[#b08e4d] transition-colors shadow-lg shadow-[#C5A05922]">
            Explore All Companions
          </button>
        </div>
      </div>
    </section>
  );
}
