import Image from "next/image";

function Hero() {
  return (
    <div className="mt-16 !flex h-[55vh] w-full items-center justify-between px-10">
      <Image
        width={1200}
        height={1200}
        src="/image/young-student-looking-book-library_1057389-82203.avif"
        alt="bg-img"
        className="absolute inset-0 ml-auto w-[920px] h-[780px] rounded-bl-[100px] object-cover object-center"
      />
      
      <div className="container mx-auto mt-28">
        <div className="grid grid-cols-12 text-center lg:text-left">
          <div className="col-span-full rounded-xl border border-white bg-white/90 py-10 p-8 shadow-lg shadow-black/10 backdrop-blur-sm backdrop-saturate-200 xl:col-span-7">
            <h1 className="lg:text-5xl text-3xl font-bold text-blue-gray-900 leading-snug lg:max-w-3xl">
            Unlock the Power of the read with Our Expert Library
            </h1>
            <p className="mb-10 mt-6 text-gray-900">
            Are you ready to embark on an exciting journey to the world of reading? Look no further! We are your trusted partner to master the art of reading
            </p>
            <div className="mb-8 flex justify-center gap-4 lg:justify-start">
              <button className="bg-blue-500 text-white py-2 px-4 rounded shadow hover:bg-blue-600">
                View All Books
              </button>
              <button className="border border-blue-500 text-blue-500 py-2 px-4 rounded shadow hover:bg-blue-50">
                See Pricing
              </button>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 items-center justify-between gap-4 lg:justify-start">
              <Image
                width={144}
                height={144}
                className="w-36 grayscale opacity-60"
                src="/logos/logo-pinterest.svg"
                alt="pinterest"
              />
              <Image
                width={144}
                height={144}
                className="w-36 grayscale opacity-60"
                src="/logos/logo-netflix.svg"
                alt="netflix"
              />
              <Image
                width={144}
                height={144}
                className="w-36 grayscale opacity-60"
                src="/logos/logo-coinbase.svg"
                alt="coinbase"
              />
              <Image
                width={144}
                height={144}
                className="w-36 grayscale opacity-60"
                src="/logos/logo-google.svg"
                alt="google"
              />
            </div>
          </div>
        </div>
        
      </div>
    
    </div>
  );
}

export default Hero;
