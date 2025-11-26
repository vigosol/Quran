import ServiceCard from "./ServiceCard";
export default function Services() {
    const cards = [
        {
            image:
                "./card1.png",
            alt: "Clock representing flexible timings",
            title: "Qualified male & female tutors",
        },
        {
            image:
                "./card2.png",
            alt: "Two people in an interactive session",
            title: "Flexible timings for all time zones",
        },
        {
            image:
                "./card3.png",
            alt: "Quran teacher guiding a student",
            title: "Interactive 1-on-1 sessions",
        },
        {
            image:
                "./card4.png",
            alt: "Learning on digital devices",
            title: "Affordable Packages",
        },
    ];

    return (
        <div className="bg-white py-30 px-4 sm:px-6 lg:px-8">
            <div className="mx-auto">
                <div className="flex flex-col items-center justify-center text-center gap-6 max-w-[963px] mx-auto">
                    <h1 className="text-[var(--Neutral-100,#0A0A0A)] font-inter text-[36px] not-italic font-medium leading-[135%] tracking-[-1.08px]">
                        Why Choose Our Online Quran Academy?
                    </h1>
                    <p className="text-[var(--Neutral-80,#616161)] font-inter text-[20px] not-italic font-normal leading-[160%] tracking-[-0.4px] max-w-[800px]">
                        We are dedicated to making Quran learning easy, flexible, and accessible for everyone worldwide.
                        Our team of certified teachers focuses on proper Tajweed, Tafseer, and memorization, tailored to
                        each student's pace and age.
                    </p>
                </div>
                <div className="justify-items-center md:justify-items-center grid grid-cols-1 pt-16 md:grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-8 max-w-[1440px] mx-auto px-38">
                    {cards.map((card, index) => (
                        <ServiceCard key={index} {...card} />
                    ))}
                </div>
            </div>
        </div>
    );
}
