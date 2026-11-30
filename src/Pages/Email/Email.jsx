import React, { useState } from "react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

export default function Email() {
  const [copied, setCopied] = useState(false);

  const email = "ahmadfaadli05@gmail.com";

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch (error) {
      console.error("Gagal menyalin email:", error);
    }
  };

  return (
    <div className="min-h-screen w-full bg-black">
      {/* Navbar */}
      <Navbar />

      {/* Content */}
      <main className="min-h-[70vh] w-full px-4 py-12 sm:px-6 md:px-8 lg:px-12">
        <div className="mx-auto flex min-h-[60vh] w-full max-w-3xl items-center justify-center">
          <div className="w-full">
            {/* Header */}
            <div className="mb-8 text-center">
              <h1 className="text-2xl font-semibold text-white sm:text-3xl md:text-4xl">
                Email
              </h1>

              <p className="mt-2 text-sm text-gray-400 sm:text-base">
                Silakan salin alamat email saya untuk menghubungi saya.
              </p>
            </div>

            {/* Email */}
            <div className="flex w-full items-center rounded-xl border border-gray-700 bg-gray-900 p-2 shadow-sm">
              {/* Email Address */}
              <div className="min-w-0 flex-1 px-3 py-2 sm:px-4">
                <p className="truncate text-sm font-medium text-white sm:text-base">
                  {email}
                </p>
              </div>

              {/* Copy Button */}
              <button
                type="button"
                onClick={handleCopy}
                className="
                  shrink-0
                  rounded-lg
                  bg-white
                  px-4
                  py-2.5
                  text-sm
                  font-medium
                  text-black
                  transition
                  hover:bg-gray-200
                  active:scale-[0.98]
                  sm:px-5
                "
              >
                {copied ? "Copied!" : "Copy Email"}
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}