import { statSync } from "node:fs";
import { join } from "node:path";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArticleView } from "@/sites/homepage/blog/ArticleView";
import { getArticleBySlug } from "@/sites/homepage/mock";

function measureFileSizes(slug: string): Record<string, number> {
  const article = getArticleBySlug(slug);
  if (!article) return {};
  const sizes: Record<string, number> = {};
  for (const block of article.body) {
    if (block.type !== "file") continue;
    try {
      const rel = block.href.replace(/^\/+/, "");
      sizes[block.href] = statSync(join(process.cwd(), "public", rel)).size;
    } catch {
      // File may not exist yet before T-076 assets are committed.
    }
  }
  return sizes;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return { title: "Không tìm thấy bài viết" };

  return {
    title: article.title,
    description: article.excerpt,
    openGraph: {
      type: "article",
      title: article.title,
      description: article.excerpt,
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt ?? article.publishedAt,
    },
  };
}

async function BlogDetailContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) {
    notFound();
  }

  const fileSizes = measureFileSizes(slug);
  return <ArticleView article={article} fileSizes={fileSizes} />;
}

export default function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={null}>
      <BlogDetailContent params={params} />
    </Suspense>
  );
}
