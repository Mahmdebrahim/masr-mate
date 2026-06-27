import man from "../../../assets/man.png";

export default function StorySection() {
  return (
    <section className="w-full flex justify-center py-24 bg-[#F5F7F8]">
      
      {/* Container */}
      <div className="w-full max-w-[1216px] grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

        {/* ===== Left Content ===== */}
        <div className="flex flex-col gap-6 max-w-[576px]">

          {/* Heading */}
          <h2 className="text-[#003366] text-[36px] leading-[40px] tracking-[-0.9px]">
            Crafting Authentic Narratives Beyond the Monuments.
          </h2>

          {/* Paragraph 1 */}
          <p className="text-[#64748B] text-[18px] leading-[29.25px]">
            Lapis & Sand was born from a simple realization: the true magic of Egypt
            isn't just found in its ancient stone, but in the vibrant stories of its
            people. We started as a collective of local historians and travelers who
            wanted to change the way the world sees our home.
          </p>

          {/* Paragraph 2 */}
          <p className="text-[#64748B] text-[18px] leading-[29.25px]">
            Our mission is to create a bridge between cultures, fostering deep
            respect and genuine understanding through curated experiences that
            support local micro-economies and celebrate heritage.
          </p>

        </div>

        {/* ===== Right Image ===== */}
        <div className="relative w-full max-w-[576px] h-[720px] rounded-xl overflow-hidden shadow-lg">

          {/* Image */}
          <img
            src={man}
            alt="market"
            className="w-full h-full object-cover"
          />

          {/* Quote Card */}
          <div className="absolute bottom-6 left-6 bg-[#F4F1EA] p-6 rounded-xl max-w-[320px] shadow-md">
            <p className="text-[#003366] text-[16px] leading-[20px] italic font-bold">
              "We don't just show you the history; we invite you to live the
              contemporary pulse of Egypt."
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}