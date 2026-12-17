"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { Suspense, useState } from "react";
import toast from "react-hot-toast";
import InputField from "@/app/components/shared/common/InputField";
import Button from "@/app/components/shared/common/Button";

export default function ResetPasswordPage() {
  return (
    <Suspense
      fallback={<div className="min-h-screen bg-[#272727]" aria-busy="true" />}
    >
      <ResetPasswordForm />
    </Suspense>
  );
}

function ResetPasswordForm() {
  const router = useRouter();
  const params = useSearchParams();
  const token = params.get("token");

  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) return toast.error("Invalid or missing token.");

    setLoading(true);
    toast.loading("Resetting password...");

    try {
      const res = await fetch("/api/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, password }),
      });

      const data = await res.json();
      toast.dismiss();

      if (!res.ok) toast.error(data.error || "Failed to reset password");
      else {
        toast.success("Password reset successful!");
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
        onSubmit={handleReset}
        className="bg-[#191919] p-8 w-[400px] rounded-lg shadow-md"
      >
        <h1 className="text-xl font-semibold mb-6">Reset Password</h1>

        <InputField
          label="New Password"
          name="password"
          type="password"
          value={password}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setPassword(e.target.value)
          }
          placeholder="Enter new password"
          required
          className="w-full p-2 rounded bg-white text-black placeholder-gray-400 focus:outline-none"
        />

        <Button
          type="submit"
          disabled={loading}
          className="w-full mt-4 py-2 bg-[#f15c36] hover:bg-[#d84d2b] transition rounded text-white font-semibold"
        >
          {loading ? "Resetting..." : "Reset Password"}
        </Button>
      </form>
    </div>
  );
}
