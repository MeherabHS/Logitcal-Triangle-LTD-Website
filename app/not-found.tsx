import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import ErrorView from "@/components/brand/ErrorView";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <ErrorView
      code="404"
      title="This page has moved or never existed."
      body="The link may be old, or the address may have a typo. Try one of the pages below, or start again from the homepage."
      actions={
        <>
          <Link href="/" className="btn btn-blue">
            Back to the homepage <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
          <Link href="/contact" className="btn btn-line">
            Contact us
          </Link>
        </>
      }
    />
  );
}
