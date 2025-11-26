import HeroSection from "./components/HeroSection";
import ContactUs from "./components/ContactUs";
import Questions from "./components/Questions";
import Services from "./components/Services";
import Footer from "./components/Footer";
import WorkingProcedure from "./components/WorkingProcedure";
import Testimonial from "./components/Testimonials";
import ContactDetails from "./components/ContactDetails";
export default function Home() {
  return (
    <>
      <main className="relative bg-white overflow-hidden">
        <HeroSection />
        <Services />
        <svg
  xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 1440 178"
  fill="none"
  className="w-full h-auto"
  preserveAspectRatio="none"
>
  <path
    fillRule="evenodd"
    clipRule="evenodd"
    d="M1440 177.563H0V0C240 54.1144 480 81.1716 720 81.1716C960 81.1716 1200 54.1144 1440 0V177.563Z"
    fill="#F8FBFF"
  />
</svg>

        <div className="bg-[linear-gradient(180deg,_#F8FBFF_0%,_rgba(250,251,251,0)_100%)] ">
          <WorkingProcedure />
          <Questions />
        </div>
        <Testimonial
          quote="Builds can be the most awful sinkhole for teams to waste their time with - library is a serious win for any project"
          avatar="./Avatar.svg"
          name="Bryan Arnoldy"
          title="Senior JavaScript Developer"
        />
        <ContactUs />
        <ContactDetails />
        <Footer />
      </main>
    </>
  );
}
