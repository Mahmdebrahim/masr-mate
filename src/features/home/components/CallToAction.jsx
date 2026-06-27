import Button from "../../../shared/components/ui/Button";
import { useNavigate } from "react-router-dom";
import { Rating } from "primereact/rating";
export default function CallToAction() {
  const navigate = useNavigate();
  return (
    <section className="py-20 bg-white">
      <div className="max-w-5xl py-16 md:pl-24 md:w-full mx-2 md:mx-auto flex flex-col items-center justify-center text-center bg-linear-to-b from-[#003366] to-[#243f83] rounded-3xl p-10 text-white shadow-xl">
        <div className="flex items-center">
          <div className="flex -space-x-3 pr-3">
            <img
              src="https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=200"
              alt="image"
              className="size-8 rounded-full hover:-translate-y-px transition z-1"
            />
            <img
              src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200"
              alt="image"
              className="size-8 rounded-full hover:-translate-y-px transition z-2"
            />
            <img
              src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200&h=200&auto=format&fit=crop"
              alt="image"
              className="size-8 rounded-full hover:-translate-y-px transition z-3"
            />
          </div>
          <div>
            <div className="flex items-center gap-px">
              <div className="custom-gold-rating">
                <Rating
                  value={5}
                  readOnly
                  cancel={false}
                  stars={5}
                  className="text-sm"
                />
              </div>
            </div>
            <p className="text-sm text-gray-300">Used by 1k+ Tourist </p>
          </div>
        </div>
        <h1 className="text-4xl md:text-[46px] md:leading-[60px] mb-3 font-semibold mt-5 bg-linear-to-r from-white to-[#CAABFF] text-transparent bg-clip-text">
          Plan your trip with confidence
        </h1>
        <p className="bg-linear-to-r from-white to-[#CAABFF] text-transparent bg-clip-text text-lg">
          Join thousands of travelers who have experienced the real Egypt
          through our trusted companion network.
        </p>
        <Button
          variant="ghost"
          size="sm"
          className="rounded-full px-4 xl:px-8 mt-4 whitespace-nowrap"
          onClick={() => {
            navigate("/companions");
            window.scrollTo(0, 0);
          }}
        >
          Find Your Companion
        </Button>
      </div>
    </section>
  );
}
