import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Features from "../components/Features";
import LogoStrip from "../components/LogoStrip";
import HowItWorks from "../components/HowItWorks";
import Reasons from "../components/Reasons";
import CTA from "../components/CTA";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Features />
      <LogoStrip />
      <HowItWorks />
      <Reasons />
      <CTA />
      <Footer />
    </>
  );
}
<Link to="/book-demo">
  <button className="cta-btn">→ Book Demo</button>
</Link>

export default Home;