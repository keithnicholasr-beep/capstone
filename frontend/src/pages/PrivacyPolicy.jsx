import { PageHeader } from "../components/ui/Common";
export default function PrivacyPolicy() {
  return (
    <>
      <PageHeader
        title="Privacy policy"
        description="Draft for human review · 30 November 2026"
      />
      <article className="prose">
        <div className="notice">
          Educational local scaffold. This draft must be finalized and reviewed
          before public launch.
        </div>
        <h2>Current processing</h2>
        <p>
          The dashboard displays fictional local fixtures. It does not collect
          host or network telemetry. Theme and reduced-motion choices are stored
          in browser localStorage. Font files are served with the application.
          No analytics or external font service is configured.
        </p>
        <h2>Planned telemetry</h2>
        <p>
          Future integrations may process IP addresses, ports, timestamps, host
          identifiers, process names, executable paths and resource utilization.
          These can identify people or reveal sensitive activity. Monitoring
          must be authorized and limited to an agreed purpose.
        </p>
        <h2>Purpose and storage</h2>
        <p>
          Planned processing supports security research, contextual alerts and
          investigation. PostgreSQL configuration is scaffolded, but routes do
          not store submitted telemetry. Hosting, access controls, backups and
          third-party processors require decisions before real data is used.
        </p>
        <h2>Retention, rights and contact</h2>
        <p>
          Requires owner review: responsible operator, contact details,
          applicable rights, retention periods, deletion procedure, legal basis
          and jurisdiction. No retention commitment or legal compliance claim is
          made by this draft.
        </p>
        <h2>Security and changes</h2>
        <p>
          The scaffold has no authentication and must remain local. Before
          operational use, establish access restrictions, encryption, incident
          procedures and an update-notification policy. Review this document
          whenever actual processing changes.
        </p>
      </article>
    </>
  );
}
