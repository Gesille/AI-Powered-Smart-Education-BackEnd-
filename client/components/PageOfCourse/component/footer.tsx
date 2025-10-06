"use client";

const LINKS = [
  {
    title: "Company",
    items: ["About Us", "Careers", "Premium Tools", "Blog"],
  },
  {
    title: "Pages",
    items: ["Login", "Register", "FAQ", "courses"],
  },
  {
    title: "Legal",
    items: ["Terms", "Privacy", "Team", "About Us"],
  },
];

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="px-8 pt-24 pb-8 bg-gray-50">
      <div className="container max-w-6xl flex flex-col mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 !w-full">
          <div className="flex col-span-2 items-center gap-10 mb-10 lg:mb-0 md:gap-36">
            {LINKS.map(({ title, items }) => (
              <ul key={title}>
                <h6 className="text-lg font-semibold text-blue-900 mb-4">{title}</h6>
                {items.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="py-1 font-normal text-gray-700 transition-colors hover:text-gray-900"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            ))}
          </div>
          <div>
            <h6 className="text-lg font-semibold mb-3 text-left">Subscribe</h6>
            <p className="text-gray-500 font-normal mb-4 text-base">
              Get access to subscriber exclusive deals and be the first who gets informed about fresh sales.
            </p>
            <small className="font-medium mb-2 text-left">Your Email</small>
            <div className="flex mb-3 flex-col lg:flex-row items-start gap-4">
              <div className="w-full">
                <input
                  type="email"
                  placeholder="Email"
                  className="w-full p-3 border border-gray-300 rounded-md text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <p className="font-medium mt-3 text-sm text-gray-500 text-left">
                  I agree to the{" "}
                  <a
                    href="#"
                    className="font-bold underline hover:text-gray-900 transition-colors"
                  >
                    Terms and Conditions
                  </a>
                </p>
              </div>
              <button className="bg-gray-200 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-300 transition-colors w-full lg:w-auto">
                Subscribe
              </button>
            </div>
          </div>
        </div>
        <p className="text-gray-700 mt-16 font-normal text-center">
          &copy; {CURRENT_YEAR} Made By{" "}
         
            giselle
    {" "}
         
          
        </p>
      </div>
    </footer>
  );
}

export default Footer;
