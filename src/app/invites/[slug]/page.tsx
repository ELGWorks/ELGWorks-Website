import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { couples, getCouple } from "../../../invitations/content";
import { designs } from "../../../invitations/designs";
import { dateParts } from "../../../invitations/format";

/** Next 16: the slug is only known per request, so don't require a static shell. */
export const instant = false;

type Props = { params: Promise<{ slug: string }> };

/** Build every invitation as a static page at deploy time. */
export function generateStaticParams() {
  return Object.keys(couples).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = getCouple((await params).slug);
  if (!c) return {};
  const d = dateParts(c);
  const title = `${c.partner1.first} & ${c.partner2.first} · ${d.month} ${d.day}, ${d.year}`;
  return {
    title,
    description: `You're invited to the wedding of ${c.partner1.first} and ${c.partner2.first}.`,
    robots: { index: false }, // private invitations stay out of Google
    openGraph: { title, images: c.photos.hero ? [c.photos.hero] : [] },
  };
}

export default async function InvitationPage({ params }: Props) {
  const couple = getCouple((await params).slug);
  if (!couple) notFound();
  const Design = designs[couple.design];
  return <Design couple={couple} />;
}
