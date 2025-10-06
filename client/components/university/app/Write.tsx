/* eslint-disable @next/next/no-img-element */
/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
import dynamic from "next/dynamic";
import "react-quill/dist/quill.snow.css"; // تأكد من استيراد CSS الصحيح
import toast from "react-hot-toast";
import { useEffect, useState } from "react";
import { useCreatePostMutation } from "@/redux/features/post/postApi";
import { useRouter } from "next/router";
import z from "zod";
import imageCompression from 'browser-image-compression';
import slugify from "slugify";


const postSchema = z.object({
  title: z.string().min(1, 'Title is required').max(100, 'Title must be less than 100 characters'),
  desc: z.string().min(1, 'Description is required'), // تغيير `description` إلى `desc`
  category: z.string().min(1, 'Category is required'),
  content: z.string().min(1, 'Content is required'),
  coverImage: z.string().optional(),
  image: z.string().optional(),
  video: z.string().optional(),
});

const ReactQuill = dynamic(() => import("react-quill"), { ssr: false });

const Write: React.FC = () => {
  const [value, setValue] = useState<string>("");  // محتوى المقال
  const [cover, setCover] = useState<any>(null);  // غلاف المقال
  const [img, setImg] = useState<any>("");  // صورة داخل المقال
  const [video, setVideo] = useState<any>("");  // فيديو داخل المقال
  const [progress, setProgress] = useState<number>(0);  // تقدم تحميل الملف
  const [createPost, { isLoading }] = useCreatePostMutation();
  const router = useRouter();

  // تحديث محتوى المقال بالصورة والفيديو
  useEffect(() => {
    if (img?.url) {
      setValue((prev) => prev + `<p><img src="${img.url}" alt="Image" class="image-inside-content" /></p>`);
    }
  }, [img]);

  useEffect(() => {
    if (video?.url) {
      setValue((prev) => prev + `<p><iframe class="ql-video" src="${video.url}" frameBorder="0" allowFullScreen></iframe></p>`);
    }
  }, [video]);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>, type: "cover" | "image" | "video") => {
    const file = e.target.files && e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        toast.error('File is too large. Maximum size is 5MB.');
        return;
      }
  
      try {
        const compressedFile = await imageCompression(file, {
          maxSizeMB: 1, // تحديد الحد الأقصى لحجم الملف
        });
        const reader = new FileReader();
        reader.onloadend = () => {
          const base64File = reader.result as string;
          if (type === "cover") {
            setCover({ url: base64File });
          } else if (type === "image") {
            setImg({ url: base64File });
          } else if (type === "video") {
            setVideo({ url: base64File });
          }
        };
        reader.readAsDataURL(compressedFile);
      } catch (error) {
        toast.error('Error compressing file');
        console.error('Compression error:', error);
      }
    }
  };
 const compressContentImages = async (content: string): Promise<string> => {
  const imageRegex = /<img[^>]+src="([^">]+)"/g;
  let updatedContent = content;
  let match;

  while ((match = imageRegex.exec(content)) !== null) {
    const imageUrl = match[1];
    if (imageUrl) {
      try {
        // تحميل الصورة كـ Blob
        const response = await fetch(imageUrl);
        const blob = await response.blob();

        // إنشاء كائن File من Blob
        const file = new File([blob], "image.jpg", { type: blob.type });

        // ضغط الصورة باستخدام imageCompression
        const compressedFile = await imageCompression(file, {
          maxSizeMB: 1, // الحد الأقصى للحجم
        });

        // تحويل الصورة المضغوطة إلى Base64
        const compressedBase64 = await new Promise<string>((resolve, reject) => {
          const reader = new FileReader();
          reader.onloadend = () => resolve(reader.result as string);
          reader.onerror = reject;
          reader.readAsDataURL(compressedFile);
        });

        // استبدال الرابط القديم بالرابط الجديد
        updatedContent = updatedContent.replace(imageUrl, compressedBase64);
      } catch (error) {
        console.error(`Error compressing image from content: ${imageUrl}`, error);
        toast.error(`Failed to compress an image.`);
      }
    }
  }

  return updatedContent;
};

  

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
  
    const form = e.currentTarget;
  
    // استرجاع الحقول
    const title = (form.elements.namedItem("title") as HTMLInputElement)?.value || "";
    const desc = (form.elements.namedItem("desc") as HTMLTextAreaElement)?.value || "";
    const category = (form.elements.namedItem("category") as HTMLSelectElement)?.value || "";
    const slug = slugify(title, { lower: true, strict: true });
  
    try {
      // ضغط الصور داخل المحتوى
      const compressedContent = await compressContentImages(value);
  
      // التحقق من صحة البيانات باستخدام Zod
      const validationResult = postSchema.safeParse({
        title,
        desc,
        category,
        content: compressedContent,
        coverImage: cover?.url || "",
        image: img?.url || "",
        video: video?.url || "",
        slug,
      });
  
      if (!validationResult.success) {
        let errorMsg = "";
        validationResult.error.issues.forEach((issue) => {
          errorMsg += `${issue.path[0]}: ${issue.message}\n`;
        });
        toast.error(errorMsg);
        return;
      }
  
      // إرسال الطلب
      if (!isLoading) {
        await createPost({
          title,
          desc,
          category,
          content: compressedContent,
          coverImage: cover?.url || "",
          slug,
        }).unwrap();
  
        toast.success("Post has been created successfully!");
       
      }
    } catch (error: any) {
      toast.error(error?.message || "Failed to create the post. Please try again.");
    }
  };
  
  
  
  

  return (
    <div className="h-full md:h-full flex flex-col gap-6 p-6">
      <h1 className="text-2xl font-light text-center">Create a New Post</h1>
      <form onSubmit={handleSubmit} className="flex flex-col gap-6 flex-1 mb-6">
        {/* زر إضافة صورة الغلاف */}
        <button
          type="button"
          className="w-full p-3 bg-blue-500 text-white rounded-lg shadow-md text-sm"
          onClick={() => document.getElementById('coverInput')?.click()}
        >
          Add a cover image
        </button>
        <input
          id="coverInput"
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => handleFileChange(e, "cover")}
        />

        {/* عرض صورة الغلاف بشكل احترافي */}
        {cover?.url && (
          <div className="mt-4">
            <img 
              src={cover.url} 
              alt="Cover" 
              className="w-full h-72 object-cover rounded-xl shadow-lg transition-all duration-300 transform hover:scale-105" 
            />
          </div>
        )}

        {/* الحقل الخاص بالعنوان */}
        <input
          className="p-3 text-2xl font-semibold bg-transparent outline-none border-b-2 border-gray-300"
          type="text"
          placeholder="My Awesome Story"
          name="title"
        />

        {/* حقل اختيار الفئة */}
        <div className="flex items-center gap-4">
          <label htmlFor="category" className="text-sm font-medium">Choose a category:</label>
          <select
            name="category"
            className="p-3 rounded-xl bg-white shadow-md w-full md:w-auto"
          >
            <option value="general">Colleges</option>
            <option value="web-design">University</option>
            <option value="development">Social Service</option>
            <option value="databases">further information</option>
            <option value="seo">Imposrtant links</option>
           
          </select>
        </div>

        {/* حقل الوصف */}
        <textarea
          className="p-4 rounded-xl bg-white shadow-md w-full"
          name="desc"
          placeholder="A Short Description"
        />

        <div className="flex flex-col md:flex-row gap-6">
          <div className="flex flex-col gap-4 md:w-1/4">
            {/* زر إضافة صورة داخل المقال */}
            <button
              type="button"
              className="w-full p-3 bg-blue-500 text-white rounded-lg shadow-md text-sm"
              onClick={() => document.getElementById('imageInput')?.click()}
            >
              Add an Image
            </button>
            <input
              id="imageInput"
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => handleFileChange(e, "image")}
            />

            {/* زر إضافة فيديو داخل المقال */}
            <button
              type="button"
              className="w-full p-3 bg-blue-500 text-white rounded-lg shadow-md text-sm"
              onClick={() => document.getElementById('videoInput')?.click()}
            >
              Add a video
            </button>
            <input
              id="videoInput"
              type="file"
              accept="video/*"
              className="hidden"
              onChange={(e) => handleFileChange(e, "video")}
            />
          </div>

          {/* محرر المحتوى */}
          <ReactQuill
            theme="snow"
            className="flex-1 rounded-xl bg-white shadow-md p-4"
            value={value}  // التأكد من أن القيمة من النوع string
            onChange={setValue}
            readOnly={0 < progress && progress < 100}  // تعطيل التعديل أثناء التحميل
          />
        </div>

        {/* زر إرسال */}
        <button
          disabled={isLoading || (0 < progress && progress < 100)}  // تعطيل الزر أثناء التحميل
          className="bg-blue-800 text-white font-medium rounded-xl mt-6 p-3 w-full md:w-36 disabled:bg-blue-400 disabled:cursor-not-allowed"
        >
          {isLoading ? "Loading..." : "Send"}
        </button>

      </form>
    </div>
  );
};

export default Write;
