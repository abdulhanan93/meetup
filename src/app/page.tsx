import Header from "./components/Header";
import Section from "./components/Section";

export default function Home() {
  return (
    <div>
      <Header />
      <main className="max-w-5xl mx-auto p-4">
        <Section
          title="Welcome to Our Meetup Platform"
          content="Join events and connect with like-minded people!"
          showButton={true}
          imgSrc="/meetup1.jpg"
        />
        <Section
          title="Upcoming Events"
          content="Check out the latest events in your area."
          showButton={true}
          imgSrc="/meetup2.jpg"
        />
      </main>
    </div>
  );
}
