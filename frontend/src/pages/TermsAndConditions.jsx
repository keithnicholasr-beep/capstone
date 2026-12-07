import { PageHeader } from "../components/ui/Common";
export default function TermsAndConditions() {
  return (
    <>
      <PageHeader
        title="Terms & conditions"
        description="Draft for human review · 30 November 2026"
      />
      <article className="prose">
        <div className="notice">
          This educational draft is not professionally reviewed legal advice.
        </div>
        <h2>Purpose and authorized use</h2>
        <p>
          SentinelAI is an experimental university capstone foundation. Use it
          only with systems and data you are authorized to monitor. Unauthorized
          collection, interception, access and disclosure are prohibited.
        </p>
        <h2>Limitations and responsibility</h2>
        <p>
          No operational model, collector, explanation or correlation service is
          integrated. Fixture alerts are not evidence of incidents. Future
          detection may produce false positives and false negatives. SentinelAI
          does not guarantee prevention of security incidents. Users must verify
          findings before taking action.
        </p>
        <h2>Software and availability</h2>
        <p>
          Third-party dependencies retain their respective licenses and notices.
          Project ownership and licensing require the team's decision.
          Availability, support and maintenance commitments have not been
          established.
        </p>
        <h2>Review before launch</h2>
        <p>
          Requires human review: operator identity, contact, applicable
          jurisdiction, acceptable-use enforcement, any liability provisions,
          termination, dispute handling and changes to these terms. This draft
          does not invent enforceable commitments or a legal entity.
        </p>
      </article>
    </>
  );
}
