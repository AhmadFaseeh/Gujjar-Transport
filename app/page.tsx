import { Container } from "@/components/ui/container";
import { SectionTitle } from "@/components/ui/section-title";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#f8f6ef]">
      <Container className="py-20 sm:py-28">
        <SectionTitle
          eyebrow="Foundation ready"
          title="A premium logistics platform foundation is now in place."
          description="The reusable architecture, navigation, footer, and shared design system for Gujjar Transport have been prepared for the upcoming sections."
          align="center"
          className="mx-auto"
        />
      </Container>
    </div>
  );
}
