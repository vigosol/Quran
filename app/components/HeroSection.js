"use client";
import React from "react";
import Header from "./Header";
import FeatureCard from "./FeatureCard";
import Link from "next/link";

export default function HeroSection() {
  return (
    <div className="bg-white font-body relative overflow-hidden">
      <div className="relative min-h-[958px]">
        <div
          className="absolute inset-0 bg-cover bg-center bg-top"
          style={{ backgroundImage: "url('./back.svg')" }}
        />
        <Header />
        <div className="relative z-10 text-center px-4 sm:px-6 lg:px-10 pt-20">
          <h1 className="text-white font-sans font-bold text-3xl sm:text-4xl md:text-5xl lg:text-[56px] leading-tight lg:leading-[68px] tracking-[0.2px] mb-6 max-w-4xl mx-auto">
            Learn Quran Online with Expert Teachers, Anytime, Anywhere
          </h1>
          <p className="text-white max-w-[832px] w-full font-open-sans text-base sm:text-lg md:text-xl leading-[36px] mb-10 max-w-2xl mx-auto">
            Personalized 1-on-1 classes for kids and adults with certified male & female Quran tutors.
          </p>
          <button className="cursor-pointer inline-flex justify-center items-center bg-white text-[#E6943E] font-bold text-lg rounded-full px-8 py-4 shadow-lg transition-all duration-300 hover:bg-[#E6943E] hover:text-white hover:scale-105 hover:shadow-[#E6943E]/40">
            Start Free Trial Today
          </button>
        </div>
        <div className="relative mt-10 sm:mt-16 lg:absolute  [@media(min-width:950px)]:-bottom-30  lg:-bottom-20 lg:left-1/2 lg:-translate-x-1/2 z-10 w-full max-w-[1000px] px-4">
          <div className="grid grid-cols-1 [@media(min-width:950px)]:grid-cols-2 gap-6 place-items-center">
            <FeatureCard
              imageSrc="/icons/rocket.svg"
              title="Noorani Qaida"
              description="Basics for beginners and children"
            />
            <FeatureCard
              imageSrc="/icons/workflow.svg"
              title="Quran with Tajweed"
              description="Learn proper pronunciation & rules"
            />
            <FeatureCard
              imageSrc="/icons/books.svg"
              title="Tafseer & Translation"
              description="Understand meanings deeply"
            />
            <FeatureCard
              imageSrc="/icons/thumbsup.svg"
              title="Islamic Studies for Kids"
              description="Duas, Hadith, and Islamic manners"
            />
          </div>

          <div className="text-center mt-10">
            <Link
              href="/features"
              className="inline-flex items-center gap-2 text-[#E6943E] font-bold text-lg hover:underline font-open-sans"
            >
              Explore all features
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z"
                  clipRule="evenodd"
                />
              </svg>
            </Link>
          </div>
        </div>
      </div>
      <div className="pb-20" />
    </div>
  );
}
