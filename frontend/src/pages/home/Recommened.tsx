import { Swiper, SwiperSlide } from "swiper/react";

import { Pagination, Navigation } from "swiper/modules";

import BookCard from "../books/BookCard.tsx";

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

const recommendedBooks: CuratedBook[] = [
  {
    _id: "recommended-hindi-2",
    coverTheme: "bg-gradient-to-br from-[#a16207] via-[#f59e0b] to-[#fef3c7]",
    title: "Raag Darbari",
    author: "Shrilal Shukla",
    language: "Hindi",
    category: "Satire",
    description: "A sharp, witty Hindi novel that captures rural power structures with memorable irony.",
    newPrice: 15,
    oldPrice: 23,
  },
  {
    _id: "recommended-english-2",
    coverImage: "book-10.png",
    title: "Pride and Prejudice",
    author: "Jane Austen",
    language: "English",
    category: "Classic Fiction",
    description: "An enduring English classic about wit, class, and one of literature’s most beloved conversations.",
    newPrice: 12,
    oldPrice: 20,
  },
  {
    _id: "recommended-spanish-2",
    coverTheme: "bg-gradient-to-br from-[#7c2d12] via-[#ef4444] to-[#fde68a]",
    title: "La sombra del viento",
    author: "Carlos Ruiz Zafón",
    language: "Spanish",
    category: "Mystery",
    description: "A literary mystery from Barcelona, rich in atmosphere, secrets, and bookish longing.",
    newPrice: 18,
    oldPrice: 27,
  },
  {
    _id: "recommended-sanskrit-2",
    coverTheme: "bg-gradient-to-br from-[#312e81] via-[#4f46e5] to-[#fbbf24]",
    title: "Panchatantra",
    author: "Vishnu Sharma",
    language: "Sanskrit",
    category: "Fables",
    description: "A classic Sanskrit collection of stories, animals, and practical wisdom that still reads beautifully.",
    newPrice: 13,
    oldPrice: 21,
  },
  {
    _id: "recommended-tamil-2",
    coverTheme: "bg-gradient-to-br from-[#9f1239] via-[#db2777] to-[#fed7aa]",
    title: "Ponniyin Selvan",
    author: "Kalki Krishnamurthy",
    language: "Tamil",
    category: "Historical Fiction",
    description: "A sweeping Tamil historical epic with palace intrigue, heroism, and rich world-building.",
    newPrice: 21,
    oldPrice: 31,
  },
  {
    _id: "recommended-chinese-2",
    coverTheme: "bg-gradient-to-br from-[#991b1b] via-[#dc2626] to-[#fca5a5]",
    title: "The Three-Body Problem",
    author: "Liu Cixin",
    language: "Chinese",
    category: "Science Fiction",
    description: "A modern Chinese sci-fi landmark blending science, cosmic scale, and philosophical tension.",
    newPrice: 19,
    oldPrice: 29,
  },
];

const Recommened = () => {
  const bookSlides =
    recommendedBooks.length > 0 ? (
      recommendedBooks.map((book) => (
        <SwiperSlide key={book._id}>
          <BookCard book={book} />
        </SwiperSlide>
      ))
    ) : (
      <SwiperSlide>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-8 text-center text-white/70">
          Recommendation shelf will appear after books are loaded.
        </div>
      </SwiperSlide>
    );

  return (
    <section className="rounded-[2rem] border border-black/5 bg-[#0d0842] px-6 py-10 text-white shadow-[0_24px_80px_rgba(13,8,66,0.18)] md:px-8">
      <div className="mb-8 flex flex-col gap-2">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-white/55">
          Handpicked for readers
        </p>
        <h2 className="text-3xl font-semibold md:text-4xl">Recommended for you</h2>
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

export default Recommened;
