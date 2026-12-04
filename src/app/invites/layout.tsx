import LenisProvider from "../../../components/LenisProvider";

export default function InvitesLayout({ children }: { children: React.ReactNode }) {
  return <LenisProvider>{children}</LenisProvider>;
}