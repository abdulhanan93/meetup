
import Header from "@/components/header";
import Section from "@/components/section";
export default function Home() {
  return (
    <div>
      <Header />
      <main className="max-w-5xl mx-auto p-4">
        <Section
          title="Welcome to Our Meetup Platform"
          content="Discover and join exciting events every week.
Share your interests and grow your network.
Make every meetup a memorable experience!"
          showButton={true}
          imgSrc="/up.jpg"
        />
        <Section
          title="Upcoming Events"
          content="Explore the latest events happening near you.
Join tech meetups, workshops, and networking sessions.
Don’t miss out on opportunities to connect and learn!"
          showButton={true}
          imgSrc="/up1.avif"
        />
      </main>
    </div>
  );
}
