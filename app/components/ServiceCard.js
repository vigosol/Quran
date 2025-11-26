export default function ServiceCard({ image, title, alt }) {
  return (
    <div className="relative h-[278px] lg:max-w-[265px] !w-[265px] rounded-[8px] overflow-hidden group">
      <div className="absolute inset-0 bg-[#D9D9D9]" />
      <img
        src={image}
        alt={alt}
        className="absolute inset-0 w-full h-full object-cover"
        style={{ objectPosition: "center" }}
      />
      <div
        className="absolute inset-0 rounded-[8px]"
        style={{
          background:
            "linear-gradient(180deg, rgba(24, 59, 86, 0.00) 0%, #152532 100%)",
        }}
      />
      <div className="absolute bottom-0 left-0 right-0 p-6">
        <span className="text-white font-inter text-[24px] font-semibold leading-[32px] whitespace-pre-line">
          {title}
        </span>
      </div>
    </div>
  );
}
