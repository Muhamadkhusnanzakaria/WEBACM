import Image from "next/image";
import Link from "next/link";
import { company } from "@/data/company";
import { imagePath } from "@/lib/assets";

export default function Logo() {
  return (
    <Link
      href="/"
      aria-label={`${company.name} - Beranda`}
      className="inline-flex items-center gap-3 font-heading text-2xl font-bold tracking-tight"
    >
      <Image
        src={imagePath("logo", "logo.png")}
        alt=""
        width={244}
        height={245}
        className="h-10 w-auto"
      />
      <span>{company.shortName}</span>
    </Link>
  );
}