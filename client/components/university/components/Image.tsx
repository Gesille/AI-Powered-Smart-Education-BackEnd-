import { IKImage } from "imagekitio-react";

interface ImageProps {
  src: string;
  className?: string;
  w: number;
  h: number;
  alt: string;
}

const Image: React.FC<ImageProps> = ({ src, className, w, h, alt }) => {
  return (
    <IKImage
      urlEndpoint={process.env.NEXT_PUBLIC_URL_ENDPOINT}
      path={src}
      className={className}
      loading="lazy"
      lqip={{ active: true, quality: 20 }}
      alt={alt}
      width={`${w}`}  // تحويل الرقم إلى سلسلة نصية
      height={`${h}`} // تحويل الرقم إلى سلسلة نصية
      transformation={[
        {
          width: `${w}`,
          height: `${h}`,
        },
      ]}
    />
  );
};

export default Image;