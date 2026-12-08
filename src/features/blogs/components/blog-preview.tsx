import { BlockWrapper } from "@/components/layout/block-wrapper";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { fetchBlogs } from "../services/fetch-blogs";
import { BlogCard } from "./blogCard";

export async function BlogPreviewSection() {
  const posts = await fetchBlogs();

  if (!posts?.length) return null;

  const latestPosts = posts.slice(0, 3);

  return (
    <BlockWrapper size="medium" className="border-y border-border/60 surface-1">
      <div className="mx-auto max-w-6xl px-5">
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="mt-2 text-[clamp(2.3rem,4.8vw,4rem)] leading-[1.1]">
              Latest articles
            </h2>
          </div>

          <div>
            <Button variant="outline" asChild>
              <Link href="/blog">
                Read blog
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {latestPosts.map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>
      </div>
    </BlockWrapper>
  );
}
