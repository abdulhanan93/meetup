import Header from "../components/Header";
import Section from "../components/Section";

export default function Events() {
  return (
    <div>
      <Header />
      <main className="max-w-5xl mx-auto p-4">
        <Section
          title="Tech Meetup"
          content="A meetup for tech enthusiasts."
          showButton={true}
        />
        <Section
          title="Startup Meetup"
          content="Networking for startup founders."
          showButton={true}
          imgSrc="/startup.jpg"
        />
      </main>
    </div>
  );
}
