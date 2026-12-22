import Link from "next/link";
import { Header } from "@/components/Header";

export default function NotFound() {
  return (
    <>
      <Header page="other" />
      <main id="main" className="wrap lost">
        <h1>This page isn’t here</h1>
        <p className="soft">The link may be old, or the page may have moved.</p>
        <Link className="btn" href="/">
          Go to the home page
        </Link>
      </main>
    </>
  );
}
