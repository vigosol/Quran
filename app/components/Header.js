"use client";
import React, { useState } from "react";
import Link from "next/link";
export default function Header() {
    const [menuOpen, setMenuOpen] = useState(false);
    const NavLink = ({ href, text, className = "" }) => (
        <Link
            href={href}
            className={`text-white font-semibold text-base hover:text-theme-orange transition-colors ${className}`}
            onClick={() => setMenuOpen(false)}
        >
            {text}
        </Link>
    );
    return (
        <header className="relative z-10 px-4 sm:px-6 lg:px-8 pb-10">
            <div className="max-w-7xl mx-auto py-6">
                <nav className="flex items-center justify-between flex-wrap gap-4">
                    <Link href="/" className="flex items-center gap-2">
                        <div className="flex items-center gap-1.5">
                            <div className="flex gap-0.5">
                                <svg xmlns="http://www.w3.org/2000/svg" width="44" height="31" viewBox="0 0 44 31" fill="none">
                                    <g filter="url(#filter0_d_1_194)">
                                        <circle cx="15.1402" cy="13.4579" r="10.0935" fill="#E6943E" />
                                        <circle cx="15.1402" cy="13.4579" r="9.88318" stroke="white" stroke-width="0.420561" />
                                    </g>
                                    <g filter="url(#filter1_d_1_194)">
                                        <circle cx="28.5981" cy="13.4579" r="10.0935" fill="#E6943E" />
                                        <circle cx="28.5981" cy="13.4579" r="9.88318" stroke="white" stroke-width="0.420561" />
                                    </g>
                                    <defs>
                                        <filter id="filter0_d_1_194" x="-6.67572e-06" y="5.96046e-07" width="30.2804" height="30.2804" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
                                            <feFlood flood-opacity="0" result="BackgroundImageFix" />
                                            <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
                                            <feOffset dy="1.68224" />
                                            <feGaussianBlur stdDeviation="2.52336" />
                                            <feComposite in2="hardAlpha" operator="out" />
                                            <feColorMatrix type="matrix" values="0 0 0 0 0.129412 0 0 0 0 0.533333 0 0 0 0 0.905882 0 0 0 0.3 0" />
                                            <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_1_194" />
                                            <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_1_194" result="shape" />
                                        </filter>
                                        <filter id="filter1_d_1_194" x="13.4579" y="5.96046e-07" width="30.2804" height="30.2804" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
                                            <feFlood flood-opacity="0" result="BackgroundImageFix" />
                                            <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
                                            <feOffset dy="1.68224" />
                                            <feGaussianBlur stdDeviation="2.52336" />
                                            <feComposite in2="hardAlpha" operator="out" />
                                            <feColorMatrix type="matrix" values="0 0 0 0 0.129412 0 0 0 0 0.533333 0 0 0 0 0.905882 0 0 0 0.3 0" />
                                            <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_1_194" />
                                            <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_1_194" result="shape" />
                                        </filter>
                                    </defs>
                                </svg>
                            </div>
                            <span className="text-white font-inter text-[10.093px] not-italic font-semibold leading-none">
                                QuranAcademy
                            </span>
                        </div>
                    </Link>
                    <div className="hidden lg:flex items-center gap-8 xl:gap-12">
                        <NavLink href="/" text="Home" className="font-open-sans" />
                        <NavLink href="/courses" text="Courses" className="font-open-sans" />
                        <NavLink href="/why-us" text="Why Us" className="font-open-sans" />
                        <NavLink
                            href="/how-it-works"
                            text="How it Works"
                            className="font-open-sans"
                        />
                        <NavLink href="/contact" text="Contact" className="font-open-sans" />
                    </div>
                    <div className="lg:hidden">
                        <button
                            onClick={() => setMenuOpen(!menuOpen)}
                            className="text-white focus:outline-none"
                        >
                            {menuOpen ? (
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="h-6 w-6"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="2"
                                        d="M6 18L18 6M6 6l12 12"
                                    />
                                </svg>
                            ) : (
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="h-6 w-6"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="2"
                                        d="M4 6h16M4 12h16M4 18h16"
                                    />
                                </svg>
                            )}
                        </button>
                    </div>
                    <button className="cursor-pointer leading-[1] hidden max-w-[131px] w-full max-h-[48px] h-full lg:block rounded-lg bg-[#E6943E] border-2 border-white px-6 py-3 text-white font-bold text-base font-open-sans transition-all duration-300 hover:bg-[#f0a14a]">
                        Free Trial
                    </button>
                </nav>
                {menuOpen && (
                    <div className="lg:hidden mt-4 flex flex-col gap-4 text-center bg-[#183b56]/80 backdrop-blur-sm rounded-lg py-6">
                        <NavLink href="/" text="Home"  className="font-open-sans" />
                        <NavLink href="/courses" text="Courses" className="font-open-sans" />
                        <NavLink href="/why-us" text="Why Us" className="font-open-sans" />
                        <NavLink
                            href="/how-it-works"
                            text="How it Works"
                            className="font-open-sans"
                        />
                        <NavLink href="/contact" text="Contact" className="font-open-sans" />
                        <button className="mx-auto mt-2 rounded-lg leading-[1] bg-theme-orange border-2 border-white px-6 py-3 text-white font-bold text-base hover:bg-opacity-90 transition-all font-open-sans">
                            Free Trial
                        </button>

                    </div>
                )}
            </div>
        </header>
    );
}
