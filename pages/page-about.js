import Layout from "@/components/layout/Layout"
import PageTitle from "@/components/sections/PageTitle"
import About from "@/components/sections/home/About"
import AboutFunfact from "@/components/sections/innerpages/AboutFunfact"
import Certificate from "@/components/sections/innerpages/Certificate"
import Work from "@/components/sections/innerpages/Work"
import Offers from "@/components/sections/innerpages/Offers"
import Gallery2 from "@/components/sections/innerpages/Gallery2"
import Contact5 from "@/components/sections/innerpages/Contact5"
export default function PageAbout() {
  return (
    <>
    <Layout headerStyle={1} footerStyle={1}>
    <PageTitle pageName="About" />

    <About />
    <AboutFunfact />
    <Certificate />
    <Work />
    <Offers />
    <Gallery2 />
    <Contact5 />
    
    </Layout>
    </>
    )
}