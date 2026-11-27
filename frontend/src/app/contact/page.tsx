import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import PageIntro from "@/components/PageIntro";
import ProfileLinks from "@/components/ProfileLinks";

export const metadata: Metadata = { title: "Contact", description: "Send a message about projects, internships or collaboration." };

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-page px-5 py-16">
      <PageIntro title="Contact">
        Questions about a project, or interested in working together? Send a message and I will read it.
      </PageIntro>
      <div className="mt-12 grid gap-12 md:grid-cols-[1fr_16rem]">
        <div className="max-w-xl"><ContactForm /></div>
        <div>
          <ProfileLinks />
        </div>
      </div>
    </div>
  );
}
