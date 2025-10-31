
import Header from "@/components/header"
import Section from "@/components/section";
export default function Contact() {
  return (
    <div>
      <Header />
      <main className="max-w-5xl mx-auto p-4">
        <Section
          title="Contact Form"
          content="Have questions or suggestions? We’d love to hear from you.
Reach out to us anytime through this contact form.
Provide your name, email, and message for a quick response.
Our team is here to assist you with any inquiries.
Stay connected and let us know how we can help!"
          showButton={true}
        />
        <Section
          title="Our Office"
          content="Visit us at our modern and welcoming office space.
Collaborate, connect, and join events in a friendly environment.
We’re always happy to meet and assist our community members!"
          showButton={false}
          imgSrc="/office.jfif"
        />
      </main>
    </div>
  );
}
