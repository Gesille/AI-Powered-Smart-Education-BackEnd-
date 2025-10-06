import Image from "next/image";

interface CourseCardProps {
  img: string;
  tag: string;
  title: string;
  desc: string;
  label: string;
}

export function CourseCard({ img, tag, title, desc, label }: CourseCardProps) {
  return (
    <div className="border rounded-lg shadow-lg overflow-hidden">
      <div className="h-64 overflow-hidden">
        <Image
          width={768}
          height={768}
          src={img}
          alt={title}
          className="h-full w-full object-cover transform scale-110"
        />
      </div>
      <div className="p-6">
        <div className="mb-2 text-sm text-gray-500">{tag}</div>
        <a
          href="#"
          className="text-xl font-bold text-gray-800 hover:text-blue-500 transition-colors"
        >
          {title}
        </a>
        <p className="mt-4 mb-6 text-gray-600">{desc}</p>
        <button className="px-4 py-2 border rounded-md text-blue-500 border-blue-500 hover:bg-blue-500 hover:text-white transition">
          {label}
        </button>
      </div>
    </div>
  );
}

export default CourseCard;
