import Link from "next/link";
import { fullName } from "@/content/identity";

export default function NotFound() {
  return (
    <main className="not-found">
      <div className="not-found-card">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="portrait" src="/media/card-portrait.webp" width={84} height={84} alt="" />
        <p>{fullName}</p>
        <h1>Page not found</h1>
        <Link href="/" className="more-link">Back to my card</Link>
      </div>
    </main>
  );
}
