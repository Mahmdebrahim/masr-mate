export default function CTASection() {
    return (
    <section className="w-full flex justify-center bg-[#F4F1EA] py-32 px-8">
      
      <div className="w-full max-w-7xl flex flex-col items-center gap-6 text-center">

        {/* ===== Title ===== */}
        <h2 className="text-[#003366] text-4xl leading-10 tracking-tight font-extrabold lg:whitespace-nowrap">
          Ready to Write Your Own Egyptian Chapter?
        </h2>

        {/* ===== Subtitle ===== */}
        <p className="text-[#64748B] text-lg leading-7 max-w-2xl">
          Experience the world's most ancient wonders through the eyes of those who
          call them home.
        </p>

        {/* ===== Buttons ===== */}
        <div className="flex flex-col sm:flex-row gap-4 pt-4">

          {/* Primary Button */}
          <button className="bg-[#003366] text-white text-lg font-bold px-10 py-4 rounded-full hover:opacity-90 transition">
            Explore Experiences
          </button>

          {/* Secondary Button */}
          <button className="border border-[#003366] text-[#003366] text-lg font-bold px-10 py-4 rounded-full hover:bg-[#003366] hover:text-white transition">
            Contact our Concierge
          </button>

        </div>

      </div>
    </section>
  );
}