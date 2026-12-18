"use client";
import Link from "next/link";
import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import Image from "next/image";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "about", href: "/about/lenka" },
  {
    label: "services",
    href: "/service",
    dropdown: [
      { label: "All Services", href: "/service" },
      { label: "Training & Nutrition Plans", href: "/service/service-detail" },
      { label: "Book a Class", href: "/service/classes" },
      { label: "Book a Session", href: "/service/sessions" },
    ],
  },
  // Classes list (and booking) gets its own top-level link so it's easy to find
  { label: "classes", href: "/service/classes" },
  { label: "Coach's Corner", href: "/coach-corner" },
  { label: "Contact Us", href: "/contact" },
];

const HeaderSection = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const closeMenu = () => {
    setMobileMenuOpen(false);
    setOpenDropdown(null);
  };

  return (
    <nav className="border-b border-[#FFFFFF]/10 py-5 sm:px-4 relative z-50">
      <div className="flex items-center justify-between">
        {/* Logo */}
        <Link href="/">
          <Image
            src="/images/logos/Logo.png"
            alt="Logo"
            width={150}
            height={50}
            className="h-5 sm:h-8 md:h-7   w-auto lg:h-9 xl:h-8"
            priority
          />
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-6 lg:space-x-8">
          {navLinks.map((link) =>
            link.dropdown ? (
              <div className="relative group" key={link.label}>
                <button className="font-medium hover:underline transition-colors">
                  {link.label}
                </button>
                <div className="absolute top-3.5 mt-2 -left-2.5 bg-[#1A1A1A] shadow-md rounded z-30 hidden group-hover:block min-w-[80px]">
                  {link.dropdown.map((item) => (
                    <Link
                      key={item.label}
                      href={item.href}
                      className="block px-3 py-2 text-sm hover:bg-[#252525] whitespace-nowrap"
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
                className="font-medium hover:underline transition-colors"
              >
                {link.label}
              </Link>
            )
          )}
        </div>

        {/* Hamburger Icon */}
        <button
          className="md:hidden text-white flex items-center "
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-label="Toggle Menu"
        >
          {mobileMenuOpen ? (
            <X size={28} className="sm:w-7 sm:h-7 w-4 h-4" />
          ) : (
            <Menu size={28} className="sm:w-7 sm:h-7 w-5 h-5" />
          )}
        </button>
      </div>

      {/* Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 bg-black/50 z-40" onClick={closeMenu} />
      )}

      {/* Slide-In Mobile Menu */}
      <div
        className={`fixed top-0 right-0 h-full w-3/4 max-w-xs bg-[#272727] z-50 shadow-lg transform transition-transform duration-300 ease-in-out ${
          mobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="p-6 space-y-6">
          {/* Close button */}
          <div className="flex justify-end">
            <button onClick={closeMenu} aria-label="Close Menu">
              <X size={24} />
            </button>
          </div>

          {/* Mobile Nav Links */}
          {navLinks.map((link) =>
            link.dropdown ? (
              <div key={link.label} className="space-y-2">
                <button
                  onClick={() =>
                    setOpenDropdown(
                      openDropdown === link.label ? null : link.label
                    )
                  }
                  className="flex justify-between items-center w-full  text-white"
                >
                  {link.label}
                  <span className="text-sm">
                    {openDropdown === link.label ? "−" : "+"}
                  </span>
                </button>
                {openDropdown === link.label && (
                  <div className="pl-4 mt-1 space-y-2">
                    {link.dropdown.map((item) => (
                      <Link
                        key={item.label}
                        href={item.href}
                        onClick={closeMenu}
                        className="block text-sm text-gray-300 hover:underline"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={link.label}
                href={link.href}
                onClick={closeMenu}
                className="block  text-white hover:underline"
              >
                {link.label}
              </Link>
            )
          )}
        </div>
      </div>
    </nav>
  );
};

export default HeaderSection;
