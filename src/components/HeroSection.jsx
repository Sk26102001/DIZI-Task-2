import React from "react";
import Button from './Button'
import { BsShare } from "react-icons/bs";
import { FaPaperPlane } from "react-icons/fa";
import { IoIosArrowRoundBack } from "react-icons/io";
export default function HeroSection() {
  return (
    <section className="max-w-6xl mx-auto px-4 py-6">
        <div className="flex flex-wrap items-center text-sm md:text-base text-gray-500 mb-4 gap-2">
      {/* Back Button */}
      <span className="border border-gray-400 text-black hover:bg-blue-500 p-1 rounded-lg">
        <IoIosArrowRoundBack className="text-xl" />
      </span>

      {/* Breadcrumb Items */}
      <span className="border border-gray-400 text-black hover:bg-blue-500 py-1 px-2 rounded-lg">
        CBSE
      </span>
      <span>/</span>
      <span className="border border-gray-400 text-black hover:bg-blue-500 py-1 px-2 rounded-lg">
        Class 8
      </span>
      <span>/</span>
      <span className="border border-gray-400 text-black hover:bg-blue-500 py-1 px-2 rounded-lg">
        Course
      </span>
      <span>/</span>
      <span className="border border-gray-400 text-black hover:bg-blue-500 py-1 px-2 rounded-lg">
        English
      </span>
    </div>
      <div className="flex flex-col md:flex-row gap-6">
        {/* Left: Image */}
        <div className="bg-blue-100 p-6 rounded-lg w-full md:w-1/3 flex justify-center items-center">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/Shakespeare.jpg/120px-Shakespeare.jpg"
            alt="Teacher"
            className="rounded-full w-24 h-24 object-cover"
          />
        </div>

        {/* Right: Info */}
        <div className="flex-1">
          <h2 className="text-lg font-medium text-gray-700">Comprehensive Course on <span className="text-purple-600">English</span> for <span >Class 8</span>
          <span className="px-10 text-orange-500"> 12 Batch ongoing  </span> 
             <i className="ml-2 inline-block text-blue-500 text-4xl">
              <FaPaperPlane />
            </i>
          </h2>
          <p className="inline text-2xl ml-2 text-blue-500  ">Mr. Aloke Sen</p>
          <p className="text-sm text-gray-600 mt-2">Lorem Ipsum is simply dummy text of the printing and typesetting industry...</p>

          <div className="mt-5 flex gap-4">
            <button className="
             border border-purple-400
            hover:bg-purple-500 text-black px-4 py-2 rounded">Get Subscription</button>
            <button button className="
            hover:bg-purple-500  border border-purple-400 text-black px-4 py-2 rounded">Syllabus</button>
            <button button className=" hover:bg-purple-500 border border-purple-400 
            text-lg text-black px-4 py-2 rounded"><BsShare /></button>

          </div>
        </div>
      </div>
    </section>
  );
}


