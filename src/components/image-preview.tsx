import type { ComponentProps } from "react";
import { tv } from "tailwind-variants";

export const imageFilePreviewVariants = tv({
  base: `
    rounded-lg overflow-hidden
    `,
});

export const imagePreviewImageVariants = tv({
  base: `
w-full h-full object-cover
`,
});

interface ImagePreviewProps extends ComponentProps<"img"> {
  imageClassName?: string;
}

export default function ImagePreview({
  className,
  imageClassName,
  ...props
}: ImagePreviewProps) {
  return (
    <div className={imageFilePreviewVariants({ className })}>
      <img
        className={imagePreviewImageVariants({ className: imageClassName })}
        {...props}
      ></img>
    </div>
  );
}
