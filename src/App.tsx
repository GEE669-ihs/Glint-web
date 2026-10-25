import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import Showcase from "./components/Showcase"
import { Strip, Problem, Features, Steps, Composition, Pricing, Faq, FinalCta, Footer } from "./components/Sections"

export default function App() {
  return (
    <>
      <a className="skip" href="#keunggulan">Lewati ke konten</a>
      <Navbar />
      <main>
        <Hero />
        <Strip />
        <Problem />
        <Showcase />
        <Features />
        <Steps />
        <Composition />
        <Pricing />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </>
  )
}
