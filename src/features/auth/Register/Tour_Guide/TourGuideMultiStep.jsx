import { useState } from "react";
import Step1 from "./TourGuideOne";
import Step2 from "./TourGuideTwo";
import Step3 from "./TourGuideThree";
import { ArrowRight } from "lucide-react";
import Button from "../../../../shared/components/ui/Button";

export default function TourGuideMultiStep({ step, setStep }) {
  const nextStep = () => setStep((prev) => prev + 1);
  const prevStep = () => setStep((prev) => prev - 1);

  return (
    <div className="space-y-6">
      <div className="transition-all duration-300">
        {step === 1 && <Step1 />}
        {step === 2 && <Step2 />}
        {step === 3 && <Step3 />}
      </div>

      <div className="flex items-center justify-between mt-3 pt-4 border-t border-gray-100">
        {step > 1 ? (
          <button
            type="button"
            onClick={prevStep}
            className="px-4 py-2 cursor-pointer text-gray-600 font-medium hover:text-[#003366] transition-colors"
          >
            Back
          </button>
        ) : (
          <div></div>
        )}

        {step < 3 ? (
          <Button
            type="button"
            variant="outline"
            icon={ArrowRight}
            onClick={nextStep}
            className="rounded-full hover:bg-[#002244] shadow-md shadow-blue-900/10 transition-all"
          >
            Continue
          </Button>
        ) : (
          <p className="text-sm text-gray-400 italic">
            Last step: Review and Submit below
          </p>
        )}
      </div>

      <div className="flex justify-center gap-2 mt-2">
        {[1, 2, 3].map((s) => (
          <div
            key={s}
            className={`h-1.5 rounded-full transition-all ${
              step === s ? "w-8 bg-[#003366]" : "w-2 bg-gray-200"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
