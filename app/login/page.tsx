import Link from "next/link";
import { Container } from "@/components/layout/container";
import { PageShell } from "@/components/layout/page-shell";
import { Button } from "@/components/ui/button";

export default function LoginPage() {
  return (
    <PageShell>
      <Container className="grid min-h-[65vh] place-items-center py-16">
        <div className="w-full max-w-md rounded-lg border border-white/10 bg-white/[.04] p-6">
          <h1 className="text-2xl font-semibold text-white">Login to OneAtlas</h1>
          <p className="mt-3 text-sm text-slate-400">Demo shell for the production frontend experience.</p>
          <Button className="mt-6 w-full" asChild><Link href="/#builder">Continue to builder</Link></Button>
        </div>
      </Container>
    </PageShell>
  );
}
