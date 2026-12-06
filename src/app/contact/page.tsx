import { createMetadata } from "@/lib/metadata";
import ContactForm from "./ContactForm";

export const metadata = createMetadata({
  title: "Contact Us",
  description:
    "Schedule a consultation with Horizon Building Company, a licensed LA general contractor for owners, developers and businesses. Call (619) 315-1504.",
  path: "/contact",
});

export default function ContactPage() {
  return <ContactForm />;
}
