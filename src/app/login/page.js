
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import toast from "react-hot-toast";
import { Mail, Lock, ArrowRight } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { error } = await authClient.signIn.email({
        email,
        password,
      });

      if (error) {
        toast.error(error.message || "Login failed");
        return;
      }

      toast.success("Login successful!");
      router.push("/");
      router.refresh();
    } catch (error) {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setGoogleLoading(true);

    try {
      const { error } = await authClient.signIn.social({
        provider: "google",
        callbackURL: "/",
      });

      if (error) {
        toast.error(error.message || "Google login failed");
        setGoogleLoading(false);
      }
    } catch (error) {
      toast.error("Unable to sign in with Google.");
      setGoogleLoading(false);
    }
  };

  return (
    <main className="flex-1 bg-[#faf9f6] px-6 py-16 md:py-24">
      <div className="max-w-md mx-auto">
        <div className="text-center mb-10">
          <p className="text-xs tracking-[0.3em] text-[#8b7355] uppercase mb-4">
            Welcome Back
          </p>

          <h1 className="text-4xl md:text-5xl font-serif text-[#292820]">
            Sign In
          </h1>

          <p className="text-sm text-[#777166] mt-4">
            Sign in to explore your favorite tile collections.
          </p>
        </div>

        <form
          onSubmit={handleLogin}
          className="bg-white border border-[#e9e4da] p-7 md:p-10 shadow-sm space-y-6"
        >
          <div>
            <label className="block text-sm font-medium mb-2 text-[#292820]">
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
            <label className="block text-sm font-medium mb-2 text-[#292820]">
              Password
            </label>

            <div className="flex items-center border border-[#e5dfd4] px-4">
              <Lock size={18} className="text-[#8b7355]" />

              <input
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full px-3 py-4 outline-none text-sm bg-transparent"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading || googleLoading}
            className="w-full flex items-center justify-center gap-3 bg-[#292820] text-white py-4 text-sm hover:bg-[#8b7355] transition-colors disabled:opacity-60"
          >
            {loading ? "Signing In..." : "Sign In"}
            {!loading && <ArrowRight size={17} />}
          </button>

          <div className="flex items-center gap-4">
            <div className="flex-1 h-px bg-[#e9e4da]" />
            <span className="text-xs text-[#999184]">OR</span>
            <div className="flex-1 h-px bg-[#e9e4da]" />
          </div>

          <button
            type="button"
            onClick={handleGoogleLogin}
            disabled={googleLoading || loading}
            className="w-full flex items-center justify-center gap-3 border border-[#e5dfd4] py-4 text-sm text-[#292820] hover:bg-[#faf9f6] transition-colors disabled:opacity-60"
          >
            <span className="font-bold text-lg">G</span>
            {googleLoading ? "Connecting to Google..." : "Continue with Google"}
          </button>

          <p className="text-center text-sm text-[#777166]">
            Don't have an account?{" "}
            <Link
              href="/register"
              className="text-[#8b7355] font-semibold hover:underline"
            >
              Create Account
            </Link>
          </p>
        </form>
      </div>
    </main>
  );
}
