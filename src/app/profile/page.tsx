import Header from "@/components/header";
import Section from "@/components/section"

export default function Profile() {
  return (
    <div>
      <Header />
      <main className="max-w-5xl mx-auto p-4">
        <Section
          title="Your Profile"
          content="Manage your events and settings."
          showButton={true}
        />
        <Section
          title="Your RSVPs"
          content="Keep track of all the events you’ve signed up for.
View upcoming meetups and workshops at a glance.
See the dates, times, and locations of each event.
Manage your participation and update your RSVP status.
Receive reminders for events you don’t want to miss.
Stay organized and never forget a networking opportunity.
Connect with other attendees before the event.
Make the most out of every meetup you join!"
          showButton={true}
        />
      </main>
    </div>
  );
}
