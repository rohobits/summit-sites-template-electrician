import Link from "next/link";
import { siteConfig } from "@/siteConfig";

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4 py-24">
      <h1 className="font-display font-bold text-8xl mb-4" style={{ color: "var(--accent)" }}>
        404
      </h1>
      <h2 className="section-title mb-4">Page Not Found</h2>
      <p className="text-slate-500 text-lg mb-8 max-w-md">
        The page you&apos;re looking for doesn&apos;t exist. Let&apos;s get you back on track.
      </p>
      <div className="flex flex-wrap gap-4 justify-center">
        <Link href="/" className="btn-primary">
          Back to Home
        </Link>
        <Link href="/contact" className="btn-outline">
          Contact Us
        </Link>
      </div>
      <p className="mt-10 text-slate-400 text-sm">
        Need help?{" "}
        <a href={`tel:${siteConfig.phone.replace(/\D/g, "")}`} className="underline hover:text-slate-600">
          {siteConfig.phone}
        </a>
      </p>
    </div>
  );
}
