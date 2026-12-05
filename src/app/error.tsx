"use client";

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main id="main" className="wrap" style={{ padding: "2rem 0" }}>
      <p className="kicker">Ledger</p>
      <h1>This page did not load</h1>
      <p>The desk hit a problem while drawing this view. Body Sit does not suggest treatment.</p>
      {error.digest ? <p className="muted">Reference {error.digest}</p> : null}
      <button className="btn" type="button" onClick={() => reset()}>
        Try again
      </button>
    </main>
  );
}
