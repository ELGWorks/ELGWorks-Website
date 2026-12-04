import LenisProvider from "../../../components/LenisProvider";

/** Smooth scroll only for the main ELGWorks pages. Invitations (/invites) stay outside it. */
export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <LenisProvider>{children}</LenisProvider>;
}
