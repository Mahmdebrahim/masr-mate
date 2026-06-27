import crock from "../../../assets/crock.png";
import herb from "../../../assets/herb.png";
import { CheckCircle } from "lucide-react";

export default function LegacySection() {
  return (
    <section className="w-full flex justify-center py-24 px-8 bg-[#F5F7F8]">
      
      <div className="w-full max-w-7xl grid grid-cols-1 md:grid-cols-2 gap-16 items-center">

        {/* ===== Images (Left) ===== */}
        <div className="grid grid-cols-2 gap-4">

          <img
            src={crock}
            alt="crock"
            className="w-full h-72 object-cover rounded-xl"
          />

          <img
            src={herb}
            alt="herb"
            className="w-full h-72 object-cover rounded-xl mt-8"
          />

        </div>

        {/* ===== Content (Right) ===== */}
        <div className="flex flex-col gap-4 max-w-xl">

          {/* Label */}
          <span className="text-[#C5A059] text-xs font-extrabold tracking-widest uppercase">
            LOCAL LEGACY
          </span>

          {/* Title */}
          <h2 className="text-[#003366] text-4xl leading-10 tracking-tight font-medium">
            Investing in the Roots of Egypt
          </h2>

          {/* Description */}
          <p className="text-[#64748B] text-lg leading-7 pt-2">
            Sustainability at Lapis & Sand isn't just a buzzword; it's our operating
            system. We allocate 15% of our profits to the "Sand Foundation," which
            supports local educational programs and historical site restorations.
          </p>

          {/* List */}
          <div className="flex flex-col gap-4 pt-2">

            <div className="flex items-start gap-3">
              <CheckCircle className="text-[#C5A059] w-5 h-5 mt-1 flex-shrink-0" />
              <p className="text-[#64748B] text-base leading-6">
                Zero single-use plastic on all our guided tours.
              </p>
            </div>

            <div className="flex items-start gap-3">
              <CheckCircle className="text-[#C5A059] w-5 h-5 mt-1 flex-shrink-0" />
              <p className="text-[#64748B] text-base leading-6">
                Support for 50+ women-owned craft cooperatives.
              </p>
            </div>

            <div className="flex items-start gap-3">
              <CheckCircle className="text-[#C5A059] w-5 h-5 mt-1 flex-shrink-0" />
              <p className="text-[#64748B] text-base leading-6">
                Preservation initiatives for Nubian heritage sites.
              </p>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}