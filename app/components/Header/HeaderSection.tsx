import Link from "next/link";
import React from "react";
import { ShoppingCart, User } from "lucide-react";

const navLinks = [
  { label: "Home", href: "/" },
  {
    label: "About",
    href: "/",
    dropdown: [
      { label: "Lenka", href: "/about/lenka" },
      { label: "Classes", href: "/about/classes" },
      { label: "Sessions", href: "/about/sessions" },
    ],
  },
  { label: "Services", href: "/service" },
  { label: "Coach's Corner", href: "/coachBlog" },
  { label: "In Motion", href: "/contact" },
  { label: "Contact Us", href: "/contact" },
];

const HeaderSection = () => {
  return (
    <nav className="flex items-center gap-90 border-b-1 pb-7 pt-1 border-[#FFFFFF]/10">
      <div className="flex items-center">
        <Link href="/" className="text-[#FF5733] font-bold text-xl">
          <img src="/landingPage/Logo.png" alt="Logo" />
        </Link>
      </div>

      <div className="hidden relative right-15 md:flex items-center space-x-8">
        {navLinks.map((link) =>
          link.dropdown ? (
            <div className="relative group" key={link.label}>
              <Link
                href={link.href}
                className=" font-semibold font-hanson  hover:underline transition-colors"
              >
                {link.label}
              </Link>
              <div className="absolute -left-7 mt-2 top-5 w-36 bg-[#1A1A1A]  shadow-lg py-1 z-10 hidden group-hover:block">
                {link.dropdown.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="block px-4 py-2 hover:bg-[#252525]"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          ) : (
            <Link
              key={link.label}
              href={link.href}
              className=" font-semibold hover:underline transition-colors"
            >
              {link.label}
            </Link>
          ),
        )}
      </div>
    </nav>
  );
};

export default HeaderSection;
