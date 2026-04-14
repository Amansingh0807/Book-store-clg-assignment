import { Link } from "react-router-dom";
import {
  HiMiniBars3CenterLeft,
  HiOutlineHeart,
  HiOutlineShoppingCart,
} from "react-icons/hi2";
import { IoSearchOutline } from "react-icons/io5";
import { HiOutlineUser } from "react-icons/hi";

import avatarImg from "../assets/avatar.png";
import { useState } from "react";
import { useSelector } from "react-redux";
import { useAuth } from "../context/AuthContext";

const navigation = [
  { name: "Dashboard", href: "/user-dashboard" },
  { name: "Orders", href: "/orders" },
  { name: "Cart Page", href: "/cart" },
  { name: "Check Out", href: "/checkout" },
];

const Navbar = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  interface CartItem {
    id: string;
    name: string;
    price: number;
    quantity: number;
  }

  const cartItems = useSelector(
    (state: { cart: { cartItems: CartItem[] } }) => state.cart.cartItems
  );

  const { currentUser, logout } = useAuth();

  const handleLogOut = () => {
    logout();
  };

  const token = localStorage.getItem("token");

  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-white/80 backdrop-blur">
      <nav className="mx-auto flex max-w-screen-2xl items-center justify-between px-4 py-4">
        <div className="flex items-center gap-4 md:gap-8">
          <Link to="/" className="flex items-center gap-3">
            <span className="flex size-11 items-center justify-center rounded-2xl bg-secondary text-sm font-semibold text-white shadow-lg shadow-secondary/20">
              MB
            </span>
            <div className="hidden sm:block">
              <div className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">
                Editorial shelf
              </div>
              <div className="text-lg font-semibold text-secondary">
                MERN Bookstore
              </div>
            </div>
          </Link>

          <div className="relative hidden sm:block sm:w-72 md:w-96">
            <IoSearchOutline className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />

            <input
              type="text"
              placeholder="Search books, authors, genres"
              className="w-full rounded-full border border-secondary/10 bg-[#f6f5ef] py-3 pl-11 pr-4 text-sm text-secondary shadow-sm outline-none transition placeholder:text-slate-400 focus:border-secondary/20 focus:bg-white"
            />
          </div>
        </div>

        <div className="relative flex items-center gap-2 md:gap-3">
          <div>
            {currentUser ? (
              <>
                <button onClick={() => setIsDropdownOpen(!isDropdownOpen)}>
                  <img
                    src={avatarImg}
                    alt=""
                    className={`size-8 rounded-full border border-secondary/10 ${
                      currentUser ? "ring-2 ring-blue-500" : ""
                    }`}
                  />
                </button>
                {}
                {isDropdownOpen && (
                  <div className="absolute right-0 z-40 mt-3 w-52 rounded-2xl border border-secondary/10 bg-white p-2 shadow-[0_20px_50px_rgba(13,8,66,0.12)]">
                    <ul className="py-2">
                      {navigation.map((item) => (
                        <li
                          key={item.name}
                          onClick={() => setIsDropdownOpen(false)}
                        >
                          <Link
                            to={item.href}
                            className="block rounded-xl px-4 py-2 text-sm text-secondary transition hover:bg-secondary/5"
                          >
                            {item.name}
                          </Link>
                        </li>
                      ))}
                      <li>
                        <button
                          onClick={handleLogOut}
                          className="block w-full rounded-xl px-4 py-2 text-left text-sm text-secondary transition hover:bg-secondary/5"
                        >
                          Logout
                        </button>
                      </li>
                    </ul>
                  </div>
                )}
              </>
            ) : token ? (
              <Link to="/dashboard" className="rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-sm font-semibold text-secondary transition hover:bg-primary/20">
                Dashboard
              </Link>
            ) : (
              <Link to="/login" className="rounded-full border border-secondary/10 bg-white p-2 text-secondary transition hover:bg-secondary/5">
                <HiOutlineUser className="size-5" />
              </Link>
            )}
          </div>

          <button className="hidden rounded-full border border-secondary/10 bg-white p-2 text-secondary transition hover:bg-secondary/5 sm:block">
            <HiOutlineHeart className="size-5" />
          </button>

          <Link
            to="/cart"
            className="flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-secondary shadow-[0_8px_20px_rgba(255,206,26,0.35)] transition hover:-translate-y-0.5"
          >
            <HiOutlineShoppingCart className="size-5" />
            {cartItems.length > 0 ? (
              <span className="text-sm font-semibold">
                {cartItems.length}
              </span>
            ) : (
              <span className="text-sm font-semibold">0</span>
            )}
          </Link>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
