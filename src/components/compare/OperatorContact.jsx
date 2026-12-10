import { Mail, MessageCircle, Phone } from "lucide-react";
import { SITE } from "@/lib/constants";

export default function OperatorContact({ operator, packageTitle }) {
  const agency = operator?.agencyName || SITE.name;
  const phone = operator?.phone || null;
  const email = operator?.email || SITE.email || null;
  const whatsapp = operator?.whatsapp || null;
  const person = operator?.contactPerson || null;
  const note = operator?.note || SITE.contactNote;
  const subject = encodeURIComponent(`Inquiry: ${packageTitle || "Umrah package"}`);
  const body = encodeURIComponent(
    `Assalamualaikum,\n\nI would like to inquire about: ${packageTitle || "a listed Umrah package"}.\nPlease share confirmed availability and final pricing.\n`,
  );

  return (
    <div className="card-shadow rounded-2xl bg-white p-4 sm:p-5">
      <p className="text-sm font-medium text-teal">Travel inquiry</p>
      <h3 className="mt-1 text-lg font-semibold text-navy">{agency}</h3>
      {person ? (
        <p className="mt-1 text-sm text-muted">Contact person: {person}</p>
      ) : (
        <p className="mt-1 text-sm text-muted">Contact person: Not listed</p>
      )}
      <p className="mt-2 text-xs leading-5 text-muted">{note}</p>

      <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
        {phone ? (
          <a
            href={`tel:${phone.replace(/\s/g, "")}`}
            className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-light-blue px-4 text-sm font-medium text-navy transition-colors hover:text-teal-hover"
          >
            <Phone className="h-4 w-4 text-teal" />
            {phone}
          </a>
        ) : null}

        {whatsapp ? (
          <a
            href={`https://wa.me/${whatsapp.replace(/\D/g, "")}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-light-blue px-4 text-sm font-medium text-navy transition-colors hover:text-teal-hover"
          >
            <MessageCircle className="h-4 w-4 text-teal" />
            WhatsApp
          </a>
        ) : (
          <span className="inline-flex h-10 items-center rounded-xl bg-light-blue/60 px-4 text-sm text-muted">
            WhatsApp: Not listed
          </span>
        )}

        {email ? (
          <a
            href={`mailto:${email}?subject=${subject}&body=${body}`}
            className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-teal px-4 text-sm font-semibold text-white transition-colors hover:bg-teal-hover hover:text-white"
          >
            <Mail className="h-4 w-4" />
            Package inquiry
          </a>
        ) : null}

        {email ? (
          <a
            href={`mailto:${email}?subject=${encodeURIComponent(`Quote request: ${packageTitle || "Umrah package"}`)}&body=${body}`}
            className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-navy px-4 text-sm font-semibold text-white transition-colors hover:bg-[#0f243f] hover:text-white"
          >
            Request a Quote
          </a>
        ) : null}
      </div>
    </div>
  );
}
