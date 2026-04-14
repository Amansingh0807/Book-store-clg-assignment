import { FiShoppingCart } from "react-icons/fi";
import { getImgUrl } from "../../utils/getImgUrl";
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToCart } from "../../redux/features/cart/cartSlice";

interface Book {
  _id: string;
  coverImage?: string;
  title: string;
  description: string;
  author?: string;
  language?: string;
  category?: string;
  coverTheme?: string;
  newPrice: number;
  oldPrice: number;
}

const BookCard = ({ book }: { book: Book }) => {
  const dispatch = useDispatch();

  const handleAddToCart = (product: Book): void => {
    dispatch(addToCart(product));
  };

  return (
    <article className="group h-full rounded-[1.5rem] border border-secondary/10 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(13,8,66,0.12)]">
      <div className="flex h-full flex-col gap-5 sm:flex-row sm:items-center sm:justify-center">
        <Link to={`/books/${book._id}`} className="sm:flex-shrink-0">
          <div className="overflow-hidden rounded-[1.25rem] border border-secondary/10 bg-[#faf9f4] sm:h-72 sm:w-56">
            {book.coverImage ? (
              <img
                src={`${getImgUrl(book.coverImage)}`}
                alt={book?.title}
                className="h-full w-full object-cover p-3 transition duration-300 group-hover:scale-105"
              />
            ) : (
              <div
                className={`flex h-full min-h-72 w-full flex-col justify-between p-4 text-white ${
                  book.coverTheme ?? "bg-gradient-to-br from-secondary via-slate-700 to-black"
                }`}
              >
                <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.2em] text-white/70">
                  <span>{book.language ?? "Curated"}</span>
                  <span>Featured</span>
                </div>
                <div className="space-y-3">
                  <div className="text-sm font-medium text-white/75">
                    {book.category ?? "Literary shelf"}
                  </div>
                  <h4 className="max-w-[12rem] text-3xl font-semibold leading-tight">
                    {book.title}
                  </h4>
                  <p className="text-sm text-white/80">{book.author}</p>
                </div>
                <div className="text-xs uppercase tracking-[0.2em] text-white/55">
                  {book.language}
                </div>
              </div>
            )}
          </div>
        </Link>

        <div className="flex-1">
          <Link to={`/books/${book._id}`}>
            <h3 className="mb-3 text-xl font-semibold text-secondary transition hover:text-blue-600">
              {book?.title}
            </h3>
          </Link>

          <div className="mb-3 flex flex-wrap gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-secondary/70">
            {book?.author ? (
              <span className="rounded-full bg-secondary/5 px-3 py-1">{book.author}</span>
            ) : null}
            {book?.language ? (
              <span className="rounded-full bg-primary/20 px-3 py-1">{book.language}</span>
            ) : null}
            {book?.category ? (
              <span className="rounded-full border border-secondary/10 px-3 py-1">{book.category}</span>
            ) : null}
          </div>

          <p className="mb-5 text-sm leading-6 text-slate-600">
            {book?.description.length > 80
              ? `${book.description.slice(0, 80)}...`
              : book?.description}
          </p>
          <p className="mb-5 font-medium text-secondary">
            ${book?.newPrice} <span className="ml-2 font-normal line-through">$ {book?.oldPrice}</span>
          </p>
          <button
            onClick={() => handleAddToCart(book)}
            className="btn-primary flex items-center gap-2 px-6"
          >
            <FiShoppingCart />
            <span>Add to Cart</span>
          </button>
        </div>
      </div>
    </article>
  );
};

export default BookCard;
