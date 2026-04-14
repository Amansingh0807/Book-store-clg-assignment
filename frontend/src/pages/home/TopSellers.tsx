import BookCard from "../books/BookCard.tsx";

import { Swiper, SwiperSlide } from "swiper/react";

import { Pagination, Navigation } from "swiper/modules";

type CuratedBook = {
  _id: string;
  coverImage?: string;
  coverTheme?: string;
  title: string;
  description: string;
  author: string;
  language: string;
  category: string;
  newPrice: number;
  oldPrice: number;
};

const categories = ["All", "Hindi", "English", "Spanish", "Sanskrit", "Tamil", "Chinese"];

const curatedBooks: CuratedBook[] = [
  {
    _id: "topseller-hindi-1",
    coverTheme: "bg-gradient-to-br from-[#d97706] via-[#f59e0b] to-[#fff4d6]",
    title: "Madhushala",
    author: "Harivansh Rai Bachchan",
    language: "Hindi",
    category: "Poetry",
    description: "A classic Hindi poetry collection with deep emotional rhythm and enduring cultural weight.",
    newPrice: 14,
    oldPrice: 22,
  },
  {
    _id: "topseller-english-1",
    coverImage: "book-6.png",
    title: "The Midnight Library",
    author: "Matt Haig",
    language: "English",
    category: "Fiction",
    description: "A reflective English novel about alternate lives, regrets, and the quiet power of choice.",
    newPrice: 18,
    oldPrice: 26,
  },
  {
    _id: "topseller-spanish-1",
    coverTheme: "bg-gradient-to-br from-[#b91c1c] via-[#ef4444] to-[#fde68a]",
    title: "Cien años de soledad",
    author: "Gabriel García Márquez",
    language: "Spanish",
    category: "Magic Realism",
    description: "A landmark Spanish-language novel that folds memory, family, and myth into one epic world.",
    newPrice: 19,
    oldPrice: 28,
  },
  {
    _id: "topseller-sanskrit-1",
    coverTheme: "bg-gradient-to-br from-[#312e81] via-[#6d28d9] to-[#f59e0b]",
    title: "Bhagavad Gita",
    author: "Vyasa",
    language: "Sanskrit",
    category: "Philosophy",
    description: "A foundational Sanskrit text offering timeless guidance on duty, action, and inner balance.",
    newPrice: 16,
    oldPrice: 24,
  },
  {
    _id: "topseller-tamil-1",
    coverTheme: "bg-gradient-to-br from-[#be123c] via-[#f97316] to-[#ffedd5]",
    title: "Silappadikaram",
    author: "Ilango Adigal",
    language: "Tamil",
    category: "Classics",
    description: "One of Tamil literature’s great epics, known for its lyric force and historical significance.",
    newPrice: 17,
    oldPrice: 25,
  },
  {
    _id: "topseller-chinese-1",
    coverTheme: "bg-gradient-to-br from-[#991b1b] via-[#dc2626] to-[#fef3c7]",
    title: "Dream of the Red Chamber",
    author: "Cao Xueqin",
    language: "Chinese",
    category: "Classic Fiction",
    description: "A monumental Chinese classic of family, decline, beauty, and social change.",
    newPrice: 20,
    oldPrice: 30,
  },
];

const TopSellers = () => {
  const filteredBooks = curatedBooks;

  const bookSlides =
    filteredBooks.length > 0 ? (
      filteredBooks.map((book) => (
        <SwiperSlide key={book._id}>
          <BookCard book={book} />
        </SwiperSlide>
      ))
    ) : (
      <SwiperSlide>
        <div className="rounded-2xl border border-dashed border-secondary/15 bg-secondary/5 p-8 text-center text-slate-500">
          No books found for this genre yet.
        </div>
      </SwiperSlide>
    );

  return (
    <section className="rounded-[2rem] border border-black/5 bg-white/80 px-6 py-10 shadow-[0_20px_60px_rgba(13,8,66,0.06)] backdrop-blur md:px-8">
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.24em] text-secondary/50">
            Multilingual spotlight
          </p>
          <h2 className="text-3xl font-semibold text-secondary md:text-4xl">
            Top sellers
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
            A curated mix of Hindi, English, Spanish, Sanskrit, Tamil, and Chinese books with a more editorial feel.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {categories.map((category) => (
            <span
              key={category}
              className="rounded-full border border-secondary/10 bg-[#f6f5ef] px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-secondary"
            >
              {category}
            </span>
          ))}
        </div>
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
          1180: {
            slidesPerView: 3,
            spaceBetween: 50,
          },
        }}
        modules={[Pagination, Navigation]}
        className="mySwiper"
      >
        {bookSlides}
      </Swiper>
    </section>
  );
};

export default TopSellers;
