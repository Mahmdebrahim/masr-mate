import { MapPin, Users, ShieldCheck } from "lucide-react";
import { useLocation } from "react-router-dom";
import { useFetch } from "../../../hooks/useCustomQuery.js";


export default function PaymentCompanionCard({
  className = "",
}) {
  const location = useLocation();
  const cleanPath = location.pathname.slice(1);
  console.log(cleanPath);

  const id = cleanPath.split('/')[2]
  console.log(id);

  const { data: provider, isLoading: isFetching } = useFetch(
    ['providerData', id],
    `/api/Booking/GetBooking/${id}`
  );
  console.log("data", provider);

  return (
    <div className=" flex flex-wrap items-center justify-center gap-4 ">
      <div className={`flex-1 basis-62.5 max-w-md bg-white shadow-sm rounded-3xl pb-4 overflow-hidden border-0 border-gray-200 ${className}`}>
        {/* Backround */}


        {/* Booking Details */}

        <div className="flex flex-col p-4">
          <div className="border-b border-gray-300 ">
            <div className="flex ">
              <div className="w-full flex justify-between mb-5 items-center gap-1">
                <h2 className="text-sm text-gray-400 font-semibold">Booking Details</h2>
                <div className="px-2 h-5 flex items-center rounded-md bg-[#E0F2F1] text-[#003366]">
                  <p className="text-sm font-semibold">{provider?.duration} Hours</p>
                </div>

              </div>

            </div>
            <div className="flex justify-between items-center">
              <p className="text-md text-[#003366] text-2xl font-bold mb-4 ">{provider?.destination} Tour</p>
              <p className="text-[#003366] text-xl font-bold mb-4">{provider?.bookingDate}</p>
            </div>
          </div>

          {/* Place and People */}

          <div className="border-b border-gray-300 ">
            <div className="flex  my-3">
              <div className="w-full flex justify-between items-center gap-1">
                <div className="flex items-center justify-between gap-1">
                  <MapPin className="text-[#003366]" size={18} />
                  <h2 className="text-md text-[#003366] font-semibold">{provider?.destination}</h2>
                </div>
                <div className="flex items-center justify-between gap-1">
                  <Users className="text-[#003366]" size={18} />
                  <h2 className="text-md text-[#003366] font-semibold">{provider?.members} People</h2>
                </div>

              </div>

            </div>

          </div>

          {/* Fees */}

          <div className="border-b border-gray-300 ">
            <div className="flex flex-col gap-y-2 my-3">
              <div className="w-full flex justify-between items-center gap-1">
                <div className="flex  items-center justify-between gap-1">
                  <p className="text-md text-gray-500 ">Guide Fee</p>
                </div>
                <div className="flex  items-center justify-between gap-1">
                  <p className="text-md text-[#003366] font-semibold">${provider?.totalPrice - 5}</p>
                </div>

              </div>

              <div className="w-full flex justify-between items-center gap-1">
                <div className="flex  items-center justify-between gap-1">
                  <p className="text-md text-gray-500 ">Service Fee</p>
                </div>
                <div className="flex  items-center justify-between gap-1">
                  <p className="text-md text-[#003366] font-semibold">$5.00</p>
                </div>

              </div>

            </div>

          </div>

          {/* Total Price */}

          <div className="flex justify-between text-2xl font-bold text-blue-900 my-4">
            <h5>Total Amount</h5>
            <p className="text-3xl">${provider?.totalPrice}.00</p>
          </div>

          {cleanPath == "CofirmedPayment" &&
            <div className="flex  items-center px-4 py-3 gap-2 mt-2 bg-[#F8FAFC] rounded-2xl">
              <div className="flex justify-center items-center w-12 h-10 rounded-xl bg-[#003366]/20">
                <ShieldCheck color="#003366" />
              </div>
              <p className="text-[#64748B] text-sm">This booking is protected by EgyptGuide's Secure Travel Gurarante</p>
            </div>
          }
        </div>

      </div>
    </div>
  );
}
