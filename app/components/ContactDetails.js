export default function ContactDetails() {
  return (
    <div className="w-full bg-white flex items-center justify-center px-4 py-12">
      <div className="w-full flex justify-center">
        <div className="flex flex-col md:flex-row md:gap-[30px] gap-8 items-center justify-center">
          <div className="flex flex-col max-w-[360px] items-center text-center bg-white/50 rounded-lg p-8">
            <div className="relative w-16 h-16 mb-6 flex items-center justify-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="64"
                height="64"
                viewBox="0 0 64 64"
                fill="none"
                className="absolute"
              >
                <g opacity="0.06">
                  <rect width="64" height="64" rx="16" fill="#E6943E" />
                </g>
              </svg>
              <div className="flex items-center justify-center w-12 h-12 rounded-xl border-3 border-dashed border-[#E5EAF4]">
                <img
                  src="./Icon_Email.svg"
                  alt="Email icon"
                  className="relative z-10"
                />
              </div>
            </div>
            <h2 className="text-[24px] leading-[32px] font-bold tracking-[0.2px] text-[#183B56] mb-3 font-[Inter]">
              Email us
            </h2>
            <p className="text-[16px] leading-[28px] text-[#5A7184] mb-4 font-open-sans max-w-[328px]">
              Email us for general queries, including marketing and partnership opportunities.
            </p>
            <a
              href="mailto:hello@helpcenter.com"
              className="text-[16px] leading-[27.2px] font-bold text-[#E6943E] font-open-sans hover:underline"
            >
              hello@helpcenter.com
            </a>
          </div>
          <div className="flex flex-col max-w-[360px] items-center text-center bg-white/50 rounded-lg p-8">
            <div className="relative w-16 h-16 mb-6 flex items-center justify-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="64"
                height="64"
                viewBox="0 0 64 64"
                fill="none"
                className="absolute"
              >
                <g opacity="0.06">
                  <rect width="64" height="64" rx="16" fill="#E6943E" />
                </g>
              </svg>
              <div className="flex items-center justify-center w-12 h-12 rounded-xl border-3 border-dashed border-[#E5EAF4]">
                <img
                  src="./Phone.svg"
                  alt="Phone icon"
                  className="relative z-10"
                />
              </div>
            </div>
            <h2 className="text-[24px] leading-[32px] font-bold tracking-[0.2px] text-[#183B56] mb-3 font-[Inter]">
              Call us
            </h2>
            <p className="text-[16px] leading-[28px] text-[#5A7184] mb-4 font-open-sans max-w-[328px]">
              Call us to speak to a member of our team. We are always happy to help.
            </p>
            <a href="tel:+12345678900" className="text-[16px] leading-[27.2px] font-bold text-[#E6943E] font-open-sans hover:underline">
              +1 (234) 567-8900
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
