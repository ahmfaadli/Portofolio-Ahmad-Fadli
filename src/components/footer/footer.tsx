import React, { Suspense } from "react";
import { footer } from "./config";
import SocialMediaButtons from "../social/social-media-icons";
import { config } from "@/data/config";
import { MapPin } from "lucide-react";

function CopyrightYear() {
  const year = new Date().getFullYear();
  return <>{year}</>;
}

function Footer() {
  return (
    <footer className="flex w-full shrink-0 flex-col items-center gap-2 border-t border-border px-4 py-6 sm:flex-row md:px-6 sm:justify-between">

      {/* Copyright */}
      <p className="text-xs text-gray-500 dark:text-gray-400">
        ©{" "}
        <Suspense fallback={null}>
          <CopyrightYear />
        </Suspense>{" "}
        {config.author}. All rights reserved.
      </p>

      {/* Social Media */}
      <SocialMediaButtons />

      {/* Location */}
      <div className="flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400 z-10">
        <MapPin size={14} />
        <span>Bogor, Bojong Gede, Susukan</span>
      </div>

    </footer>
  );
}

export default Footer;