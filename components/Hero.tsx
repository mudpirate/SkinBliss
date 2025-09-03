import Button from "@/components/button";
import Image from "next/image";

export default function HeroSection() {
  return (
    <section className="bg-gray-100 px-6 py-5 mt-12 ">
      <div className="max-w-7xl  h-full mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Left Column */}
        <div className="flex flex-col gap-6">
          {/* Top Div */}
          <div className="bg-white p-8 rounded-2xl shadow-lg flex flex-col justify-between">
            <div className="flex items-center gap-4">
              <h1 className="text-6xl text-black leading-tight">Unlock</h1>
              <Button />
            </div>

            <h1 className="text-6xl text-black leading-tight">Healthy skin</h1>

            <button className="mt-8 px-6 py-3 bg-black text-white rounded-full flex items-center gap-2 hover:bg-gray-800 w-fit">
              Explore treatments
            </button>
          </div>

          {/* Bottom Div */}
          <div className="bg-white rounded-2xl shadow-md p-6 flex items-center justify-between">
            <div className="flex items-center gap-3">
            <Image
            src="/bot.png"
            alt="Korean skincare"
      width={100}
      height={10}
            className="object-cover rounded-3xl"
          />
           <div>
              <h3 className="font-semibold text-lg">
                Customize your skincare routine with AI
              </h3>
              <p className="text-md text-gray-800">
              An AI-powered skincare agent that analyzes your skin type and recommends personalized treatments
              </p>
            </div>
            </div>
           
            <button className="w-20 h-10 flex items-center justify-center rounded-full  bg-black text-white  ">
              →
            </button>
          </div>
        </div>

        {/* Right Column (Image with overlay) */}
        <div className="relative bg-white rounded-2xl shadow-md overflow-hidden flex flex-col justify-end h-[70vh] md:h-auto">
          <Image
            src="/la.jpg"
            alt="Korean skincare"
            fill
            className="object-cover"
          />

          {/* Overlay card */}
          <div className="relative bg-black/40 flex justify-between items-center gap-6 backdrop-blur-md rounded-xl p-5 m-6">
            <div>
              <h3 className="text-2xl text-white font-semibold">
                Find out a personal skincare routine
              </h3>
              <p className="text-md text-gray-100">
                Discover skincare essentials tailored to suit every age
              </p>
            </div>

            <button className="w-10 h-10 flex items-center justify-center rounded-full bg-white text-black">
              →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
