
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { User, Mail, Camera, Save, ArrowLeft } from "lucide-react";
import { authClient } from "@/lib/auth-client";

export default function MyProfile() {
  const router = useRouter();

  const { data: session, isPending } = authClient.useSession();

  const [name, setName] = useState("");
  const [image, setImage] = useState("");
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  const user = session?.user;

  useEffect(() => {
    if (user) {
      setName(user.name || "");
      setImage(user.image || "");
    }
  }, [user]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    setMessage("");

    if (!name.trim()) {
      setMessage("Please enter your name.");
      return;
    }

    try {
      setSaving(true);

      const { error } = await authClient.updateUser({
        name: name.trim(),
        image: image.trim() || null,
      });

      if (error) {
        setMessage(error.message || "Could not update your profile.");
        return;
      }

      setMessage("Your profile was updated successfully!");
      router.refresh();
    } catch (error) {
      console.error("Profile update error:", error);
      setMessage("Something went wrong. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  if (isPending) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center bg-[#faf9f6]">
        <p className="text-[#8b7355]">Loading your profile...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <main className="min-h-[70vh] flex items-center justify-center bg-[#faf9f6] px-6">
        <div className="text-center max-w-md">
          <User size={42} className="mx-auto mb-5 text-[#8b7355]" />
          <h1 className="font-serif text-3xl text-[#292820] mb-3">
            Your Personal Space
          </h1>
          <p className="text-[#777267] mb-7">
            Please log in to view and manage your profile.
          </p>
          <Link
            href="/login"
            className="inline-block bg-[#292820] text-white px-8 py-3 text-sm hover:bg-[#8b7355] transition-colors"
          >
            Login to Continue
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#faf9f6] px-6 py-16">
      <div className="max-w-5xl mx-auto">

        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-[#8b7355] hover:text-[#292820] mb-10"
        >
          <ArrowLeft size={16} />
          Back to Home
        </Link>

        <div className="mb-10">
          <p className="text-xs tracking-[0.3em] text-[#8b7355] uppercase mb-3">
            Your Account
          </p>
          <h1 className="font-serif text-4xl md:text-5xl text-[#292820]">
            My Profile
          </h1>
          <p className="text-[#777267] mt-3">
            Manage your personal information and account details.
          </p>
        </div>

        <div className="grid md:grid-cols-[280px_1fr] gap-8">

          {/* Profile Summary */}
          <aside className="bg-white border border-[#e9e4da] p-8 h-fit">
            <div className="w-24 h-24 mx-auto mb-5 rounded-full bg-[#eee9df] flex items-center justify-center overflow-hidden">
              {image ? (
                <img
                  src={image}
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              ) : (
                <User size={38} className="text-[#8b7355]" />
              )}
            </div>

            <h2 className="text-center font-serif text-xl text-[#292820]">
              {user.name || "Your Name"}
            </h2>

            <p className="text-center text-sm text-[#8b7355] mt-2 break-all">
              {user.email}
            </p>

            <div className="border-t border-[#e9e4da] mt-7 pt-5">
              <p className="text-xs tracking-widest text-[#a39a8b] uppercase">
                Account Status
              </p>
              <p className="text-sm text-[#625e54] mt-2">
                Registered Member
              </p>
            </div>
          </aside>

          {/* Edit Profile Form */}
          <section className="bg-white border border-[#e9e4da] p-6 md:p-10">
            <h2 className="font-serif text-2xl text-[#292820] mb-2">
              Personal Information
            </h2>

            <p className="text-sm text-[#777267] mb-8">
              Update your profile information below.
            </p>

            <form onSubmit={handleUpdate} className="space-y-6">

              <div>
                <label className="block text-sm font-medium text-[#625e54] mb-2">
                  Full Name
                </label>

                <div className="flex items-center border border-[#e9e4da] px-4">
                  <User size={18} className="text-[#a39a8b]" />
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full p-4 outline-none bg-transparent text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#625e54] mb-2">
                  Email Address
                </label>

                <div className="flex items-center border border-[#e9e4da] px-4 bg-[#f7f5f0]">
                  <Mail size={18} className="text-[#a39a8b]" />
                  <input
                    type="email"
                    value={user.email || ""}
                    readOnly
                    className="w-full p-4 outline-none bg-transparent text-sm text-[#999]"
                  />
                </div>
                <p className="text-xs text-[#a39a8b] mt-2">
                  Your registered email address cannot be changed here.
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#625e54] mb-2">
                  Profile Image URL
                </label>

                <div className="flex items-center border border-[#e9e4da] px-4">
                  <Camera size={18} className="text-[#a39a8b]" />
                  <input
                    type="url"
                    value={image}
                    onChange={(e) => setImage(e.target.value)}
                    placeholder="Paste your image URL"
                    className="w-full p-4 outline-none bg-transparent text-sm"
                  />
                </div>
              </div>

              {message && (
                <p className="text-sm text-[#8b7355]" role="status">
                  {message}
                </p>
              )}

              <button
                type="submit"
                disabled={saving}
                className="flex items-center justify-center gap-2 bg-[#292820] text-white px-8 py-4 text-sm hover:bg-[#8b7355] transition-colors disabled:opacity-60"
              >
                <Save size={17} />
                {saving ? "Saving..." : "Save Changes"}
              </button>

            </form>
          </section>
        </div>
      </div>
    </main>
  );
}
