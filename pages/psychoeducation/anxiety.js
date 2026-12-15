import Layout from "@/components/layout/Layout";
import PageTitle from "@/components/sections/PageTitle";
import AnxietyPanic from "@/components/sections/psychoeducation/AnxietyPanic";

const title = "შფოთვა და პანიკური შეტევები";

export default function PsychoeducationAnxiety() {
  return (
    <Layout headerStyle={1} footerStyle={1} headTitle={title}>
      <PageTitle pageName={title} />
      <AnxietyPanic />
    </Layout>
  );
}
