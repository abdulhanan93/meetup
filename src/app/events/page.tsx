import Header from "@/components/header";
import Section from "@/components/section";


export default function Events() {
  return (
    <div>
      <Header />
      <main className="max-w-5xl mx-auto p-4">
        <Section
          title="Tech Meetup"
          content="Join fellow tech enthusiasts for an exciting meetup.
Explore the latest trends in software, AI, and startups.
Engage in hands-on workshops and interactive sessions.
Network with professionals and expand your connections.
Share ideas, learn, and have fun with like-minded people!"
          showButton={true}
        />
        <Section
          title="Startup Meetup"
          content="Connect with aspiring founders and startup enthusiasts.
Learn from experienced entrepreneurs and industry leaders.
Discover innovative ideas and emerging business trends.
Participate in networking sessions to grow your contacts.
Share your own startup journey and gain valuable feedback.
Collaborate, learn, and take your startup vision to the next level!"
          showButton={true}
          imgSrc="/up2.png"
        />
      </main>
    </div>
  );
}
