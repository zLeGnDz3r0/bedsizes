import Link from "next/link";

export default function NotFound() {
  return (
    <main id="content">
      <div className="wrap">
        <p className="kicker">404</p>
        <h1>No page for that size</h1>
        <p>
          Try the <Link href="/">size chart</Link> or{" "}
          <Link href="/queen-mattress-dimensions">queen 60×80</Link>.
        </p>
      </div>
    </main>
  );
}
