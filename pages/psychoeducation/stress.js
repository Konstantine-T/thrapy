import Layout from "@/components/layout/Layout";
import PageTitle from "@/components/sections/PageTitle";
import StressImpact from "@/components/sections/psychoeducation/StressImpact";

const title = "სტრესი და მისი გავლენა";

export default function PsychoeducationStress() {
  return (
    <Layout headerStyle={1} footerStyle={1} headTitle={title}>
      <PageTitle pageName={title} />
      <StressImpact />
    </Layout>
  );
}
