import Layout from "@/components/layout/Layout";
import PageTitle from "@/components/sections/PageTitle";
import Burnout from "@/components/sections/psychoeducation/Burnout";

const title = "პროფესიული გადაწვა";

export default function PsychoeducationBurnout() {
  return (
    <Layout headerStyle={1} footerStyle={1} headTitle={title}>
      <PageTitle pageName={title} />
      <Burnout />
    </Layout>
  );
}
