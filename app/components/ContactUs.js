"use client";
import { useState } from "react";
export default function ContactUs() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    course: "",
    country: "Oman",
    message: "",
  });
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
  };
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="relative bg-white overflow-hidden bg-white ">
      <div
        className="absolute inset-0 md:max-h-[740px] max-h-[480px] bg-[url('/Base.svg')] bg-cover bg-center bg-no-repeat"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1440 87"
          fill="none"
          className="absolute top-0 left-0 w-full h-auto"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M1441 -88H0V87C240.167 33.6667 480.333 7 720.5 7C960.667 7 1200.83 33.6667 1441 87V-88Z"
            fill="white"
          />
        </svg>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1440 175"
          fill="none"
          className="absolute bottom-0 left-0 w-full h-auto"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M1440 176H0V0C240 53.3333 480 80 720 80C960 80 1200 53.3333 1440 0V176Z"

            fill="white"
          />
        </svg>
      </div>
      <div className="relative z-10 container mx-auto px-4 py-16 md:py-24 !font-open-sans">
        <div className="text-center py-20">
          <h1 className="font-open-sans text-white text-4xl md:text-5xl lg:text-[56px] font-bold leading-tight mb-4 px-4">
            Start Your Free Trial Class Today
          </h1>
          <p className="font-open-sans text-white text-lg md:text-xl leading-relaxed">
            Fill out the form and our team will contact you within 24 hours.
          </p>
        </div>
        <div className="max-w-[960px] w-full mx-auto">
          <div className="bg-white rounded-lg shadow-[0_10px_35px_rgba(0,0,0,0.03)] p-8 md:p-16">
            <form onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                <div className="flex flex-col gap-3">
                  <label
                    htmlFor="name"
                    className="font-open-sans text-[#5A7184] text-base font-semibold"
                  >
                    Your name*
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Ahmad Adnan"
                    className="w-full h-14 px-5 rounded-lg border border-[#C3CAD9] bg-white text-[#183B56] text-base font-semibold focus:outline-none focus:ring-2 focus:ring-[#E6943E] transition-all"
                  />
                </div>
                <div className="flex flex-col gap-3">
                  <label
                    htmlFor="email"
                    className="text-[#5A7184] text-base font-semibold"
                  >
                    Contact email*
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="w-full h-14 px-5 rounded-lg border border-[#C3CAD9] bg-white text-[#959EAD] text-base font-semibold placeholder:text-[#959EAD] focus:outline-none focus:ring-2 focus:ring-[#E6943E] transition-all"
                  />
                </div>
                <div className="flex flex-col gap-3">
                  <label
                    htmlFor="course"
                    className="font-open-sans text-[#5A7184] text-base font-semibold"
                  >
                    Course name*
                  </label>
                  <input
                    type="text"
                    id="course"
                    name="course"
                    value={formData.course}
                    onChange={handleChange}
                    placeholder="Course name"
                    className="w-full h-14 px-5 rounded-lg border border-[#C3CAD9] bg-white text-[#959EAD] text-base font-semibold placeholder:text-[#959EAD] focus:outline-none focus:ring-2 focus:ring-[#E6943E] transition-all"
                  />
                </div>
                <div className="flex flex-col gap-3">
                  <label
                    htmlFor="country"
                    className="font-open-sans text-[#5A7184] text-base font-semibold"
                  >
                    Country*
                  </label>
                  <div className="relative">
                    <select
                      id="country"
                      name="country"
                      value={formData.country}
                      onChange={handleChange}
                      className="w-full font-open-sans h-14 px-5 pr-10 rounded-lg border border-[#C3CAD9] bg-white text-[#183B56] text-base font-semibold appearance-none focus:outline-none focus:ring-2 focus:ring-[#E6943E] transition-all cursor-pointer"
                    >
                      <option value="Oman">Oman</option>
                      <option value="UAE">UAE</option>
                      <option value="Saudi Arabia">Saudi Arabia</option>
                      <option value="Kuwait">Kuwait</option>
                      <option value="Qatar">Qatar</option>
                      <option value="Bahrain">Bahrain</option>
                    </select>
                    <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none">
                      <svg
                        width="10"
                        height="6"
                        viewBox="0 0 10 6"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M1 1L5 5L9 1"
                          stroke="#183B56"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-3 mt-6 md:mt-8">
                <label
                  htmlFor="message"
                  className="font-open-sans text-[#5A7184] text-base font-semibold"
                >
                  Your message*
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Type your message…."
                  rows={5}
                  className="w-full px-5 py-4 rounded-lg border border-[#C3CAD9] bg-white text-[#959EAD] text-base font-semibold placeholder:text-[#959EAD] focus:outline-none focus:ring-2 focus:ring-[#E6943E] transition-all resize-none"
                />
              </div>
              <p className="font-open-sans text-[#5A7184] text-base leading-7 mt-6">
                By submitting this form you agree to our terms and conditions
                and our Privacy Policy which explains how we may collect, use
                and disclose your personal information including to third
                parties.
              </p>
              <button
                type="submit"
                className="font-open-sans mt-8 max-w-[240px] w-full h-[48px] bg-[#E6943E] hover:bg-[#D8843A] text-white font-bold text-base px-8 py-3 rounded-lg transition-all duration-200 hover:shadow-lg active:scale-95"
              >
                Book My Free Trial
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
