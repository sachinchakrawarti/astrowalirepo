import Link from "next/link";
import Shell from "@/components/section/Shell";

export default function NotFound() {
  return (
    <Shell>
      <div className="container-bq py-24 text-center">
        <h1 className="text-3xl font-extrabold">That page isn&apos;t here</h1>
        <p className="text-muted mt-2">It may have been renamed. Search for it, or start from the sky today.</p>
        <Link href="/" className="qt-chip mt-6">Go to the home page</Link>
      </div>
    </Shell>
  );
}
