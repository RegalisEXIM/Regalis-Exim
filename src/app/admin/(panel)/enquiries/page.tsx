import { rows } from "@/lib/admin-data";
import type { Enquiry } from "@/lib/types";
import RowActions from "../RowActions";

export default async function Enquiries() {
  const list = await rows<Enquiry>("enquiries", "created_at", false);
  return (
    <>
      <h1 className="page-title">Enquiries</h1>
      <p className="muted">Messages sent from the contact form on your website. New ones are highlighted.</p>
      <div className="enq-list">
        {list.map((e) => (
          <details key={e.id} className={`card enq ${e.is_read ? "" : "unread"}`}>
            <summary>
              <span>
                {!e.is_read ? <span className="badge gold">New</span> : null} <strong>{e.name}</strong> {e.company ? <span className="muted">· {e.company}</span> : null}
                <span className="muted small"> · {e.product || "General"} · {new Date(e.created_at).toLocaleString("en-GB")}</span>
              </span>
            </summary>
            <dl className="enq-grid">
              <dt>Email</dt><dd><a href={`mailto:${e.email}`}>{e.email}</a></dd>
              {e.phone ? <><dt>Phone</dt><dd>{e.phone}</dd></> : null}
              {e.country ? <><dt>Destination</dt><dd>{e.country}</dd></> : null}
              {e.product ? <><dt>Product</dt><dd>{e.product}</dd></> : null}
              {e.quantity ? <><dt>Quantity</dt><dd>{e.quantity}</dd></> : null}
              {e.message ? <><dt>Message</dt><dd className="pre">{e.message}</dd></> : null}
              {e.source ? <><dt>Sent from</dt><dd className="muted small">{e.source}</dd></> : null}
            </dl>
            <div className="row-actions">
              <a className="abtn sm primary" href={`mailto:${e.email}?subject=${encodeURIComponent("Re: your enquiry" + (e.product ? ` for ${e.product}` : ""))}`}>Reply by email</a>
              <RowActions table="enquiries" id={e.id} back="/admin/enquiries" move={false} toggleLabel={e.is_read ? "Mark as new" : "Mark as read"} />
            </div>
          </details>
        ))}
        {!list.length ? <p className="muted">No enquiries yet.</p> : null}
      </div>
    </>
  );
}
