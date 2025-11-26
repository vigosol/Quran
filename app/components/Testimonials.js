export default function Testimonial({ quote, avatar, name, title }) {
  return (
    <div
      className="w-full max-w-[750px] 
                 min-h-[60vh] sm:py-15 sm:min-h-[40vh] md:min-h-screen 
                 mx-auto px-4 bg-white flex items-center justify-center"
    >
      <div className="flex flex-col items-center text-center">
        <img src="./quote-left.svg" alt="quote icon" className="w-8 sm:w-10" />

        <div className="flex items-center justify-center min-h-[150px] sm:min-h-[200px] md:min-h-[252px]">
          <p
            className="text-[#B3BAC5] font-hk-grotesk font-normal 
                       text-lg leading-7 
                       sm:text-2xl sm:leading-9 
                       md:text-[32px] md:leading-[48px] 
                       lg:text-[40px] lg:leading-[60px] 
                       tracking-[0.2px] not-italic"
          >
            {quote}
          </p>
        </div>

        <div className="flex items-center gap-4 mt-6">
          <img
            src={avatar}
            alt={name}
            className="w-10 h-10 rounded-full border border-white"
          />
          <div className="text-left">
            <div className="text-black text-base font-semibold font-open-sans">
              {name}
            </div>
            <div className="font-open-sans text-[#5A7184] text-[14px] italic font-[400] leading-normal">
              {title}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
