import { assets } from "../../../assets/assets";

export default function TravelerMemories() {
  const memories = [
    { id: 1, img: assets.memory1, alt: "Sphinx" },
    { id: 2, img: assets.memory2, alt: "Market Tour" },
    { id: 3, img: assets.memory3, alt: "Garden Stairs" },
    { id: 4, img: assets.memory4, alt: "Pastry" },
  ];

  return (
    <section className="flex flex-col gap-6">
      <h3 className="text-[20px] font-bold text-[#003366]">
        Traveler Memories
      </h3>

      <div className="grid grid-cols-2 gap-4">
        {memories.map((mem) => (
          <div
            key={mem.id}
            className="rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-shadow cursor-pointer aspect-square"
          >
            <img
              src={mem.img}
              alt={mem.alt}
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
