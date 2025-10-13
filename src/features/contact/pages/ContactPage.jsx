import ContactForm from "../components/ContactForm";
import ContactInfo from "../components/ContactInfo";
import ContactMap from "../components/ContactMap";
import contact from "../data/contact.json"

export default function ContactPage() {
  return (
  <div className="container mx-auto max-w-5xl py-8 md:py-10 px-4">
    <div className="grid grid-cols-1 md:grid-cols-[7fr_13fr] gap-8 md:gap-6 items-start">
      <div className="flex flex-col space-y-6 md:space-y-8">
        <ContactMap url={contact.map_embed_url} />
        <ContactInfo data={contact} />     
      </div>

      <div className="mt-8 md:mt-0">
        <ContactForm />
      </div>
    </div>
  </div>

  );
}
