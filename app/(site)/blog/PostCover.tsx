import Image from 'next/image';

type PostCoverProps = {
  title: string;
  image?: string;
  className?: string;
  priority?: boolean;
};

export function PostCover({ title, image, className = '', priority }: PostCoverProps) {
  if (image) {
    const external = image.startsWith('http');
    if (external) {
      return (
        <img
          src={image}
          alt=""
          className={`blog-cover-img ${className}`}
          loading={priority ? 'eager' : 'lazy'}
        />
      );
    }
    return (
      <Image
        src={image}
        alt=""
        className={`blog-cover-img ${className}`}
        width={800}
        height={500}
        priority={priority}
      />
    );
  }

  return (
    <div className={`blog-cover-placeholder ${className}`} aria-hidden="true">
      {title.charAt(0).toUpperCase()}
    </div>
  );
}
