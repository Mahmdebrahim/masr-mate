import React, { useState } from "react";
import { assets } from "../../../assets/assets";
import { Quote } from "lucide-react";
import { Rating } from "primereact/rating";

const Testimonials = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const testimonials = [
    {
      text: "Edmiy has completely transformed the way I learn. The courses are high quality and the platform is so intuitive. The instructors are truly world-class and supportive throughout the journey.",
      name: "Sara Alexander",
      role: "Product Designer, USA",
      image: assets.man2,
      rating: 5,
    },
    {
      text: "As an instructor, Edmiy gives me all the tools I need to reach students globally. The dashboard is powerful and easy to use. I've seen my student engagement grow significantly.",
      name: "Melissa Roberts",
      role: "Graphic Designer, UK",
      image: assets.man2,
      rating: 4,
    },
    {
      text: "I've tried many LMS platforms, but Edmiy stands out with its clean design and excellent support. The community features are a game changer for collaborative learning.",
      name: "Ahmed Ali",
      role: "Software Developer, Egypt",
      image: assets.man2,
      rating: 5,
    },
    {
      text: "The diversity of courses on Edmiy is amazing. I found exactly what I needed to advance my career and the certification process is very professional.",
      name: "Laila Hassan",
      role: "Data Scientist, UAE",
      image: assets.man2,
      rating: 5,
    },
    {
      text: "Learning at my own pace has never been easier. Edmiy's mobile responsiveness is a game changer for me. I can study anywhere, anytime.",
      name: "David Smith",
      role: "Entrepreneur, Canada",
      image: assets.man2,
      rating: 4,
    },
    {
      text: "The community and certificates from Edmiy have helped me land my dream job. Thank you for this amazing platform and the great instructors!",
      name: "Yasmine Gamal",
      role: "Web Developer, Germany",
      image: assets.man2,
      rating: 5,
    },
  ];

  // Grouping testimonials into chunks of 2
  const testimonialChunks = [];
  for (let i = 0; i < testimonials.length; i += 2) {
    testimonialChunks.push(testimonials.slice(i, i + 2));
  }

  const renderCard = (testimonial, index) => (
    <div
      key={index}
      className="bg-white border border-blue-100 shadow-sm hover:shadow-md transition-all duration-300 rounded-4xl p-6 md:p-8 pt-10 md:pt-12 mt-10 md:mt-12 relative w-full lg:w-[calc(50%-1rem)] text-center flex flex-col items-center shrink-0"
    >
      {/* Avatar with Quote Icon */}
      <div className="absolute -top-10 md:-top-12 left-1/2 -translate-x-1/2 w-20 h-20 md:w-24 md:h-24">
        <div className="relative w-full h-full p-1 bg-white rounded-full border border-blue-100">
          <img
            src={testimonial.image}
            alt={testimonial.name}
            className="w-full h-full rounded-full object-cover"
          />
          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-[#003366] text-white p-1.5 rounded-full border-4 border-white shadow-sm">
            <Quote size={12} fill="currentColor" />
          </div>
        </div>
      </div>

      {/* Decorative Arrow */}
      <img
        src={assets.arroww}
        alt=""
        className="absolute top-0 right-2 w-24 md:w-32 rotate-180  md:block"
      />

      {/* Rating Stars */}
      <div className="flex gap-1 mb-6 mt-4 md:mt-8">
        <div className="custom-gold-rating">
          <Rating
            value={testimonial.rating}
            readOnly
            cancel={false}
            stars={5}
            className="text-sm"
          />
        </div>
      </div>

      {/* Feedback Text */}
      <p className="text-gray-600 text-sm md:text-base leading-relaxed mb-8 flex-1 italic">
        "{testimonial.text}"
      </p>

      {/* User Info */}
      <div className="mt-auto">
        <p className="font-bold text-[#003366] text-lg md:text-xl mb-1">
          {testimonial.name}
        </p>
        {/* <p className="text-blue-600 font-medium text-sm md:text-base">
          {testimonial.role}
        </p> */}
      </div>
    </div>
  );

  return (
    <section className="py-24 px-6 bg-blue-50/20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-block bg-blue-100 text-[#003366] px-4 py-1 rounded-full text-sm font-semibold mb-4 uppercase tracking-wider">
            Testimonials
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-[#003366] mb-4 flex items-center justify-center gap-3">
            Feedback From{" "}
            <span className="relative inline-block text-[#FBB03B]">
              Tourists
            </span>
          </h2>
          <div className="w-18 h-0.5 bg-[#FBB03B] mx-auto rounded-full"></div>
        </div>

        {/* Slider Container */}
        <div className="relative overflow-hidden">
          <div
            className="flex transition-transform duration-700 ease-in-out"
            style={{ transform: `translateX(-${activeIndex * 100}%)` }}
          >
            {testimonialChunks.map((chunk, chunkIndex) => (
              <div
                key={chunkIndex}
                className="w-full shrink-0 flex flex-col lg:flex-row gap-8 justify-center items-stretch px-2 md:px-4"
              >
                {chunk.map((testimonial, index) =>
                  renderCard(testimonial, index),
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Pagination Dots */}
        <div className="flex justify-center gap-3 mt-12">
          {testimonialChunks.map((_, i) => (
            <button
              key={i}
              onClick={() => setActiveIndex(i)}
              className={`h-3 rounded-full transition-all duration-300 ${
                activeIndex === i
                  ? "w-8 bg-[#003366]"
                  : "w-3 bg-blue-200 hover:bg-blue-300 cursor-pointer"
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
