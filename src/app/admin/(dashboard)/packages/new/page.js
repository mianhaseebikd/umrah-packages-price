"use client";

import Link from "next/link";
import PackageForm from "@/components/admin/PackageForm";

export default function AdminAddPackagePage() {
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-base font-semibold text-[#222e3c]">
            Add New Package
          </h1>
          <p className="mt-0.5 text-sm text-[#6c757d]">
            Duration, star, month and city options come from Wise Umrah
            definitions — not hardcoded.
          </p>
        </div>
        <Link
          href="/admin/packages"
          className="rounded-md border border-[#dce3ee] px-3 py-2 text-sm font-semibold text-[#3e4676]"
        >
          Back to all packages
        </Link>
      </div>
      <PackageForm mode="create" />
    </div>
  );
}
