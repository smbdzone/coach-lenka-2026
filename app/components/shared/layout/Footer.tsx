import Image from "next/image";
import Link from "next/link";

// Only links to pages that exist. Social, FAQ, referral and legal links were
// removed until real URLs/pages are available.
const quickLinks = [
  { text: "Home", href: "/" },
  { text: "About Me", href: "/about/lenka" },
  { text: "Service", href: "/service" },
  { text: "Contact", href: "/contact" },
];
const newsLinks = [{ text: "Fitness Blog", href: "/coach-corner" }];

export default function Footer() {
  return (
    <footer className="text-white bg-[#191919] py-3 sm:py-6 px-3 sm:px-10">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-1 sm:gap-6 lg:gap-12 mb-2 sm:mb-12">
          {/* Logo and Socials */}
          <div className="space-y-4 sm:space-y-6">
            <Image
              src="/images/logos/Logo.png"
              alt="Coach Lenkai Logo"
              width={200}
              height={60}
              className="lg:mb-6 lg:h-[40px] lg:w-[180px] md:h-[40px] md:w-[140px] h-[20px] w-[100px]"
            />

            <div className="space-y-2 sm:space-y-4">
              <h3 className="text-[12px] sm:text-lg font-semibold">
                Subscribe to our newsletter!
              </h3>
              <div className="flex">
                <input
                  type="email"
                  placeholder="Enter Email"
                  className="flex-1 bg-transparent border-b border-gray-600 text-[12px] pb-2 text-white placeholder-gray-400 focus:outline-none focus:border-orange-500"
                />
                <button
                  type="submit"
                  className="ml-4 text-orange-500 hover:text-orange-400 transition-colors"
                  aria-label="Subscribe"
                >
                  <img
                    src="/images/icons/topRightCornerArrow.png"
                    alt="top right arrow"
                  />
                </button>
              </div>
            </div>
          </div>

          {/* Quick Links - Desktop */}
          <div className="mt-4 hidden sm:block sm:mt-10">
            <h3 className="text-[12px] sm:text-lg font-semibold sm:mb-6">
              Quick links
            </h3>
            <ul className="space-y-4">
              {quickLinks.map(({ text, href }, i) => (
                <li
                  key={i}
                  className="text-[8px] sm:text-sm text-gray-300 hover:text-white transition-colors"
                >
                  <Link href={href} className="inline-block">
                    {text}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links + News - Mobile */}
          <div className="flex sm:hidden justify-between">
            <div className="mt-2">
              <h3 className="text-[12px] font-semibold">Quick links</h3>
              <ul className="space-y-1 mt-2">
                {quickLinks.map(({ text, href }, i) => (
                  <li
                    key={i}
                    className="text-[8px] text-gray-300 hover:text-white transition-colors"
                  >
                    <Link href={href} className="inline-block">
                      {text}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-2">
              <h3 className="text-[12px] font-semibold">News</h3>
              <ul className="space-y-1 mt-2">
                {newsLinks.map(({ text, href }, i) => (
                  <li
                    key={i}
                    className="text-[8px] text-gray-300 hover:text-white transition-colors"
                  >
                    <Link href={href} className="inline-block">
                      {text}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* News - Desktop */}
          <div className="mt-4 hidden sm:block sm:mt-10">
            <h3 className="text-[12px] sm:text-lg font-semibold sm:mb-6">
              News
            </h3>
            <ul className="space-y-2 sm:space-y-4">
              {newsLinks.map(({ text, href }, i) => (
                <li
                  key={i}
                  className="text-[8px] sm:text-sm text-gray-300 hover:text-white transition-colors"
                >
                  <Link href={href} className="inline-block">
                    {text}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Fitness Services */}
          <div className="mt-2 sm:mt-10">
            <h3 className="text-[12px] sm:text-lg font-semibold sm:mb-6">
              Fitness Services
            </h3>
            <ul className="space-y-1 sm:space-y-4 pt-1">
              <li className="text-[8px] sm:text-sm text-gray-300 hover:text-white transition-colors">
                <Link href="/contact" className="inline-block">
                  Book a Free Consultation
                </Link>
              </li>
              <li className="text-[8px] sm:text-sm text-gray-300 hover:text-white transition-colors">
                <Link href="/service/sessions" className="inline-block">
                  Membership & Pricing
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-700 pt-2 sm:pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-2 sm:space-y-4 md:space-y-0">
            <p className="text-gray-400 text-[12px] sm:text-sm">
              © 2025 SMB DigitalZone. All rights reserved
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
