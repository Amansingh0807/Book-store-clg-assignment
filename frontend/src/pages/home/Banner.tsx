import bannerImg from "../../assets/banner.png";

const Banner = () => {
  return (
    <section className="relative overflow-hidden rounded-[2rem] border border-black/5 bg-[radial-gradient(circle_at_top_left,_rgba(255,206,26,0.22),_transparent_34%),linear-gradient(135deg,_#fffdf5_0%,_#fff7da_100%)] px-6 py-12 shadow-[0_24px_80px_rgba(13,8,66,0.08)] md:px-10 md:py-16">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(13,8,66,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(13,8,66,0.04)_1px,transparent_1px)] bg-[size:44px_44px] opacity-25" />

      <div className="relative grid items-center gap-12 md:grid-cols-2">
        <div className="max-w-2xl">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-secondary/10 bg-white/80 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-secondary shadow-sm backdrop-blur">
            <span className="h-2 w-2 rounded-full bg-primary" />
            MERN Bookstore editorial picks
          </div>

          <h1 className="mb-6 max-w-xl text-4xl font-semibold leading-tight text-secondary md:text-6xl">
            Books that feel curated, not crowded.
          </h1>

          <p className="mb-8 max-w-xl text-base leading-7 text-slate-600 md:text-lg">
            Discover sharp new releases, timeless reads, and handpicked stories
            from across every shelf. MERN Bookstore is designed like a clean
            magazine cover, so the catalog feels premium before you even open a
            book.
          </p>

          <div className="flex flex-col gap-4 sm:flex-row">
            <button className="rounded-full bg-secondary px-7 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-secondary/90">
              Explore collection
            </button>
            <button className="rounded-full border border-secondary/10 bg-white px-7 py-3 text-sm font-semibold text-secondary transition hover:-translate-y-0.5 hover:border-secondary/20 hover:bg-white/90">
              See editor's picks
            </button>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl bg-white/80 p-4 shadow-sm backdrop-blur">
              <div className="text-2xl font-semibold text-secondary">120+</div>
              <div className="text-sm text-slate-500">Curated titles</div>
            </div>
            <div className="rounded-2xl bg-white/80 p-4 shadow-sm backdrop-blur">
              <div className="text-2xl font-semibold text-secondary">24h</div>
              <div className="text-sm text-slate-500">Fresh releases</div>
            </div>
            <div className="rounded-2xl bg-white/80 p-4 shadow-sm backdrop-blur">
              <div className="text-2xl font-semibold text-secondary">4.9/5</div>
              <div className="text-sm text-slate-500">Reader rating</div>
            </div>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[520px]">
          <div className="absolute -left-6 top-10 h-28 w-28 rounded-full bg-primary/30 blur-3xl" />
          <div className="absolute -right-3 bottom-6 h-36 w-36 rounded-full bg-secondary/15 blur-3xl" />

          <div className="relative rounded-[1.75rem] border border-white/60 bg-white/85 p-5 shadow-[0_30px_80px_rgba(13,8,66,0.12)] backdrop-blur">
            <div className="mb-4 flex items-center justify-between text-sm text-slate-500">
              <span>Featured this week</span>
              <span className="rounded-full bg-primary/20 px-3 py-1 font-medium text-secondary">
                Editor's note
              </span>
            </div>

            <div className="overflow-hidden rounded-[1.25rem] bg-gradient-to-br from-[#fff6c4] via-white to-[#efe8ff] p-4">
              <img
                src={bannerImg}
                alt="Featured books banner"
                className="mx-auto w-full max-w-[380px] drop-shadow-[0_25px_30px_rgba(13,8,66,0.16)]"
              />
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl bg-secondary px-4 py-4 text-white">
                <div className="text-xs uppercase tracking-[0.2em] text-white/60">
                  Spotlight
                </div>
                <div className="mt-2 text-lg font-semibold">
                  Thoughtful reads, carefully arranged.
                </div>
              </div>
              <div className="rounded-2xl border border-secondary/10 bg-white px-4 py-4 text-secondary">
                <div className="text-xs uppercase tracking-[0.2em] text-slate-400">
                  This week
                </div>
                <div className="mt-2 text-lg font-semibold">
                  New covers, better browsing.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Banner;
