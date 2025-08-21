import React from "react";

function EventCard({ title, description, img, time, date, location }) {
  return (
    <div className="flex bg-gray-900 rounded-lg p-4 items-center">
      <img src={img} alt={title} className="w-40 h-28 object-cover rounded-lg mr-6" />
      <div className="flex-1">
        <h3 className="text-xl font-semibold">{title}</h3>
        <p className="text-gray-400 text-sm">{description}</p>
        <p className="text-gray-500 mt-2">{time} | {date}</p>
        <p className="text-gray-500">{location}</p>
      </div>
      <button className="ml-6 bg-purple-600 px-4 py-2 rounded-lg">Buy Ticket</button>
    </div>
  );
}

export default EventCard;
