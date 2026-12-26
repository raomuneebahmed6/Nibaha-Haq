"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const KEY = "nh-cookie-notice-v1";

export function CookieNotice() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem(KEY)) setVisible(true);
  }, []);

  if (!visible) return null;

  const dismiss = () => {
    localStorage.setItem(KEY, "1");
    setVisible(false);
  };

  return (
    <div
      role="dialog"
      aria-label="Cookie notice"
      className="fixed inset-x-3 bottom-3 z-[90] mx-auto max-w-2xl rounded-2xl border border-border bg-white p-4 text-sm text-ink/75 shadow-2xl sm:p-5"
    >
      <p>
        We use cookies to run this site and to show ads. Third-party vendors, including Google, may use cookies to serve
        ads based on your visits. Read our{" "}
        <Link href="/privacy-policy" className="font-semibold text-primary underline">
          Privacy Policy
        </Link>
        .
      </p>
      <div className="mt-3 flex gap-2">
        <button
          type="button"
          onClick={dismiss}
          className="rounded-full bg-primary px-5 py-2 text-sm font-semibold text-white hover:bg-primary-dark"
        >
          OK, got it
        </button>
      </div>
    </div>
  );
}
