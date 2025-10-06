import { useRouter } from "next/router";
import { useState } from "react";

const Search: React.FC = () => {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [isFocused, setIsFocused] = useState(false);  // للتحكم في تأثير التركيز على الحقل

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && query.trim()) {
      const currentQuery = { ...router.query, search: query };

      router.push({
        pathname: "/Post",
        query: currentQuery,
      });
    }
  };

  return (
    <div
      className={`bg-gray-100 p-2 rounded-full flex items-center gap-2 transition-all duration-300 ${
        isFocused ? "bg-white shadow-lg border-2 border-blue-500" : ""
      }`}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        width="20"
        height="20"
        fill="none"
        stroke={isFocused ? "#007bff" : "gray"}
        className="transition-all duration-300"
      >
        <circle cx="10.5" cy="10.5" r="7.5" />
        <line x1="16.5" y1="16.5" x2="22" y2="22" />
      </svg>
      <input
        type="text"
        placeholder="Search for posts..."
        className="bg-transparent outline-none flex-1"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onKeyDown={handleKeyPress}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
      />
    </div>
  );
};

export default Search;
