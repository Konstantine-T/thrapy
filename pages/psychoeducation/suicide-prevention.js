import Layout from "@/components/layout/Layout";
import PageTitle from "@/components/sections/PageTitle";
import SuicidePrevention from "@/components/sections/psychoeducation/SuicidePrevention";

const title = "სუიციდის პრევენცია";

export default function PsychoeducationSuicidePrevention() {
  return (
    <Layout headerStyle={1} footerStyle={1} headTitle={title}>
      <PageTitle pageName={title} />
      <SuicidePrevention />
    </Layout>
  );
}
