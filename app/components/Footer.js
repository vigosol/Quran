import Link from "next/link";

function Footer() {
  return (
    <footer className="bg-white w-full">
      {/* Top Section */}
      <div className="w-full flex flex-col items-center px-4 sm:px-6 lg:px-8">
        <div className="w-full max-w-[1216px] py-8 sm:py-12 flex flex-col gap-8 sm:gap-12">
          <div className="w-full flex flex-col lg:flex-row items-center justify-between gap-6 lg:gap-0">
            
            {/* Logo + Brand Name */}
            <div className="flex items-center gap-3 lg:flex-1">
              <Link href="/" className="flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" width="44" height="31" viewBox="0 0 44 31" fill="none">
                  <g filter="url(#filter0_d_1_245)">
                    <circle cx="15.1402" cy="13.4577" r="10.0935" fill="#E6943E" />
                    <circle cx="15.1402" cy="13.4577" r="9.88318" stroke="white" strokeWidth="0.420561" />
                  </g>
                  <g filter="url(#filter1_d_1_245)">
                    <circle cx="28.5981" cy="13.4577" r="10.0935" fill="#E6943E" />
                    <circle cx="28.5981" cy="13.4577" r="9.88318" stroke="white" strokeWidth="0.420561" />
                  </g>
                  <defs>
                    <filter id="filter0_d_1_245" x="0" y="0" width="30.2804" height="30.2805" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                      <feFlood floodOpacity="0" result="BackgroundImageFix" />
                      <feColorMatrix in="SourceAlpha" type="matrix"
                        values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                        result="hardAlpha" />
                      <feOffset dy="1.68224" />
                      <feGaussianBlur stdDeviation="2.52336" />
                      <feComposite in2="hardAlpha" operator="out" />
                      <feColorMatrix type="matrix"
                        values="0 0 0 0 0.129412 0 0 0 0 0.533333 0 0 0 0 0.905882 0 0 0 0.3 0" />
                      <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_1_245" />
                      <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_1_245" result="shape" />
                    </filter>
                    <filter id="filter1_d_1_245" x="13.4579" y="0" width="30.2804" height="30.2805" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                      <feFlood floodOpacity="0" result="BackgroundImageFix" />
                      <feColorMatrix in="SourceAlpha" type="matrix"
                        values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                        result="hardAlpha" />
                      <feOffset dy="1.68224" />
                      <feGaussianBlur stdDeviation="2.52336" />
                      <feComposite in2="hardAlpha" operator="out" />
                      <feColorMatrix type="matrix"
                        values="0 0 0 0 0.129412 0 0 0 0 0.533333 0 0 0 0 0.905882 0 0 0 0.3 0" />
                      <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_1_245" />
                      <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_1_245" result="shape" />
                    </filter>
                  </defs>
                </svg>
                <span className="text-[#959EAD] font-normal text-[10px]">QuranAcademy</span>
              </Link>
            </div>

            {/* Navigation Links */}
            <nav className="flex flex-wrap justify-center items-center gap-6 lg:gap-10">
              <Link href="/about" className="text-[#12141D] text-base font-medium hover:text-[#E6943E] transition-colors">About</Link>
              <Link href="/features" className="text-[#12141D] text-base font-medium hover:text-[#E6943E] transition-colors">Features</Link>
              <Link href="/works" className="text-[#12141D] text-base font-medium hover:text-[#E6943E] transition-colors">Works</Link>
              <Link href="/contact" className="text-[#12141D] text-base font-medium hover:text-[#E6943E] transition-colors">Contact</Link>
            </nav>

            {/* Social Icons */}
            <div className="flex justify-center items-center gap-6 lg:flex-1 lg:justify-end">
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter" className="hover:opacity-70 transition-opacity">
                <svg xmlns="http://www.w3.org/2000/svg" width="17" height="13" viewBox="0 0 17 13" fill="none">
                  <path d="M16.0236 1.49275C15.4227 1.75813 14.7884 1.92399 14.1208 2.02351C14.7884 1.62544 15.3225 0.995169 15.5562 0.232206C14.9219 0.597101 14.2209 0.862479 13.4531 1.02834C12.8522 0.398067 11.9843 0 11.0496 0C9.24693 0 7.77811 1.45958 7.77811 3.25088C7.77811 3.51626 7.81149 3.74847 7.87826 3.98067C5.17428 3.84799 2.73736 2.55427 1.10162 0.563929C0.834561 1.06151 0.667649 1.59227 0.667649 2.18937C0.667649 3.31723 1.23515 4.3124 2.13648 4.9095C1.60236 4.87633 1.10162 4.74364 0.634266 4.51143V4.5446C0.634266 6.13687 1.76927 7.46376 3.27148 7.76232C3.00442 7.82866 2.70398 7.86183 2.40354 7.86183C2.20324 7.86183 1.96956 7.82866 1.76927 7.79549C2.20324 9.08921 3.40501 10.0512 4.84045 10.0512C3.70545 10.9137 2.30339 11.4444 0.767796 11.4444C0.500737 11.4444 0.233677 11.4444 0 11.4113C1.46883 12.3401 3.17133 12.8708 5.04075 12.8708C11.083 12.8708 14.3878 7.895 14.3878 3.58261C14.3878 3.44992 14.3878 3.28406 14.3878 3.15137C15.0221 2.72013 15.5896 2.1562 16.0236 1.49275Z" fill="#E6943E" />
                </svg>
              </a>

              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="hover:opacity-70 transition-opacity">
                <svg xmlns="http://www.w3.org/2000/svg" width="10" height="18" viewBox="0 0 10 18" fill="none">
                  <path d="M2.68 17.3491V9.43535H0V6.35121H2.68V4.07675C2.68 1.43726 4.30233 0 6.67186 0C7.80689 0 8.78239 0.0839734 9.06667 0.121507V2.87993L7.42328 2.88067C6.1346 2.88067 5.88507 3.48918 5.88507 4.38213V6.35121H8.95846L8.55829 9.43535H5.88507V17.3491H2.68Z" fill="#E6943E" />
                </svg>
              </a>

              <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="hover:opacity-70 transition-opacity">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
                                        <path d="M9.71429 1.7394C12.308 1.7394 12.6152 1.74906 13.6398 1.79548C14.2558 1.80297 14.8661 1.91538 15.4439 2.12783C15.8629 2.28841 16.2434 2.5344 16.561 2.84997C16.8786 3.16554 17.1261 3.54369 17.2877 3.96008C17.5015 4.53427 17.6146 5.14063 17.6222 5.75281C17.6684 6.77098 17.6786 7.07621 17.6786 9.65359C17.6786 12.231 17.6689 12.5362 17.6222 13.5544C17.6146 14.1666 17.5015 14.7729 17.2877 15.3471C17.1261 15.7635 16.8786 16.1416 16.561 16.4572C16.2434 16.7728 15.8629 17.0188 15.4439 17.1794C14.8661 17.3918 14.2558 17.5042 13.6398 17.5117C12.6156 17.5577 12.3085 17.5678 9.71429 17.5678C7.12011 17.5678 6.81296 17.5581 5.78879 17.5117C5.17273 17.5042 4.56253 17.3918 3.98471 17.1794C3.56568 17.0188 3.18513 16.7728 2.86757 16.4572C2.55 16.1416 2.30245 15.7635 2.14084 15.3471C1.92706 14.7729 1.81393 14.1666 1.8064 13.5544C1.76014 12.5362 1.74996 12.231 1.74996 9.65359C1.74996 7.07621 1.75967 6.77098 1.8064 5.75281C1.81393 5.14063 1.92706 4.53427 2.14084 3.96008C2.30245 3.54369 2.55 3.16554 2.86757 2.84997C3.18513 2.5344 3.56568 2.28841 3.98471 2.12783C4.56253 1.91538 5.17273 1.80297 5.78879 1.79548C6.81342 1.74952 7.12058 1.7394 9.71429 1.7394V1.7394ZM9.71429 0C7.07755 0 6.74542 0.0110321 5.70923 0.0579188C4.90296 0.0738547 4.10526 0.225553 3.35004 0.50656C2.70219 0.749114 2.1154 1.12922 1.63061 1.62035C1.13592 2.10226 0.753086 2.68568 0.508844 3.32987C0.226056 4.08033 0.0733975 4.87302 0.0573606 5.6742C0.0111021 6.70295 0 7.033 0 9.65313C0 12.2733 0.011102 12.6033 0.0582857 13.633C0.0743226 14.4342 0.226982 15.2269 0.509769 15.9773C0.75374 16.6214 1.13626 17.2048 1.63061 17.6868C2.11567 18.1781 2.70278 18.5582 3.35097 18.8006C4.10618 19.0816 4.90389 19.2333 5.71015 19.2493C6.74634 19.2952 7.07709 19.3072 9.71522 19.3072C12.3533 19.3072 12.6841 19.2962 13.7203 19.2493C14.5265 19.2333 15.3242 19.0816 16.0795 18.8006C16.7246 18.5521 17.3104 18.1726 17.7995 17.6863C18.2885 17.2 18.6701 16.6176 18.9197 15.9764C19.2025 15.2259 19.3552 14.4333 19.3712 13.6321C19.4175 12.6033 19.4286 12.2733 19.4286 9.65313C19.4286 7.033 19.4175 6.70295 19.3703 5.67329C19.3543 4.8721 19.2016 4.07941 18.9188 3.32895C18.6748 2.68485 18.2923 2.10143 17.798 1.61943C17.3129 1.12819 16.7258 0.748076 16.0776 0.50564C15.3224 0.224633 14.5247 0.0729354 13.7184 0.0569995C12.6832 0.0110322 12.351 0 9.71429 0Z" fill="#E6943E" />
                                        <path d="M9.714 4.695C8.727 4.695 7.763 4.986 6.942 5.531C6.121 6.075 5.482 6.85 5.104 7.755C4.726 8.661 4.627 9.658 4.82 10.62C5.012 11.581 5.487 12.464 6.184 13.158C6.882 13.851 7.771 14.323 8.739 14.514C9.707 14.706 10.71 14.607 11.622 14.232C12.533 13.857 13.312 13.222 13.86 12.407C14.409 11.591 14.701 10.633 14.701 9.652C14.701 8.338 14.176 7.077 13.24 6.147C12.305 5.218 11.036 4.695 9.714 4.695ZM9.714 12.87C9.073 12.87 8.447 12.681 7.915 12.328C7.382 11.974 6.967 11.472 6.722 10.884C6.477 10.296 6.413 9.649 6.538 9.025C6.663 8.401 6.972 7.827 7.424 7.377C7.877 6.927 8.454 6.621 9.082 6.497C9.711 6.372 10.362 6.436 10.953 6.68C11.544 6.923 12.05 7.336 12.406 7.865C12.762 8.394 12.952 9.016 12.952 9.652C12.952 10.506 12.611 11.324 12.004 11.928C11.397 12.531 10.573 12.87 9.714 12.87Z" fill="#E6943E" />
                                        <circle cx="14.0" cy="5.0" r="1.16" fill="#E6943E" />
                                    </svg>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="w-full flex flex-col items-center px-4 sm:px-6 lg:px-8 pb-6 sm:pb-8">
        <div className="w-full max-w-[1216px] pt-6 sm:pt-8 border-t border-[#E5E7EB] flex flex-col lg:flex-row justify-between items-center">
          <p className="text-[#12141D] font-normal text-sm sm:text-base leading-6 text-center lg:text-left">
            © Copyright 2025, All Rights Reserved
          </p>
          <div className="flex gap-6 mt-4 lg:mt-0">
            <Link href="/privacy-policy" className="text-[#12141D] font-normal text-sm sm:text-base leading-6 hover:text-[#E6943E] transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-[#12141D] font-normal text-sm sm:text-base leading-6 hover:text-[#E6943E] transition-colors">
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
