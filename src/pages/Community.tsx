import { useEffect, useMemo, useState } from "react";
import { Heart, Loader2, MessagesSquare } from "lucide-react";
import { CRM_API_URL, CRM_APP_URL } from "../data/partnerPlans";

type Post = {
  id: string;
  author_name: string;
  author_role: string;
  topic: string;
  body: string;
  like_count: number;
  liked: boolean;
  created_at: string;
};

const TOPICS = ["Home loan", "Personal loan", "Credit card", "Insurance", "City update", "Partner tip"];

const TOPIC_STYLE: Record<string, { bar: string; chip: string }> = {
  "Home loan": { bar: "from-[#10662A] to-[#3dae62]", chip: "bg-[#E8F7EC] text-[#0e4d28]" },
  "Personal loan": { bar: "from-[#390A5D] to-[#7a3eab]", chip: "bg-[#F4F0FA] text-[#390A5D]" },
  "Credit card": { bar: "from-[#0f6e8c] to-[#3aa7c4]", chip: "bg-[#E7F6FA] text-[#0f6e8c]" },
  Insurance: { bar: "from-[#8a5a12] to-[#d4a017]", chip: "bg-[#FBF4E4] text-[#8a5a12]" },
  "City update": { bar: "from-[#1d4ed8] to-[#60a5fa]", chip: "bg-[#EAF1FF] text-[#1d4ed8]" },
  "Partner tip": { bar: "from-[#10662A] to-[#390A5D]", chip: "bg-[#F4F0FA] text-[#390A5D]" },
};

function apiBase() {
  if (typeof window !== "undefined" && /localhost|127\.0\.0\.1/.test(window.location.hostname)) {
    return "/crm-api";
  }
  return CRM_API_URL;
}

function postedAt(iso: string) {
  const mins = Math.max(0, Math.round((Date.now() - new Date(iso).getTime()) / 60000));
  if (mins < 1) return "Just now";
  if (mins < 60) return `${mins}m`;
  const hours = Math.round(mins / 60);
  if (hours < 24) return `${hours}h`;
  const days = Math.round(hours / 24);
  if (days < 7) return `${days}d`;
  return new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short" });
}

export default function Community() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [filter, setFilter] = useState("All");
  const [shown, setShown] = useState(8);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const loginHref = `${CRM_APP_URL}/auth?next=/dashboard/community`;

  useEffect(() => {
    document.title = "Community | RupeeDial";
    fetch(`${apiBase()}/api/public/community/posts`)
      .then(async (response) => {
        if (!response.ok) throw new Error("Could not load posts");
        setPosts(await response.json());
      })
      .catch(() => setError("Posts are not loading right now."))
      .finally(() => setLoading(false));
  }, []);

  const visible = useMemo(
    () => (filter === "All" ? posts : posts.filter((post) => post.topic === filter)),
    [posts, filter],
  );
  const page = visible.slice(0, shown);

  return (
    <div className="min-h-[70vh] bg-[#F3F8F4]">
      <section className="border-b border-[#d7eadb] bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-end justify-between gap-4 px-4 py-8 sm:px-6">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-[#10662A] px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-white">
              <MessagesSquare className="h-3.5 w-3.5" /> Community
            </span>
            <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-[#390A5D]">Partner board</h1>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#5c4d72]">
              {posts.length} notes from the company and partners. Read here. Like and publish after you log in.
            </p>
          </div>
          <a href={loginHref} className="rounded-full bg-[#10662A] px-4 py-2.5 text-sm font-semibold text-white">
            Login to post
          </a>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
        <div className="flex gap-2 overflow-x-auto pb-4">
          {["All", ...TOPICS].map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => {
                setFilter(item);
                setShown(8);
              }}
              className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold ${
                filter === item ? "bg-[#390A5D] text-white" : "border border-[#d7eadb] bg-white text-[#390A5D]"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="grid place-items-center py-16">
            <Loader2 className="h-6 w-6 animate-spin text-[#10662A]" />
          </div>
        ) : error ? (
          <p className="rounded-3xl border border-red-100 bg-white px-5 py-8 text-center text-sm text-red-600">{error}</p>
        ) : page.length === 0 ? (
          <p className="rounded-3xl border border-dashed border-[#d7eadb] bg-white px-5 py-10 text-center text-sm text-[#5c4d72]">
            No posts in {filter}.
          </p>
        ) : (
          <div className="grid gap-5 md:grid-cols-2">
            {page.map((post) => {
              const tone = TOPIC_STYLE[post.topic] ?? TOPIC_STYLE["Partner tip"];
              return (
                <article
                  key={post.id}
                  className="flex flex-col overflow-hidden rounded-[28px] border border-white bg-white shadow-[0_18px_44px_rgba(57,10,93,0.07)]"
                >
                  <div className={`h-1.5 bg-gradient-to-r ${tone.bar}`} />
                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <div className="flex items-center justify-between gap-3">
                      <span className={`rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide ${tone.chip}`}>
                        {post.topic || "Update"}
                      </span>
                      <span className="text-xs font-medium text-[#7a6d88]">{postedAt(post.created_at)}</span>
                    </div>
                    <p className="mt-4 flex-1 font-display text-[17px] font-medium leading-8 text-[#1a1428]">{post.body}</p>
                    <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#f0f2f4] pt-4">
                      <div className="flex min-w-0 items-center gap-3">
                        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-[#10662A] to-[#0b4d1f] font-display text-lg font-bold text-white">
                          {post.author_name.slice(0, 1).toUpperCase()}
                        </span>
                        <p className="truncate text-sm font-semibold text-[#14281c]">{post.author_name}</p>
                      </div>
                      <a
                        href={loginHref}
                        className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#d7eadb] bg-[#F7FCF8] px-3 py-2 text-sm font-semibold text-[#10662A] hover:bg-[#E8F7EC]"
                      >
                        <Heart className="h-4 w-4" />
                        {post.like_count > 0 ? post.like_count : "Like"}
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
            {shown < visible.length ? (
              <button
                type="button"
                onClick={() => setShown((count) => count + 8)}
                className="rounded-full border border-[#d7eadb] bg-white px-4 py-2.5 text-sm font-semibold text-[#10662A]"
              >
                Show more · {visible.length - shown} left
              </button>
            ) : null}
          </div>
        )}
      </div>
    </div>
  );
}
