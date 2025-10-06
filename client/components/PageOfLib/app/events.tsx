"use client";

import React from "react";
import EventCard from "../component/event-card";


const EVENTS = [
  {
    img: "/image/blogs/hq720.jpg",
    title: "The future of photoshop in our digital world",
    desc: "Discover the latest trends and innovations shaping the future of photoshop.",
    buttonLabel: "More Info",
  },
  {
    img: "/image/blogs/blog2.avif",
    title: "AI Story Learning Apps",
    desc: "Artificial intelligence can use story learning technology to analyze data and extract valuable patterns and information.",
    buttonLabel: "More Info",
  },
  {
    img: "/image/blogs/blog3.jpg",
    title: "AI Revolution in Medicine",
    desc: "AI-supported medical writing systems and clinical decision support systems help these technologies improve productivity, relieve the administrative burden of doctors.",
    buttonLabel: "More Info",
  },
  {
    img: "/image/blogs/blog4.svg",
    title: "Web Accessibility: Building Inclusive Websites",
    desc: "Industry experts will discuss the importance of inclusive design and share strategies for creating websites.",
    buttonLabel: "More Info",
  },
];

export function Events() {
  return (
    <section className="py-20 px-6">
      <div className="container mx-auto text-center mb-12">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">Upcoming Books</h2>
        <p className="text-gray-600 max-w-3xl mx-auto">
        Join our community books events designed to share insights, trends,
        and real-world experiences.
        </p>
      </div>
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-4">
        {EVENTS.map((props, idx) => (
          <EventCard key={idx} {...props} />
        ))}
      </div>
    </section>
  );
}

export default Events;
