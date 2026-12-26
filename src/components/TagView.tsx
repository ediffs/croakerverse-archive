// every post with one tag, oldest first, across all arcs.
import Link from "next/link";
import { getPostsByTag } from "@/lib/posts";
import { Post } from "@/components/npf/Post";
import BackButton from "@/components/BackButton";

export function TagView({ tag, previous }: { tag: string, previous: string }) {
  const posts = getPostsByTag(tag);

  return (
    <main className="flex flex-col items-center justify-center">
      <div className="w-full max-w-3xl space-y-6 px-6 py-12 text-center">
        <h1 className="heading text-3xl text-balance wrap-break-word">#{tag.toLowerCase()}</h1>
        <p className="text-sm font-black uppercase tracking-wide">
          {posts.length} post{posts.length === 1 ? "" : "s"}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4 py-8 pt-8">
          <Link
            href={`/`}
            className="site-link site-button inline-block text-sm md:text-lg px-3 md:px-4 transition-transform"
          >
            Home
          </Link>
          <BackButton />
        </div>
      </div>

      {posts.map((p) => <Post key={p.id} post={p} />)}
    </main>
  );
}
