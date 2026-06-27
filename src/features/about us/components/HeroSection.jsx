import pyramids from "../../../assets/pyramids2.png";

export default function HeroSection() {
  return (
    <section className="relative w-full h-[90vh]">

      {/* Background Image */}
      <img
        src={pyramids}
        alt="pyramids"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#00336666] to-[#003366CC]" />

      {/* Content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">

       <h1 className="text-white font-extrabold text-[72px] leading-[72px] tracking-[-3.6px] whitespace-nowrap">
  Our Story: Bridging Worlds
</h1>

        <p className="text-white/90 text-[20px] leading-[28px] font-medium mt-[23.5px] max-w-[605px]">
          Connecting global travelers with the authentic heart of Egyptian
          culture through meaningful local companionship.
        </p>

      </div>
    </section>
  );
}