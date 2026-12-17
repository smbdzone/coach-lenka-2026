"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import InputField from "@/app/components/shared/common/InputField";
import Button from "@/app/components/shared/common/Button";

export default function ForgotPasswordPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    toast.loading("Sending reset link...");

    try {
      const res = await fetch("/api/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();
      toast.dismiss();

      if (!res.ok) {
        toast.error(data.error || "Failed to send reset link");
      } else {
        toast.success(
          data.message ||
            "If this email is registered, a reset link has been sent"
        );
        router.push("/login");
      }
    } catch (err) {
      toast.dismiss();
      toast.error("Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#272727] text-white">
      <form
        onSubmit={handleSubmit}
        className="bg-[#191919] p-8 w-[400px] rounded-lg shadow-md"
      >
        <h1 className="text-xl font-semibold mb-6">Forgot Password</h1>
        <p className="text-sm text-gray-400 mb-6">
          Enter your registered email and we’ll send you a password reset link.
        </p>

        <InputField
          label="Email"
          name="email"
          type="email"
          value={email}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setEmail(e.target.value)
          }
          placeholder="username@gmail.com"
          required
          className="w-full p-2 rounded bg-white text-black placeholder-gray-400 focus:outline-none"
        />

        <Button
          type="submit"
          disabled={loading}
          className="w-full mt-4 py-2 bg-[#f15c36] hover:bg-[#d84d2b] transition rounded text-white font-semibold"
        >
          {loading ? "Sending..." : "Send Reset Link"}
        </Button>
      </form>
    </div>
  );
}
