import { Swiper, SwiperSlide } from "swiper/react";

import { Pagination, Navigation } from "swiper/modules";

import news1 from "../../assets/news/news-1.png";
import news2 from "../../assets/news/news-2.png";
import news3 from "../../assets/news/news-3.png";
import news4 from "../../assets/news/news-4.png";
import { Link } from "react-router-dom";

const news = [
  {
    id: 1,
    title: "Global Climate Summit Calls for Urgent Action",
    description:
      "World leaders gather at the Global Climate Summit to discuss urgent strategies to combat climate change, focusing on reducing carbon emissions and fostering renewable energy solutions.",
    image: news1,
  },
  {
    id: 2,
    title: "Breakthrough in AI Technology Announced",
    description:
      "A major breakthrough in artificial intelligence has been announced by researchers, with new advancements promising to revolutionize industries from healthcare to finance.",
    image: news2,
  },
  {
    id: 3,
    title: "New Space Mission Aims to Explore Distant Galaxies",
    description:
      "NASA has unveiled plans for a new space mission that will aim to explore distant galaxies, with hopes of uncovering insights into the origins of the universe.",
    image: news3,
  },
  {
    id: 4,
    title: "Stock Markets Reach Record Highs Amid Economic Recovery",
    description:
      "Global stock markets have reached record highs as signs of economic recovery continue to emerge following the challenges posed by the global pandemic.",
    image: news4,
  },
  {
    id: 5,
    title: "Innovative New Smartphone Released by Leading Tech Company",
    description:
      "A leading tech company has released its latest smartphone model, featuring cutting-edge technology, improved battery life, and a sleek new design.",
    image: news2,
  },
];

const News = () => {
  return (
    <section className="rounded-[2rem] border border-black/5 bg-white/80 px-6 py-10 shadow-[0_20px_60px_rgba(13,8,66,0.06)] backdrop-blur md:px-8">
      <div className="mb-8 flex flex-col gap-2">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-secondary/50">
          Editorial updates
        </p>
        <h2 className="text-3xl font-semibold text-secondary md:text-4xl">News</h2>
      </div>

      <Swiper
        slidesPerView={1}
        spaceBetween={30}
        navigation={true}
        breakpoints={{
          640: {
            slidesPerView: 1,
            spaceBetween: 20,
          },
          768: {
            slidesPerView: 2,
            spaceBetween: 40,
          },
          1024: {
            slidesPerView: 2,
            spaceBetween: 50,
          },
        }}
        modules={[Pagination, Navigation]}
        className="mySwiper"
      >
        {news.map((item, index) => (
          <SwiperSlide key={index}>
            <article className="flex flex-col gap-6 rounded-[1.5rem] border border-secondary/10 bg-[#faf9f4] p-5 sm:flex-row sm:items-center sm:justify-between sm:gap-10">
              <div className="py-2">
                <div className="mb-3 inline-flex rounded-full bg-primary/20 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-secondary">
                  Story {index + 1}
                </div>
                <Link to="/">
                  <h3 className="mb-4 text-2xl font-semibold leading-tight text-secondary transition hover:text-blue-500">
                    {item.title}
                  </h3>
                </Link>
                <div className="mb-5 h-[4px] w-14 rounded-full bg-primary"></div>
                <p className="text-sm leading-7 text-slate-600">{item.description}</p>
              </div>

              <div className="flex-shrink-0 overflow-hidden rounded-[1.25rem] border border-secondary/10 bg-white shadow-sm sm:w-[280px]">
                <img src={item.image} alt="" className="h-full w-full object-cover" />
              </div>
            </article>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default News;
