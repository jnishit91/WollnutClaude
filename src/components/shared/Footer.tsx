import Link from "next/link";
import Image from "next/image";
import { footerNav } from "@/config/nav";

export function Footer() {
  return (
    <footer className="border-t border-surface-800/50 bg-surface-950">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-2">
              <Image
                src="/images/logo-wollnut.png"
                alt="Wollnut Labs"
                width={220}
                height={70}
                className="h-10 w-auto"
              />
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-surface-400">
              GPU cloud for small Indian AI teams. Per-minute billing in rupees.
              Wollnut Labs resells GPU capacity provisioned through infrastructure partners.
            </p>
          </div>

          {/* Product */}
          <div>
            <h3 className="text-sm font-semibold text-white">Product</h3>
            <ul className="mt-4 space-y-2.5">
              {footerNav.product.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-surface-400 transition-colors hover:text-white"
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Developers */}
          <div>
            <h3 className="text-sm font-semibold text-white">Developers</h3>
            <ul className="mt-4 space-y-2.5">
              {footerNav.developers.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-surface-400 transition-colors hover:text-white"
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-sm font-semibold text-white">Company</h3>
            <ul className="mt-4 space-y-2.5">
              {footerNav.company.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-surface-400 transition-colors hover:text-white"
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* TODO (Nishit, before launch): replace with real legal entity name,
            registered address, GSTIN, working support email and WhatsApp.
            Do not deploy these placeholders. */}
        <div className="mt-6 flex flex-col items-center justify-between gap-4 border-t border-surface-800 pt-8 sm:flex-row">
          <p className="text-xs text-surface-500">
            &copy; {new Date().getFullYear()} Wollnut Labs. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link
              href="/terms"
              className="text-xs text-surface-500 hover:text-white"
            >
              Terms
            </Link>
            <Link
              href="/privacy"
              className="text-xs text-surface-500 hover:text-white"
            >
              Privacy
            </Link>
            <Link
              href="/refunds"
              className="text-xs text-surface-500 hover:text-white"
            >
              Refunds
            </Link>
            <Link
              href="/status"
              className="text-xs text-surface-500 hover:text-white"
            >
              Status
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
