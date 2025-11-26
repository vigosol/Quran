export default function WorkingProcedure() {
  return (
    <div className="flex items-center justify-center p-4 md:p-8 [@media(max-width:1200px)]:py-30">
      <div className="w-full max-w-[1088px]">
        <div className="flex flex-col items-center gap-4 mb-12 md:mb-16">
          <h1 className="text-[#183B56] font-bold text-3xl md:text-4xl leading-tight text-center">
            How it works
          </h1>
          <p className="text-[#5A7184] font-open-sans text-base md:text-lg text-center">
            Simple 3-Step Process
          </p>
        </div>
        <div className="relative bg-white border-t-[4px] border-[#1565D8] rounded-t-[8px] rounded-b-[16px] shadow-[0_10px_35px_0_rgba(0,0,0,0.03)]">          <div className="flex flex-col md:flex-row justify-between items-stretch">
          <div className="flex flex-col items-center text-center p-8 md:p-12 flex-1">
            <div className="w-12 h-[27px] rounded-full bg-[#E6943E] flex items-center justify-center mb-6">
              <span className="text-white font-bold text-2xl">1</span>
            </div>
            <h2 className="text-[#183B56] font-bold text-xl md:text-2xl mb-4">
              Book a Free Trial
            </h2>
            <p className="text-[#5A7184] font-openSans text-base md:text-lg leading-8">
              Fill out the form and schedule your first class.
            </p>
          </div>
          <div className="hidden md:flex items-center">
            <div className="w-px h-[271px] bg-[#E5EAF4]/50" />
          </div>
          <div className="flex flex-col items-center text-center p-8 md:p-12 flex-1">
            <div className="w-12 h-[27px] rounded-full bg-[#E6943E] flex items-center justify-center mb-6">
              <span className="text-white font-bold text-2xl">2</span>
            </div>
            <h2 className="text-[#183B56] font-bold text-xl md:text-2xl mb-4">
              Meet Your Teacher
            </h2>
            <p className="text-[#5A7184] font-openSans text-base md:text-lg leading-8">
              Get connected with a qualified tutor.
            </p>
          </div>
          <div className="hidden md:flex items-center">
            <div className="w-px h-[271px] bg-[#E5EAF4]/50" />
          </div>
          <div className="flex flex-col items-center text-center p-8 md:p-12 flex-1">
            <div className="w-12 h-[27px] rounded-full bg-[#E6943E] flex items-center justify-center mb-6">
              <span className="text-white font-bold text-2xl">3</span>
            </div>
            <h2 className="text-[#183B56] font-bold text-xl md:text-2xl mb-4">
              Start Learning
            </h2>
            <p className="text-[#5A7184] font-openSans text-base md:text-lg leading-8">
              Enjoy personalized 1-on-1 Quran lessons.
            </p>
          </div>
        </div>
        </div>
      </div>
    </div>
  );
}
