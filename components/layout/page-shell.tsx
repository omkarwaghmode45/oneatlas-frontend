import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/navigation/navbar";

export function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      <main>{children}</main>
      <Footer />
    </>
  );
}
