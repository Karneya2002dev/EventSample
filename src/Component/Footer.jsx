import React from "react";

function Footer() {
  return (
    <footer className="bg-black px-8 py-12 grid md:grid-cols-4 gap-8 text-gray-400">
      <div>
        <h3 className="text-white text-xl font-bold mb-3">EventFlow</h3>
        <p>Follow us on social media</p>
      </div>
      <div>
        <h4 className="text-white font-semibold mb-2">Quick Links</h4>
        <ul>
          <li>About Us</li>
          <li>Service</li>
          <li>Online Ticket</li>
          <li>Blog Post</li>
          <li>Contact Us</li>
        </ul>
      </div>
      <div>
        <h4 className="text-white font-semibold mb-2">Our Company</h4>
        <ul>
          <li>Jubilee Events</li>
          <li>Inspire and Delight</li>
          <li>Enchanted Gatherings</li>
          <li>Eventful Ventures</li>
        </ul>
      </div>
      <div>
        <h4 className="text-white font-semibold mb-2">Contact</h4>
        <p>Email: example@gmail.com</p>
        <p>Phone: +91 9876543210</p>
        <p>Location: Dhaka, Bangladesh</p>
      </div>
    </footer>
  );
}

export default Footer;
