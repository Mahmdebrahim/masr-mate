import { ShieldCheck, Sparkles, HeartHandshake, Compass } from "lucide-react";

export default function ValuesSection() {
  const values = [
    {
      icon: ShieldCheck,
      title: "Trust",
      desc: "Reliability in every step of your journey, ensuring safety and quality without compromise.",
    },
    {
      icon: Sparkles,
      title: "Authenticity",
      desc: "Unfiltered experiences that reflect the true soul of Egypt, far from the tourist traps.",
    },
    {
      icon: HeartHandshake,
      title: "Impact",
      desc: "Conscious travel that directly benefits the communities we visit and preserve.",
    },
    {
      icon: Compass,
      title: "Discovery",
      desc: "Constant exploration of hidden gems and untold stories waiting to be shared.",
    },
  ];

  return (
    <section className="w-full bg-[#003366] py-24 px-8 flex justify-center">
      
      <div className="w-full max-w-[1216px]">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">

          {values.map((item, index) => {
            const Icon = item.icon;

            return (
              <div key={index} className="flex flex-col gap-4 text-left">

                {/* Icon */}
                <Icon className="text-[#C5A059] w-8 h-8" />

                {/* Title */}
                <h4 className="text-white text-[20px] leading-[28px]">
                  {item.title}
                </h4>

                {/* Description */}
                <p className="text-white/70 text-[14px] leading-[20px]">
                  {item.desc}
                </p>

              </div>
            );
          })}

        </div>
      </div>
    </section>
  );
}