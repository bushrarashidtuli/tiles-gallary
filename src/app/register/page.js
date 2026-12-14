"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import toast from "react-hot-toast";
import { User, Mail, Lock, Image, ArrowRight } from "lucide-react";

export default function RegisterPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [image, setImage] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { error } = await authClient.signUp.email({
        name,
        email,
        password,
        image: image || undefined,
      });

      if (error) {
        toast.error(error.message || "Registration failed");
        return;
      }

      toast.success("Account created successfully!");
      router.push("/login");
    } catch (error) {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex-1 bg-[#faf9f6] px-6 py-16 md:py-24">
      <div className="max-w-md mx-auto">
        <div className="text-center mb-10">
          <p className="text-xs tracking-[0.3em] text-[#8b7355] uppercase mb-4">
            Join Our Community
          </p>

          <h1 className="text-4xl md:text-5xl font-serif text-[#292820]">
            Create Account
          </h1>

          <p className="text-sm text-[#777166] mt-4">
            Create your account and discover beautiful tile collections.
          </p>
        </div>

        <form
          onSubmit={handleRegister}
          className="bg-white border border-[#e9e4da] p-7 md:p-10 shadow-sm space-y-5"
        >
          <div>
            <label className="block text-sm font-medium mb-2">
              Full Name
            </label>

            <div className="flex items-center border border-[#e5dfd4] px-4">
              <User size={18} className="text-[#8b7355]" />
              <input
                type="text"
                placeholder="Your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full px-3 py-4 outline-none text-sm bg-transparent"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Email Address
            </label>

            <div className="flex items-center border border-[#e5dfd4] px-4">
              <Mail size={18} className="text-[#8b7355]" />
              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-3 py-4 outline-none text-sm bg-transparent"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Profile Photo URL
            </label>

            <div className="flex items-center border border-[#e5dfd4] px-4">
              <Image size={18} className="text-[#8b7355]" />
              <input
                type="url"
                placeholder="https://example.com/photo.jpg"
                value={image}
                onChange={(e) => setImage(e.target.value)}
                className="w-full px-3 py-4 outline-none text-sm bg-transparent"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Password
            </label>

            <div className="flex items-center border border-[#e5dfd4] px-4">
              <Lock size={18} className="text-[#8b7355]" />
              <input
                type="password"
                placeholder="Create a password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={8}
                className="w-full px-3 py-4 outline-none text-sm bg-transparent"
              />
            </div>
            <p className="text-xs text-[#8b8173] mt-2">
              Use at least 8 characters.
            </p>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-3 bg-[#292820] text-white py-4 text-sm hover:bg-[#8b7355] transition-colors disabled:opacity-60"
          >
            {loading ? "Creating Account..." : "Create Account"}
            {!loading && <ArrowRight size={17} />}
          </button>

          <p className="text-center text-sm text-[#777166]">
            Already have an account?{" "}
            <Link
              href="/login"
              className="text-[#8b7355] font-semibold hover:underline"
            >
              Sign In
            </Link>
          </p>
        </form>
      </div>
    </main>
  );
}