import Layout from "@/components/layout/Layout";
import PageTitle from "@/components/sections/PageTitle";
import AnxietyScreening from "@/components/sections/interactive/AnxietyScreening";

const title = "შფოთვითი აშლილობის სკრინინგი";

export default function InteractiveAnxietyScreening() {
  return (
    <Layout headerStyle={1} footerStyle={1} headTitle={title}>
      <PageTitle pageName={title} />
      <AnxietyScreening />
    </Layout>
  );
}
