"use client";
import { useRef, useState, useEffect } from "react";

export default function Questions() {
    const faqItems = [
        {
            question: "How the affiliate programme works?",
            answer:
                "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters.",
        },
        {
            question: "How to create customer panel?",
            answer:
                "Es ist ein lang erwiesener Fakt, dass ein Leser vom Text abgelenkt wird, wenn er sich ein Layout ansieht. Der Punkt, Lorem Ipsum zu nutzen, ist, dass es mehr oder weniger die normale Anordnung von Buchstaben darstellt und somit nach lesbarer Sprache aussieht.",
        },
        {
            question: "How delete my account?",
            answer:
                "You can delete your account anytime from your profile settings. Once deleted, all your data will be permanently removed.",
        },
        {
            question: "How to invite people with referral link?",
            answer:
                "Go to your account dashboard, click on 'Invite Friends', copy your referral link, and share it via email or social media.",
        },
        {
            question: "Is iOS app available for the iPhone?",
            answer:
                "Yes, our iOS app is available on the App Store. Download it to access your account anytime, anywhere.",
        },
    ];

    const [openIndex, setOpenIndex] = useState(1);
    const contentRefs = useRef([]);

    // 👇 Recalculate height after initial render so the default open question expands properly
    useEffect(() => {
        if (openIndex !== null && contentRefs.current[openIndex]) {
            contentRefs.current[openIndex].style.maxHeight =
                contentRefs.current[openIndex].scrollHeight + "px";
        }
    }, [openIndex]);

    const toggle = (i) => {
        if (openIndex === i) {
            // Close
            contentRefs.current[i].style.maxHeight = "0px";
            setOpenIndex(null);
        } else {
            // Close previous
            if (openIndex !== null && contentRefs.current[openIndex]) {
                contentRefs.current[openIndex].style.maxHeight = "0px";
            }
            // Open new
            contentRefs.current[i].style.maxHeight =
                contentRefs.current[i].scrollHeight + "px";
            setOpenIndex(i);
        }
    };

    return (
        <div className="flex flex-col items-center bg-[linear-gradient(180deg,_#F8FBFF_0%,_rgba(250,251,251,0)_100%)] lg:pt-50">
            <div className="flex w-full flex-col items-center gap-8 px-4 sm:px-6 md:px-8">
                <div className="text-center mb-6">
                    <h1 className="text-[36px] sm:text-[28px] md:text-[32px] font-bold opacity-70 text-[#183B56] mb-2">
                        Frequently Asked Questions
                    </h1>
                </div>
                <div className="w-full flex flex-col items-center gap-4">
                    {faqItems.map((item, i) => {
                        const isOpen = openIndex === i;

                        return (
                            <div
                                key={i}
                                className="w-full max-w-[877px] rounded-[10px] bg-white shadow-[0_32.137px_37.808px_0_rgba(185,185,185,0.10)] overflow-hidden transition-all duration-300"
                            >
                                <button
                                    onClick={() => toggle(i)}
                                    className="cursor-pointer flex w-full items-center justify-between px-6 py-5 text-left focus:outline-none"
                                >
                                    <span className="text-[16px] sm:text-[18px] font-medium text-[#111827] font-dm-sans">
                                        {item.question}
                                    </span>
                                    <span className="mt-1 shrink-0">
                                        {isOpen ? (
                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                width="42"
                                                height="42"
                                                viewBox="0 0 42 42"
                                                fill="none"
                                            >
                                                <path
                                                    d="M5 12H19"
                                                    stroke="#E6943E"
                                                    strokeWidth="2"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                />
                                            </svg>
                                        ) : (
                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                width="42"
                                                height="42"
                                                viewBox="0 0 42 42"
                                                fill="none"
                                            >
                                                <path
                                                    d="M12 5V19M19 12H5"
                                                    stroke="#E6943E"
                                                    strokeWidth="2"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                />
                                            </svg>
                                        )}
                                    </span>
                                </button>

                                <div
                                    ref={(el) => (contentRefs.current[i] = el)}
                                    className="px-6 pb-5 text-[14px] sm:text-[15px] text-[#4B5563] font-dm-sans transition-all duration-300 ease-in-out overflow-hidden"
                                    style={{
                                        maxHeight:
                                            openIndex === i
                                                ? contentRefs.current[i]?.scrollHeight + "px"
                                                : "0px",
                                        opacity: isOpen ? 1 : 0,
                                    }}
                                >
                                    {item.answer}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
