"use client";

export default function GlobalError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: "Georgia, serif", background: "#f3eadc", color: "#2a261c", padding: "2rem" }}>
        <h1>Body Sit needs a moment</h1>
        <p>The page failed before it could render. Minutes and a body word are a record. A clinician makes any medical judgment. Body Sit does not suggest treatment.</p>
        {error.digest ? <p>Reference {error.digest}</p> : null}
        <button type="button" onClick={() => reset()}>
          Try again
        </button>
      </body>
    </html>
  );
}
