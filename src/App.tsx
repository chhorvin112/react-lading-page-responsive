import { AboutUs } from "./components/sections/AboutUs"
import { Brands } from "./components/sections/Brands"
import { Hero } from "./components/sections/Hero"
import { Pricing } from "./components/sections/Pricing"
import { Services } from "./components/sections/Services"
import { Layout } from "./components/shared/Layout"
import { CTA } from "../src/components/sections/CallToAction"
import { Footer } from "./components/sections/Footer"

function App() {

  return (
    
      <Layout title="EdgeAI" >
        <Hero/>
        <Brands/>
        <Services/>
        <AboutUs/>
        <Pricing/>
        <CTA/>
        <Footer/>
      </Layout>
  )
}

export default App
