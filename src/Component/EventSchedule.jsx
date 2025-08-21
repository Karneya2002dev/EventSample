import React, { useState } from "react";
import EventCard from "./EventCard";

const days = ["Day 01", "Day 02", "Day 03"];
const eventsData = {
  "Day 01": [
    {
      title: "Events That Leave a Impression",
      description: "A curated collection of professional work.",
      img: "https://images.squarespace-cdn.com/content/v1/65d3c0aefe9b024b40b6fa20/2ee6b2ba-a2fd-4006-85d9-0e2b50f68869/ChatGPT+Image+Apr+1%2C+2025%2C+03_30_01+PM.png",
      time: "10 AM to 10 PM",
      date: "18 April 2024",
      location: "Dhaka, Bangladesh",
    },
  ],
  "Day 02": [
    {
      title: "Sparkle & Shine on Celebrations",
      description: "Interactive experience with joy & colors.",
      img: "https://brassanimals.com/wp-content/uploads/2024/03/New_Years_Eve_Party_Decoration_t_deb6eb61-218f-4b38-984e-e5714d6d6153.png",
      time: "10 AM to 10 PM",
      date: "19 April 2024",
      location: "Dhaka, Bangladesh",
    },
  ],
  "Day 03": [
    {
      title: "Sparkle & Shine Events",
      description: "An unforgettable experience with music.",
      img: "https://content.jdmagicbox.com/v2/comp/mumbai/x3/022pxx22.xx22.120211204037.a2x3/catalogue/s-s-events-planner-sion-mumbai-wedding-decorators-dx3i25m11f.jpg",
      time: "10 AM to 10 PM",
      date: "20 April 2024",
      location: "Dhaka, Bangladesh",
    },
  ],
};

function EventSchedule() {
  const [activeDay, setActiveDay] = useState("Day 01");

  return (
    <section className="px-8 py-16">
      <h2 className="text-3xl font-bold mb-6">Follow Event Schedule</h2>

      {/* Day Tabs */}
      <div className="flex gap-4 mb-8">
        {days.map((day) => (
          <button
            key={day}
            className={`px-4 py-2 rounded-full ${
              activeDay === day ? "bg-purple-600 text-white" : "bg-gray-800 text-gray-400"
            }`}
            onClick={() => setActiveDay(day)}
          >
            {day}
          </button>
        ))}
      </div>

      {/* Events List */}
      <div className="grid gap-6">
        {eventsData[activeDay].map((event, index) => (
          <EventCard key={index} {...event} />
        ))}
      </div>
    </section>
  );
}

export default EventSchedule;
