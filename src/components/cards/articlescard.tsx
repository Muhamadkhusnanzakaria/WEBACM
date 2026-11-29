import Image from "next/image";
import Link from "next/link";
import type { Article } from "@/types";
import { imagePath } from "@/lib/assets";
import { formatDate } from "@/lib/formats";
import { cn } from "@/lib/utils";

interface Props {
  article: Article;
  large?: boolean;
}

export default function ArticleCard({ article, large = false }: Props) {
  const date = formatDate(article.date);

  return (
    <Link
      href={`/insights/${article.slug}`}
      data-cursor
      className={cn("group block", large && "md:grid md:grid-cols-2 md:items-center md:gap-10")}
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-charcoal-elevated">
        {article.cover ? (
          <Image
            src={imagePath("insights", article.cover)}
            alt={article.title}
            fill
            sizes={large ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 33vw, 100vw"}
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center p-6 text-center text-sm text-muted">
            Placeholder gambar. Simpan file di public/assets/images/insights/
          </div>
        )}
      </div>

      <div className={cn("mt-5", large && "md:mt-0")}>
        <p className="text-eyebrow text-lime">
          {article.category}
          {date && <span className="text-muted"> / {date}</span>}
        </p>
        <h3
          className={cn(
            "mt-3 font-heading font-bold transition-colors group-hover:text-lime",
            large ? "text-3xl md:text-5xl" : "text-2xl",
          )}
        >
          {article.title}
        </h3>
        <p className="mt-3 text-muted">{article.excerpt}</p>
        {article.readTime && <p className="mt-3 text-sm text-muted">{article.readTime}</p>}
      </div>
    </Link>
  );
}