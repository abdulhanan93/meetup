import Header from "@/components/header";
import Section from "@/components/section";


export default function About() {
  return (
    <div>
      <Header />
      <main className="max-w-5xl mx-auto p-4">
        <Section
          title="About Us"
          content="We are dedicated to bringing people together through meaningful events.
Our platform helps you discover meetups that match your interests.
Connect with professionals, hobbyists, and enthusiasts in your city.
Learn new skills through workshops and interactive sessions.
Share your knowledge and experiences with like-minded individuals.
Build lasting friendships and expand your personal network.
Stay updated on the latest trends in technology, startups, and more.
Our goal is to make every meetup engaging and memorable.
Join us and be part of a thriving community!"
          showButton={true}
        />
      </main>
    </div>
  );
}
