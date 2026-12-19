

import { useState } from "react";
import { Link, useLocation } from "react-router";
import { ChevronDown, Heart, Menu, Search, X } from "lucide-react";
import useCart from "../../hooks/useCart.js";
import useWishlist from "../../hooks/useWishlist.js";
import { useSiteContent } from "../../context/siteDataContext.js";

const defaultNavLinks = [
  { label: "Home", to: "/" },
  { label: "Collection", to: "/shop", dropdown: true },
  { label: "About Us", to: "/about" },
  { label: "Scent Stories", to: "/scent-stories" },
  { label: "Wholesale", to: "/wholesale" },
];

const defaultCollectionLinks = [
  { label: "Shop All", to: "/shop" },
  { label: "Luxury Cold Air Diffusers", to: "/diffusers" },
  { label: "Luxury Fragrance Oils", to: "/fragrance-oils" },
  { label: "Luxury Hotel-Inspired Fragrances", to: "/shop" },
];

function UserIcon() {
  return (
    <svg
      width="21"
      height="22"
      viewBox="0 0 17 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M8.49968 9.009C11.0421 9.009 13.1078 6.988 13.1078 4.5045C13.1078 2.021 11.0421 0 8.49968 0C5.95723 0 3.8916 2.0192 3.8916 4.5045C3.8916 6.9898 5.95907 9.009 8.49968 9.009ZM8.49968 1.40372C10.2487 1.40372 11.6699 2.79484 11.6699 4.5027C11.6699 6.21056 10.2468 7.60168 8.49968 7.60168C6.75255 7.60168 5.32944 6.21056 5.32944 4.5027C5.32944 2.79484 6.75255 1.40372 8.49968 1.40372Z"
        fill="currentColor"
      />
      <path
        d="M8.5 9.68926C3.8146 9.68926 0 13.4181 0 18H1.43784C1.43784 14.192 4.6044 11.0966 8.5 11.0966C12.3956 11.0966 15.5622 14.192 15.5622 18H17C17 13.4199 13.1854 9.69106 8.5 9.69106V9.68926Z"
        fill="currentColor"
      />
    </svg>
  );
}

function BagIcon() {
  return (
    <svg
      width="23"
      height="22"
      viewBox="0 0 21 20"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M16.0995 20H4.89828C3.65924 20 2.58102 19.1502 2.28655 17.9403L0.0734934 8.8974C-0.11678 8.09085 0.0666979 7.24101 0.574094 6.58711C1.08375 5.93549 1.8607 5.55044 2.68522 5.54589H5.79755C5.31054 -1.85205 15.6895 -1.84521 15.2002 5.54589C16.3758 5.54589 17.4427 5.54589 18.3126 5.54589C19.1371 5.55272 19.914 5.93549 20.4237 6.58939C20.9333 7.24101 21.1168 8.09313 20.9265 8.89968L18.7135 17.9403C18.419 19.1502 17.3408 20.0023 16.1018 20H16.0995ZM2.68522 6.96988C2.29335 6.97216 1.92639 7.15443 1.68402 7.46201C1.44391 7.77187 1.35557 8.17287 1.44618 8.55564L3.65924 17.5963C3.79741 18.1704 4.30934 18.5737 4.89602 18.5714H16.0972C16.6839 18.5714 17.1958 18.1682 17.334 17.5963L19.5471 8.55564C19.6377 8.17287 19.5493 7.7696 19.3092 7.46201C19.0669 7.15215 18.6999 6.96988 18.3103 6.9676C16.1788 6.9676 12.8671 6.9676 9.66871 6.9676H2.68522V6.96988ZM7.21327 5.54589C9.28137 5.54589 11.7708 5.54589 13.7845 5.54589C14.2851 0.027626 6.71041 0.0299044 7.21327 5.54589Z" />
    </svg>
  );
}

function Header() {
  const content = useSiteContent();
  const navLinks = content?.navLinks?.length ? content.navLinks : defaultNavLinks;
  const collectionLinks = content?.collectionLinks?.length
    ? content.collectionLinks
    : defaultCollectionLinks;
  const brandName = content?.brandName || "AROMAPRO";
  const { pathname } = useLocation();
  const { items } = useCart();
  const { items: wishlistItems } = useWishlist();
  const itemCount = items.reduce((total, item) => total + item.quantity, 0);
  const wishlistCount = wishlistItems.length;
  const [menuOpen, setMenuOpen] = useState(false);
  const [collectionOpen, setCollectionOpen] = useState(false);

  function isLinkActive(link) {
    if (link.dropdown) {
      return (
        pathname === "/shop" ||
        pathname === "/diffusers" ||
        pathname === "/fragrance-oils" ||
        pathname.startsWith("/products/")
      );
    }
    if (link.to === "/about") {
      return pathname === "/about" || pathname === "/about-us";
    }
    return pathname === link.to;
  }

  return (
    <header className="sticky top-0 z-50 border-b border-neutral-200 bg-white text-black">
      <div className="mx-auto flex h-16 max-w-[1360px] items-center justify-between gap-4 px-4 sm:px-8 lg:px-12">
        <div className="flex items-center gap-2 lg:hidden">
          <button
            aria-controls="primary-navigation"
            aria-expanded={menuOpen}
            aria-label="Toggle menu"
            className="inline-flex h-10 w-10 items-center justify-center text-black transition hover:opacity-70"
            onClick={() => setMenuOpen(!menuOpen)}
            type="button"
          >
            {menuOpen ? (
              <X size={20} strokeWidth={1.6} />
            ) : (
              <Menu size={20} strokeWidth={1.6} />
            )}
          </button>
        </div>

        <Link
          aria-label="AromaPro home"
          className="font-display text-xl font-bold uppercase tracking-[-0.04em] text-black sm:text-2xl"
          to="/"
        >
          {brandName}
        </Link>

        <nav
          aria-label="Main navigation"
          className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-7 lg:flex"
        >
          {navLinks.map((link) => {
            const active = isLinkActive(link);
            return link.dropdown ? (
              <div
                className="relative"
                key={link.label}
                onMouseEnter={() => setCollectionOpen(true)}
                onMouseLeave={() => setCollectionOpen(false)}
              >
                <button
                  aria-expanded={collectionOpen}
                  className={`flex items-center gap-1.5 border-b-2 py-5 text-[12px] font-bold uppercase tracking-[0.12em] transition hover:text-black ${
                    active
                      ? "border-black text-black"
                      : "border-transparent text-neutral-500"
                  }`}
                  onClick={() => setCollectionOpen(!collectionOpen)}
                  type="button"
                >
                  {link.label}
                  <ChevronDown size={13} strokeWidth={1.8} />
                </button>
                {collectionOpen && (
                  <div className="absolute left-1/2 top-full w-52 -translate-x-1/2 rounded-md bg-white px-5 py-4 text-[13px] text-black shadow-[0_8px_24px_rgba(0,0,0,0.16)]">
                    {collectionLinks.map((item) => (
                      <Link
                        className={`block py-2 leading-tight transition hover:underline ${
                          pathname === item.to ? "font-bold underline" : ""
                        }`}
                        key={item.label}
                        onClick={() => setCollectionOpen(false)}
                        to={item.to}
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <Link
                aria-current={active ? "page" : undefined}
                className={`border-b-2 py-5 text-[12px] font-bold uppercase tracking-[0.12em] transition hover:text-black ${
                  active
                    ? "border-black text-black"
                    : "border-transparent text-neutral-500"
                }`}
                key={link.label}
                to={link.to}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="ml-auto flex items-center gap-1 sm:gap-2">
          <Link
            aria-label="Search products"
            className="flex h-11 w-9 items-center justify-center text-black transition hover:opacity-70"
            to="/shop"
            title="Search"
          >
            <Search size={20} strokeWidth={1.8} />
          </Link>

          <Link
            aria-label={`Wishlist, ${wishlistCount} items`}
            className="relative hidden h-11 w-9 items-center justify-center text-black transition hover:opacity-70 sm:flex"
            title="Wishlist"
            to="/wishlist"
          >
            <Heart size={20} strokeWidth={1.8} />
            {wishlistCount > 0 && (
              <span className="absolute -right-1 top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-black px-1 text-[10px] font-bold text-white shadow-xs">
                {wishlistCount}
              </span>
            )}
          </Link>

          <Link
            aria-label="Account"
            className="hidden h-11 w-9 items-center justify-center text-black transition hover:opacity-70 sm:flex"
            title="Account"
            to="/login"
          >
            <UserIcon />
          </Link>

          <Link
            aria-label={`Bag, ${itemCount} items`}
            className="relative flex h-11 w-9 items-center justify-center text-black transition hover:opacity-70"
            to="/cart"
          >
            <BagIcon />
            <span className="absolute -right-1 top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-black px-1 text-[10px] font-bold text-white shadow-xs">
              {itemCount}
            </span>
          </Link>
        </div>
      </div>

      {menuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-neutral-200 bg-white px-5 py-4 text-black lg:hidden"
          id="primary-navigation"
        >
          <div className="flex flex-col divide-y divide-neutral-200">
            {navLinks.map((link) => {
              const active = isLinkActive(link);
              return (
                <Link
                  aria-current={active ? "page" : undefined}
                  className={`py-3 text-xs font-bold uppercase tracking-[0.14em] transition hover:text-black ${
                    active
                      ? "border-l-2 border-black pl-3 text-black"
                      : "text-neutral-500"
                  }`}
                  key={link.label}
                  onClick={() => setMenuOpen(false)}
                  to={link.to}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              className="py-3 text-xs font-bold uppercase tracking-[0.14em] text-black transition hover:text-neutral-500"
              onClick={() => setMenuOpen(false)}
              to="/login"
            >
              Sign In / Account
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}

export default Header;
