import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, Star } from "lucide-react";

export default function HotelCard({ hotel }) {
  return (
    <article className="card-shadow card-shadow-lift flex h-full flex-col overflow-hidden rounded-2xl bg-white">
      <div className="relative aspect-[16/10] overflow-hidden bg-light-blue">
        <Image
          src={hotel.image}
          alt={hotel.name}
          fill
          quality={45}
          loading="lazy"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover object-center"
        />
        <span className="absolute top-3 left-3 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-navy">
          {hotel.categoryLabel}
        </span>
      </div>

      <div className="flex flex-1 flex-col px-5 py-5">
        <h3 className="text-[17px] font-bold tracking-tight text-navy">
          {hotel.name}
        </h3>
        <p className="mt-2 flex items-center gap-1.5 text-[13px] text-muted">
          <MapPin className="h-3.5 w-3.5 text-teal" strokeWidth={2.2} />
          {hotel.city} · {hotel.distance}
        </p>
        <p className="mt-2 flex items-center gap-1 text-[13px] font-semibold text-navy">
          <Star className="h-3.5 w-3.5 fill-gold text-gold" strokeWidth={0} />
          {hotel.stars} Star Hotel
        </p>
        <p className="mt-3 flex-1 text-[13px] leading-5 text-muted">
          {hotel.tagline}
        </p>
        <Link
          href={`/hotels/${hotel.slug}`}
          prefetch={false}
          className="mt-5 inline-flex h-11 items-center justify-center gap-1.5 rounded-full bg-teal px-4 text-sm font-semibold text-white transition-colors hover:bg-teal-hover hover:text-white"
        >
          View Hotel
          <ArrowRight className="h-3.5 w-3.5" strokeWidth={2.4} />
        </Link>
      </div>
    </article>
  );
}
