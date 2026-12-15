import Layout from "@/components/layout/Layout"
import Banner from "@/components/sections/home/Banner"
import Service from "@/components/sections/home/Service"
import About from "@/components/sections/home/About"
import Pricing from "@/components/sections/home/Pricing"
import Testimonial from "@/components/sections/home/Testimonial"
import Contact from "@/components/sections/home/Contact"
import NewsGrid from "@/components/sections/home/NewsGrid"
import Faq from "@/components/sections/home/Faq"
import Contact2 from "@/components/sections/home/Contact2"


export default function Home() {

  return (
    <>
      <Layout headerStyle={1} footerStyle={1}>
        <Banner />
        <Service />
        <About />
        <Pricing />
        <Testimonial />
        <Contact />
        <NewsGrid />
        <Faq />
        <Contact2 />

      </Layout>
    </>
  )
}