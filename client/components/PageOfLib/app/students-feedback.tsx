/* eslint-disable @next/next/no-img-element */
"use client";
import React from "react";

const FEEDBACKS = [
  {
    feedback:
      "The instructors are top-notch, and the hands-on approach to learning is incredibly effective.",
    client: "Jessica Devis",
    title: "Web Developer @ MARKETING DIGITAL LTD.",
    img: "/image/avatar1.jpg",
  },
  {
    feedback:
      "I went from knowing nothing about AI to landing my dream job as a developer.",
    client: "Linde Michel",
    title: "Web Developer @ AI",
    img: "/image/avatar.webp",
  },
  {
    feedback:
      "Books are well structured, helping me build strong thinking and after looking more",
    client: "Misha Stam",
    title: "Web Developer @ APPLE INC.",
    img: "/image/avatar2.jpg",
  },
];

export function StudentsFeedback() {
  return (
    <section className="px-8 py-36 bg-gray-50">
      <div className="container mx-auto">
        <div className="mb-16 flex flex-col items-center w-full text-center">
          <h2 className="text-4xl font-semibold text-gray-800 mb-4">
            What Our Students Are Saying
          </h2>
          <p className="text-lg text-gray-500 mb-12 max-w-3xl">
            Our mission is to empower individuals with the knowledge and skills
            they need to succeed in the world of web development. But don not just
            take our word for it.
          </p>
        </div>
        <div className="grid gap-12 lg:grid-cols-3 md:grid-cols-2 grid-cols-1">
          {FEEDBACKS.map((feedback, key) => (
            <div key={key} className="bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition-shadow">
              <div className="flex items-center mb-6">
                <img
                  src={feedback.img}
                  alt={feedback.client}
                  className="w-16 h-16 rounded-full mr-4"
                />
                <div>
                  <h4 className="text-xl font-semibold text-gray-800">{feedback.client}</h4>
                  <p className="text-sm text-gray-500">{feedback.title}</p>
                </div>
              </div>
              <p className="text-gray-600 mb-6">{feedback.feedback}</p>
              <div className="flex items-center">
                <div className="flex space-x-1">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-star-fill text-yellow-500" viewBox="0 0 16 16">
                    <path d="M3.612 15.443c-.395.2-.847-.091-.732-.536l1.163-4.75-3.596-2.755c-.3-.226-.137-.7.255-.707l4.902-.051L7.28.577c.172-.693 1.22-.693 1.392 0l1.016 4.537 4.902.051c.392.007.555.481.255.707l-3.596 2.755 1.163 4.75c.115.445-.337.736-.732.536l-4.23-2.282-4.23 2.282z"/>
                  </svg>
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-star-fill text-yellow-500" viewBox="0 0 16 16">
                    <path d="M3.612 15.443c-.395.2-.847-.091-.732-.536l1.163-4.75-3.596-2.755c-.3-.226-.137-.7.255-.707l4.902-.051L7.28.577c.172-.693 1.22-.693 1.392 0l1.016 4.537 4.902.051c.392.007.555.481.255.707l-3.596 2.755 1.163 4.75c.115.445-.337.736-.732.536l-4.23-2.282-4.23 2.282z"/>
                  </svg>
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-star-fill text-yellow-500" viewBox="0 0 16 16">
                    <path d="M3.612 15.443c-.395.2-.847-.091-.732-.536l1.163-4.75-3.596-2.755c-.3-.226-.137-.7.255-.707l4.902-.051L7.28.577c.172-.693 1.22-.693 1.392 0l1.016 4.537 4.902.051c.392.007.555.481.255.707l-3.596 2.755 1.163 4.75c.115.445-.337.736-.732.536l-4.23-2.282-4.23 2.282z"/>
                  </svg>
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-star-fill text-yellow-500" viewBox="0 0 16 16">
                    <path d="M3.612 15.443c-.395.2-.847-.091-.732-.536l1.163-4.75-3.596-2.755c-.3-.226-.137-.7.255-.707l4.902-.051L7.28.577c.172-.693 1.22-.693 1.392 0l1.016 4.537 4.902.051c.392.007.555.481.255.707l-3.596 2.755 1.163 4.75c.115.445-.337.736-.732.536l-4.23-2.282-4.23 2.282z"/>
                  </svg>
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-star-fill text-yellow-500" viewBox="0 0 16 16">
                    <path d="M3.612 15.443c-.395.2-.847-.091-.732-.536l1.163-4.75-3.596-2.755c-.3-.226-.137-.7.255-.707l4.902-.051L7.28.577c.172-.693 1.22-.693 1.392 0l1.016 4.537 4.902.051c.392.007.555.481.255.707l-3.596 2.755 1.163 4.75c.115.445-.337.736-.732.536l-4.23-2.282-4.23 2.282z"/>
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default StudentsFeedback;
