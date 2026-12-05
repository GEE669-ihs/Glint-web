import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import Showcase from "./components/Showcase"
import SlideSection from "./components/SlideSection"
import { Strip, Problem, Features, Steps, Composition, Pricing, Faq, FinalCta, Footer } from "./components/Sections"

export default function App() {
  return (
    <>
      <a className="skip" href="#keunggulan">Lewati ke konten</a>
      <Navbar />
      <main>
        <SlideSection id="beranda" defaultHeight="100svh" initialVisible>
          <Hero />
        </SlideSection>
        <SlideSection defaultHeight="76px" initialVisible>
          <Strip />
        </SlideSection>
        <SlideSection defaultHeight="100svh">
          <Problem />
        </SlideSection>
        <SlideSection id="botol" defaultHeight="360vh">
          <Showcase />
        </SlideSection>
        <SlideSection id="keunggulan" defaultHeight="100svh">
          <Features />
        </SlideSection>
        <SlideSection id="cara" defaultHeight="100svh">
          <Steps />
        </SlideSection>
        <SlideSection id="komposisi" defaultHeight="100svh">
          <Composition />
        </SlideSection>
        <SlideSection id="harga" defaultHeight="100svh">
          <Pricing />
        </SlideSection>
        <SlideSection id="faq" defaultHeight="100svh">
          <Faq />
        </SlideSection>
        <SlideSection defaultHeight="100svh">
          <div className="slide-final">
            <FinalCta />
            <Footer />
          </div>
        </SlideSection>
      </main>
    </>
  )
}
