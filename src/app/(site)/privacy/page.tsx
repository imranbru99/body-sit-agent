import { PageIntro } from "@/components/bits";

export const metadata = {
  title: "Privacy",
  description: "How Body Sit stores notes, sessions, and contact messages on this install.",
};

export default function PrivacyPage() {
  return (
    <div className="wrap" style={{ padding: "2rem 0" }}>
      <PageIntro
        kicker="Privacy"
        title="Notes stay on this install."
        lede="Body Sit keeps minutes, body words, notes, and account details in the SQLite file for this desk."
      />
      <div className="prose">
        <p>
          A signed-in session is an httpOnly cookie. The token is a JWT signed with HS256. It is not readable by page
          scripts. The cookie lasts seven days.
        </p>
        <p>
          A contact message is saved in the office inbox. It is not emailed. There is no checkout, no file upload, and
          no live model call that would send your note elsewhere.
        </p>
        <p>
          CSV export downloads the rows you are allowed to see. A member export is their own notes. An office export
          of every note requires the export permission.
        </p>
        <p>
          You can update your name, phone, and address from the profile page, and you can turn share-line notices off.
          Notices stay inside the app. They are not sent as email.
        </p>
      </div>
    </div>
  );
}
