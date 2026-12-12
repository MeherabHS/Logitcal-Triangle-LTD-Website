"use client";

import { useEffect } from "react";
import Link from "next/link";
import { RotateCcw } from "lucide-react";

import ErrorView from "@/components/brand/ErrorView";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <ErrorView
      code="500"
      title="Something went wrong on our side."
      body="This page failed to load. Try again, and if it keeps happening, email info@logicaltriangle.co and tell us which page you were on."
      actions={
        <>
          <button type="button" onClick={reset} className="btn btn-blue">
            Try again <RotateCcw className="h-4 w-4" aria-hidden />
          </button>
          <Link href="/" className="btn btn-line">
            Back to the homepage
          </Link>
        </>
      }
    />
  );
}
