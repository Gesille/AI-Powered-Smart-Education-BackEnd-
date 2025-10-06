/* eslint-disable @next/next/no-img-element */
"use client";

function TestimonialSection() {
  return (
    <section className="bg-gradient-to-b from-gray-50 to-white px-6 py-20 lg:py-32">
      <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* الصورة */}
        <div className="relative">
          <div className="absolute inset-0 -z-10 h-full w-full bg-gradient-to-tr from-blue-400 to-purple-400 blur-2xl rounded-3xl"></div>
          <img
            src="/image/blogs/blog6.jpg"
            alt="Testimonial"
            className="w-full rounded-3xl shadow-2xl object-cover"
          />
        </div>

        {/* النصوص والمعلومات */}
        <div className="text-center lg:text-left">
          <p className="text-sm font-semibold text-blue-500 uppercase tracking-wide mb-4">
            Online BOOKSTORE
          </p>
          <h2 className="text-4xl font-extrabold text-gray-800 mb-6 leading-snug">
          Thousands of books await you
          </h2>
          <p className="text-lg text-gray-600 mb-8">
          You can download and read e-books easily from among the latest, most popular and best-selling books.
          </p>

          <ul className="space-y-4 mb-10">
            <li className="flex items-center">
              <span className="flex h-4 w-4 items-center justify-center bg-blue-500 rounded-full mr-3">
                <span className="h-2 w-2 bg-white rounded-full"></span>
              </span>
              <p className="text-gray-600 text-base">
                International books collection in 10 languages
              </p>
            </li>
            <li className="flex items-center">
              <span className="flex h-4 w-4 items-center justify-center bg-blue-500 rounded-full mr-3">
                <span className="h-2 w-2 bg-white rounded-full"></span>
              </span>
              <p className="text-gray-600 text-base">
                Includes official certification
              </p>
            </li>
          </ul>

          <div className="flex items-center gap-6">
            <img
              src="/image/avatar3.jpg"
              alt="Otto Gonzalez"
              className="h-16 w-16 rounded-full shadow-md"
            />
            <div>
              <h4 className="text-lg font-semibold text-gray-800">
              James Joyce
              </h4>
              <p className="text-sm text-gray-500">
              One of the most famous writers in the world
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default TestimonialSection;
