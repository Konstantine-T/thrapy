import Layout from "@/components/layout/Layout"
import PageTitle from "@/components/sections/PageTitle"
import ContactDetail from "@/components/sections/innerpages/ContactDetail"
export default function PageContact3() {
  return (
    <>
    <Layout headerStyle={1} footerStyle={1}>
    <PageTitle pageName="Сontact Details" />

    <ContactDetail />

    </Layout>
    </>
    )
}