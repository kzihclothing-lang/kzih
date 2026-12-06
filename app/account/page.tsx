import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Account",
  description: "KIZH client account portal.",
};

export default function AccountPage() {
  return (
    <div className="pt-28 lg:pt-36 pb-24 bg-obsidian min-h-screen">
      <div className="max-w-md mx-auto px-6">
        <p className="text-[10px] tracking-[0.32em] uppercase text-antique-silver mb-3">
          CLIENT PORTAL
        </p>
        <h1 className="font-display font-extrabold text-3xl sm:text-4xl tracking-[0.06em] uppercase text-bone mb-4">
          ACCOUNT
        </h1>
        <p className="text-xs text-antique-silver leading-relaxed mb-10">
          Authentication provider is configurable. Connect your preferred
          identity or storefront customer API to enable sign-in and order
          history.
        </p>

        <form className="space-y-5 border border-graphite p-6 sm:p-8 bg-charcoal/40">
          <div>
            <label
              htmlFor="account-email"
              className="block text-[10px] tracking-[0.24em] uppercase text-antique-silver mb-2"
            >
              EMAIL
            </label>
            <input
              id="account-email"
              type="email"
              placeholder="CLIENT@DOMAIN.COM"
              className="w-full bg-obsidian border border-graphite px-4 py-3 text-xs tracking-[0.12em] text-bone placeholder:text-antique-silver/40 focus:outline-none focus:border-bone"
            />
          </div>

          <div>
            <label
              htmlFor="account-password"
              className="block text-[10px] tracking-[0.24em] uppercase text-antique-silver mb-2"
            >
              PASSWORD
            </label>
            <input
              id="account-password"
              type="password"
              placeholder="••••••••"
              className="w-full bg-obsidian border border-graphite px-4 py-3 text-xs tracking-[0.12em] text-bone placeholder:text-antique-silver/40 focus:outline-none focus:border-bone"
            />
          </div>

          <button
            type="button"
            className="w-full py-3.5 bg-bone text-obsidian text-[11px] tracking-[0.26em] uppercase font-medium hover:bg-muted-silver transition-colors cursor-pointer"
          >
            SIGN IN
          </button>
        </form>

        <div className="mt-8 text-center">
          <Link
            href="/shop"
            className="text-[11px] tracking-[0.22em] uppercase text-muted-silver hover:text-bone underline"
          >
            RETURN TO SHOP
          </Link>
        </div>
      </div>
    </div>
  );
}

