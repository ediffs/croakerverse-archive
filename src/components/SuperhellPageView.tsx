import { notFound } from "next/navigation";
import { getSuperhellPage } from "@/lib/superhell";
import { lastPageOfArc } from "@/lib/posts";
import { Post } from "@/components/npf/Post";
import Link from "next/link";
import Image from "next/image";

export function SuperhellPageView() {
  const data = getSuperhellPage();
  if (!data) notFound();

  return (
    <main className="page-bg py-10 flex flex-col items-center justify-center bg-[url('/hell.jpg')]">
      <Image
        width={800}
        height={800}
        className="rounded-3xl m-auto pt-10"
        src="/superhell.gif"
        alt="Muppet Superhell"
        loading="lazy"
      />
      <div className="flex flex-wrap items-center justify-center gap-4 py-8 pt-8">
        <Link
          href={`/`}
          className="site-link site-button text-sm md:text-lg px-3 md:px-4 transition-transform"
        >
          Home
        </Link>
        <Link href={`/${data.prev}/page/${lastPageOfArc(data.prev)}`} className="site-link site-button">
          ← Prev
        </Link>
        <Link href={`/${data.next}`} className="site-link site-button">
          Next →
        </Link>
      </div>
      {data.posts.map((p) => <Post key={p.id} post={p} />)}
    </main>
  );
}
