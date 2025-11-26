import Image from "next/image";

export default function FeatureCard({ imageSrc, title, description }) {
  return (
    <div className="bg-white max-w-[466px] w-full min-h-[161px] rounded-2xl border border-[#E5EAF4] shadow-[0_15px_35px_0_rgba(0,0,0,0.05)] p-8 hover:shadow-xl transition-shadow">
      <div className="flex items-start gap-6">
        <div className="flex items-center justify-center w-12 h-12 rounded-xl border-3 border-dashed border-[#E5EAF4]">
          <Image
            src={imageSrc}
            alt={title}
            width={32}
            height={32}
            className="w-8 h-8"
          />
        </div>

        {/* Text Content */}
        <div>
          <h3 className="text-[#183B56] font-bold text-xl sm:text-[22px] leading-[33px] tracking-[0.2px]">
            {title}
          </h3>
          <p className="text-[#5A7184] font-open-sans text-base sm:text-lg leading-8 mt-1">
            {description}
          </p>
        </div>
      </div>
    </div>
  );
}
