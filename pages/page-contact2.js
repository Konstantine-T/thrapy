import Layout from "@/components/layout/Layout"
import PageTitle from "@/components/sections/PageTitle"
import ContactInfo from "@/components/sections/innerpages/ContactInfo"
export default function PageContact2() {
  return (
    <>
    <Layout headerStyle={1} footerStyle={1}>
    <PageTitle pageName="Contact Information" />

    <ContactInfo />
    
    </Layout>
    </>
    )
}