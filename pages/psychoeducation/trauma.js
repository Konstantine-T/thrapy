import Layout from "@/components/layout/Layout";
import PageTitle from "@/components/sections/PageTitle";
import Trauma from "@/components/sections/psychoeducation/Trauma";

const title = "ტრავმის ბუნება";

export default function PsychoeducationTrauma() {
  return (
    <Layout headerStyle={1} footerStyle={1} headTitle={title}>
      <PageTitle pageName={title} />
      <Trauma />
    </Layout>
  );
}
