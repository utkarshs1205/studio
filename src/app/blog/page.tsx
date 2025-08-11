import { blogPosts, blogCategories } from "@/lib/data";
import BlogPageClient from "@/components/BlogPageClient";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: 'Blog',
    description: 'Read the latest insights, tips, and trends in social media marketing from the experts at Grow Media.',
};

export default function BlogPage() {
  return (
    <div className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold text-primary tracking-tight mb-4">
            Grow Media Blog
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            Your source for the latest news, strategies, and insights in the world of social media marketing.
          </p>
        </div>
        <BlogPageClient posts={blogPosts} categories={blogCategories} />
      </div>
    </div>
  );
}
