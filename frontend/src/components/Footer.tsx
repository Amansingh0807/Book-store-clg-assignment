import footerLogo from "../assets/footer-logo.png";

import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="mt-8 border-t border-black/5 bg-[#0d0842] px-4 py-12 text-white">
      <div className="mx-auto flex max-w-screen-2xl flex-col justify-between gap-10 md:flex-row md:items-end">
        <div className="md:w-1/2 w-full">
          <div className="mb-5 flex items-center gap-3">
            <img src={footerLogo} alt="MERN Bookstore" className="w-14" />
            <div>
              <div className="text-xs uppercase tracking-[0.24em] text-white/45">
                MERN Bookstore
              </div>
              <div className="text-xl font-semibold">Editorial shelf for modern readers</div>
            </div>
          </div>
          <ul className="flex flex-col gap-4 text-sm text-white/75 md:flex-row">
            <li>
              <a href="#home" className="transition hover:text-primary">
                Home
              </a>
            </li>
            <li>
              <a href="#services" className="transition hover:text-primary">
                Services
              </a>
            </li>
            <li>
              <a href="#about" className="transition hover:text-primary">
                About Us
              </a>
            </li>
            <li>
              <a href="#contact" className="transition hover:text-primary">
                Contact
              </a>
            </li>
          </ul>
        </div>

        <div className="md:w-1/2 w-full rounded-[1.75rem] border border-white/10 bg-white/5 p-6 backdrop-blur">
          <p className="mb-4 max-w-xl text-sm leading-7 text-white/75">
            Subscribe to the editorial list for new releases, refined picks, and
            the occasional bookish surprise.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full rounded-full border border-white/10 bg-white px-4 py-3 text-black outline-none"
            />
            <button className="rounded-full bg-primary px-6 py-3 font-semibold text-secondary transition hover:-translate-y-0.5">
              Subscribe
            </button>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-10 flex max-w-screen-2xl flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-sm text-white/55 md:flex-row">
        <ul className="flex gap-6 mb-0">
          <li>
            <a href="#privacy" className="transition hover:text-primary">
              Privacy Policy
            </a>
          </li>
          <li>
            <a href="#terms" className="transition hover:text-primary">
              Terms of Service
            </a>
          </li>
        </ul>

        <div className="flex gap-6">
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            className="transition hover:text-primary"
          >
            <FaFacebook size={24} />
          </a>
          <a
            href="https://twitter.com"
            target="_blank"
            rel="noopener noreferrer"
            className="transition hover:text-primary"
          >
            <FaTwitter size={24} />
          </a>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="transition hover:text-primary"
          >
            <FaInstagram size={24} />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
