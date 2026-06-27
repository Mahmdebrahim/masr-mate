export default function StatsSection() {
  const stats = [
    {
      number: "450+",
      title: "LOCAL COMPANIONS",
      desc: "Empowering local guides with sustainable living wages and global exposure.",
    },
    {
      number: "12k+",
      title: "VOYAGERS SERVED",
      desc: "Creating unforgettable memories for travelers from over 60 different countries.",
    },
    {
      number: "100%",
      title: "LOCAL SOURCING",
      desc: "Every meal, every stay, and every craft is sourced directly from local artisans.",
    },
  ];

  return (
    <section className="w-full bg-[#F5F7F8] py-24 px-8 flex justify-center">
      
      <div className="w-full max-w-[1216px]">
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {stats.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-10 shadow-sm text-center"
            >
              
              {/* Number */}
              <h3 className="text-[#003366] text-[48px] font-black leading-[48px]">
                {item.number}
              </h3>

              {/* Title */}
              <p className="text-[#C5A059] text-[12px] font-bold tracking-[1.2px] uppercase mt-2">
                {item.title}
              </p>

              {/* Description */}
              <p className="text-[#64748B] text-[14px] leading-[20px] mt-4">
                {item.desc}
              </p>

            </div>
          ))}

        </div>
      </div>
    </section>
  );
}