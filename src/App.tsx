import { Nav }             from "@/components/Nav"
import { Hero }            from "@/components/Hero"
import { Ticker }          from "@/components/Ticker"
import { Scene3D }         from "@/components/Scene3D"
import { Services }        from "@/components/Services"
import { HorizontalWork }  from "@/components/HorizontalWork"
import { ScrollStory }     from "@/components/ScrollStory"
import { BrandStory }      from "@/components/BrandStory"
import { Stats }           from "@/components/Stats"
import { Process }         from "@/components/Process"
import { Testimonials }    from "@/components/Testimonials"
import { CTA }             from "@/components/CTA"
import { Footer }          from "@/components/Footer"

function App() {
  return (
    <div className="bg-[#080808]">
      <Nav />
      <Hero />
      <Ticker />
      <Scene3D />
      <Services />
      <HorizontalWork />
      <ScrollStory />
      <BrandStory />
      <Stats />
      <Process />
      <Testimonials />
      <CTA />
      <Footer />
    </div>
  )
}

export default App
