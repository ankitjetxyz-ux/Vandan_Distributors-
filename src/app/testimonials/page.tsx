import type { Metadata } from "next";
import { site } from "@/content/site";
import { testimonials } from "@/content/testimonials";
import { PageShell } from "@/components/PageShell";
import { PageHero } from "@/components/PageHero";
import { TestimonialCard } from "@/components/TestimonialCard";
import { CTASection } from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Testimonials",
  description: "Customer feedback about Vandan Distributors' radiology products and medical imaging print solutions.",
  alternates: { canonical: "/testimonials" },
  openGraph: {
    title: `Testimonials | ${site.brand.name}`,
    description: "Customer feedback about Vandan Distributors' radiology products and medical imaging print solutions.",
    url: "/testimonials",
  },
};

export default function GoogleReviewsPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Customer Testimonials"
        title="Customer feedback"
        description="Feedback about Vandan Distributors' contrast media, films, and medical imaging print solutions."
      />

      <section className="medical-section">
        <div className="testimonials-grid">
          {testimonials.map((t, i) => (
            <TestimonialCard key={t.id} testimonial={t} delay={i * 0.08} />
          ))}
        </div>
      </section>

      <CTASection />
    </PageShell>
  );
}


