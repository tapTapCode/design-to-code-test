import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Newsletter from "@/components/Newsletter";
import Services from "@/components/Services";
import BoardCertified from "@/components/BoardCertified";
import Partners from "@/components/Partners";
import Process from "@/components/Process";
import Testimonials from "@/components/Testimonials";
import Offices from "@/components/Offices";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="min-w-0 overflow-x-clip">
        <Hero />
        <Newsletter />
        <Services />
        <BoardCertified />
        <Partners />
        <Process />
        <Testimonials />
        <Offices />
      </main>
      <Footer />
    </>
  );
}
