"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import PackageForm from "@/components/admin/PackageForm";

export default function AdminEditPackagePage() {
  const params = useParams();
  const id = params?.id;
  const [item, setItem] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!id) return;
    fetch("/api/admin/packages")
      .then((r) => r.json())
      .then((data) => {
        const found = (data.items || []).find((p) => p._id === id);
        if (!found) {
          setError("Package not found");
          return;
        }
        setItem(found);
      });
  }, [id]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-base font-semibold text-[#222e3c]">
            Edit Package
          </h1>
          <p className="mt-0.5 text-sm text-[#6c757d]">
            Update criteria and content for this Umrah package.
          </p>
        </div>
        <Link
          href="/admin/packages"
          className="rounded-md border border-[#dce3ee] px-3 py-2 text-sm font-semibold text-[#3e4676]"
        >
          Back to all packages
        </Link>
      </div>
      {error ? <p className="text-sm text-red-600">{error}</p> : null}
      {!item && !error ? (
        <p className="text-sm text-[#6c757d]">Loading...</p>
      ) : null}
      {item ? <PackageForm mode="edit" initialItem={item} /> : null}
    </div>
  );
}
