import man1 from "../../../assets/man1.jpg";
import girl2 from "../../../assets/girl2.jpg";
import man2 from "../../../assets/man2.jpg";


export default function TeamSection() {
  const team = [
    {
      name: "Omar El-Sayed",
      role: "CO-FOUNDER & CEO",
      image: man1,
    },
    {
      name: "Nadia Mansour",
      role: "CO-FOUNDER & CREATIVE DIRECTOR",
      image: girl2,
    },
    {
      name: "Dr. Karim Zaki",
      role: "HEAD OF CULTURAL HERITAGE",
      image: man2,
    },
  ];

  return (
    <section className="w-full flex justify-center py-24 px-8 bg-[#F5F7F8]">
      
      <div className="w-full max-w-[1216px] flex flex-col items-center gap-16">

        {/* ===== Title ===== */}
        <div className="flex flex-col items-center gap-4">
          <h2 className="text-[#003366] text-[30px] font-extrabold leading-[36px] tracking-[-0.75px] text-center">
            Meet the Visionaries
          </h2>

          {/* Line */}
          <div className="w-[80px] h-[4px] bg-[#C5A059] rounded-full" />
        </div>

        {/* ===== Team Cards ===== */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">

          {team.map((person, index) => (
            <div key={index} className="flex flex-col items-center text-center">

              {/* Image Circle */}
              <div className="w-[192px] h-[192px] rounded-full border-4 border-[#F4F1EA] flex items-center justify-center overflow-hidden">
                <img
                  src={person.image}
                  alt={person.name}
                  className="w-[184px] h-[184px] object-cover rounded-full"
                />
              </div>

              {/* Name */}
              <h3 className="mt-5 text-[#003366] text-[20px] font-bold">
                {person.name}
              </h3>

              {/* Role */}
              <p className="text-[#64748B] text-[12px] font-bold uppercase tracking-[1.2px] mt-1">
                {person.role}
              </p>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}