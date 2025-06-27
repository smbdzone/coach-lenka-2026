"use client";

import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#272727] text-white px-6 text-center">
      <h1 className="text-6xl font-bold mb-4">404</h1>
      <p className="text-2xl mb-6">Oops! Page not found.</p>
      <p className="mb-6 text-gray-400">
        The page you are looking for does not exist or has been moved.
      </p>
      <Link href="/">
        <button className="bg-[rgba(241,92,54,1)] hover:cursor-pointer text-white font-semibold px-6 py-3 rounded-full transition">
          Go to Homepage
        </button>
      </Link>
    </div>
  );
}
