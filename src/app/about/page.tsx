import Header from "../components/Header";
import Section from "../components/Section";

export default function About() {
  return (
    <div>
      <Header />
      <main className="max-w-5xl mx-auto p-4">
        <Section
          title="About Us"
          content="We connect people through meaningful events."
          showButton={true}
        />
      </main>
    </div>
  );
}
