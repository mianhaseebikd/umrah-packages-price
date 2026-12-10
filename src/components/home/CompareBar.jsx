"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";
import { useCompare } from "@/context/CompareContext";
import { formatPKR } from "@/lib/packages";

export default function CompareBar() {
  const pathname = usePathname();
  const { selected, count, max, removeCompare, clearCompare } = useCompare();

  if (count === 0 || pathname === "/compare") return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 bg-navy px-4 py-3 text-white">
      <div className="mx-auto flex w-full max-w-[1250px] flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 flex-1 items-center gap-3 overflow-x-auto">
          <p className="shrink-0 text-sm font-semibold text-teal">
            Compare ({count}/{max})
          </p>
          {selected.map((pkg) => (
            <div
              key={pkg.id}
              className="flex min-w-[180px] items-center gap-2 rounded-xl bg-white/10 px-2.5 py-2"
            >
              <div className="relative h-10 w-10 overflow-hidden rounded-lg bg-white/20">
                <Image
                  src={pkg.image}
                  alt={pkg.title}
                  fill
                  className="object-cover"
                  sizes="40px"
                />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-semibold">{pkg.title}</p>
                <p className="text-[11px] text-teal">{formatPKR(pkg.pricePerPerson)}</p>
              </div>
              <button
                type="button"
                aria-label={`Remove ${pkg.title}`}
                onClick={() => removeCompare(pkg.id)}
                className="cursor-pointer rounded-md p-1 text-white/70 transition-colors hover:bg-white/10 hover:text-white"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={clearCompare}
            className="h-10 cursor-pointer rounded-xl px-4 text-sm font-medium text-white/80 transition-colors hover:bg-white/10 hover:text-white"
          >
            Clear
          </button>
          {count >= 2 ? (
            <Link
              href="/compare"
              className="inline-flex h-10 cursor-pointer items-center justify-center rounded-xl bg-teal px-4 text-sm font-semibold text-white transition-colors hover:bg-teal-hover"
            >
              Compare Packages
            </Link>
          ) : (
            <p className="text-xs text-white/70">Select 1 more package</p>
          )}
        </div>
      </div>
    </div>
  );
}
