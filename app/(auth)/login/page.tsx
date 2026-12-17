"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Eye, EyeOff } from "lucide-react";
import { signIn } from "next-auth/react";
import toast from "react-hot-toast";

import InputField from "@/app/components/shared/common/InputField";
import Button from "@/app/components/shared/common/Button";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    toast.loading("Signing in..."); // optional toast feedback

    try {
      const res = await signIn("credentials", {
        redirect: false,
        email,
        password,
      });

      if (res?.error) {
        setError(res.error);
        toast.dismiss();
        toast.error(res.error);
      } else {
        toast.dismiss();
        toast.success("Signed in successfully!");
        router.push("/dashboard");
      }
    } catch (err) {
      console.error(err);
      toast.dismiss();
      toast.error("Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#272727] text-white">
      <form
        onSubmit={handleLogin}
        className="bg-[#191919] p-8 py-13 px-15 w-[400px] rounded-lg shadow-md"
      >
        {/* Logo */}
        <div className="flex justify-center mb-8">
          <Image
            src="/images/logos/Logo.png"
            alt="Coach Lenka"
            width={200}
            height={45}
            className="h-[45px] w-[200px]"
          />
        </div>

        <h1 className="text-xl font-semibold mb-4">Login</h1>

        {/* Email */}
        <div className="mb-4">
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
        </div>

        {/* Password */}
        <div className="mb-2 relative">
          <InputField
            label="Password"
            name="password"
            type={showPassword ? "text" : "password"}
            value={password}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setPassword(e.target.value)
            }
            placeholder="Password"
            required
            className="w-full p-2 rounded bg-white text-black placeholder-gray-400 focus:outline-none"
          />
          <Button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute top-[43px] right-2 text-gray-500"
          >
            {showPassword ? <Eye size={16} /> : <EyeOff size={16} />}
          </Button>
        </div>

        {/* Forgot Password */}
        <div
          onClick={() => router.push("/forgot-password")}
          className="text-sm text-gray-400 mb-6 text-right cursor-pointer hover:underline"
        >
          Forgot Password?
        </div>

        {/* Submit Button */}
        {error && (
          <p className="text-red-500 text-sm mb-4 text-center">{error}</p>
        )}

        <Button
          type="submit"
          className="w-full py-2 bg-[#f15c36] hover:bg-[#d84d2b] transition rounded text-white font-semibold"
        >
          {loading ? "Signing in..." : "Sign in"}
        </Button>
      </form>
    </div>
  );
}
