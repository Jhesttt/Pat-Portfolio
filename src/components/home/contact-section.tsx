import { Blob } from "@/components/ui/blob";
import { Card } from "@/components/ui/card";
import { SectionHeading } from "@/components/ui/section-heading";
import { ContactForm } from "./contact-form";

export function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative isolate mx-auto mt-3xl w-full max-w-6xl px-md md:mt-4xl md:px-lg"
    >
      <Blob tone="mist" className="absolute -right-10 -top-10 -z-10 h-48 w-64 opacity-70" />
      <div className="grid items-start gap-xl md:grid-cols-[1fr_1.2fr]">
        <SectionHeading
          id="contact-title"
          intro="Have a role, a project or a question? Tell me a little about it and I'll get back to you."
        >
          Say hello
        </SectionHeading>
        <Card>
          <ContactForm />
        </Card>
      </div>
    </section>
  );
}
