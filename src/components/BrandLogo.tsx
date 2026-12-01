import Image from "next/image";

/** Display the supplied artwork without changing the original image file. */
export default function BrandLogo() {
  return (
    <span className="brand-logo" aria-hidden="true">
      <Image
        src="/assets/cal-dev-logo.jpeg"
        alt=""
        width={720}
        height={633}
        sizes="(max-width: 760px) 150px, 220px"
      />
    </span>
  );
}
