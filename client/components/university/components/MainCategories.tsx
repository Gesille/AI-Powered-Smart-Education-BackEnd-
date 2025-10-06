import Link from "next/link"; // استبدال Link من react-router-dom بـ Link من next/link
import Search from "./Search";

const MainCategories: React.FC = () => {
  
  return (
    <div className="hidden md:flex bg-white rounded-3xl xl:rounded-full p-4 shadow-lg items-center justify-center gap-8">
      {/* links */}
      <div className="flex-1 flex items-center justify-between flex-wrap">
        <Link href="/university" className="bg-blue-800 text-white rounded-full px-4 py-2">
          All Posts
        </Link>
        <Link href="/university?cat=colleges" className="hover:bg-blue-50 rounded-full px-4 py-2">
          Colleges
        </Link>
        <Link href="/university?cat=university" className="hover:bg-blue-50 rounded-full px-4 py-2">
          University
        </Link>
        <Link href="/university?cat=social_services" className="hover:bg-blue-50 rounded-full px-4 py-2">
          Social Services
        </Link>
        <Link href="/university?cat=further_information" className="hover:bg-blue-50 rounded-full px-4 py-2">
          Further Information
        </Link>
        <Link href="/university?cat=important_links" className="hover:bg-blue-50 rounded-full px-4 py-2">
          Important Links
        </Link>
      </div>
      <span className="text-xl font-medium">|</span>
      {/* search */}
      <Search />
    </div>
  );
};

export default MainCategories;
