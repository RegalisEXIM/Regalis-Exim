"use client";
import { useActionState } from "react";
import { useSearchParams } from "next/navigation";
import Icon from "@/components/Icon";
import type { SiteSettings } from "@/lib/types";
import { submitEnquiry, type EnquiryState } from "@/app/actions/enquiry";
import { SectionHead } from "./common";

const telHref = (v: string) => `tel:${v.replace(/[^\d+]/g, "")}`;

export default function Contact({ d, settings, products }: { d: Record<string, any>; settings: SiteSettings; products: string[] }) {
  const sp = useSearchParams();
  const [state, action, pending] = useActionState<EnquiryState, FormData>(submitEnquiry, { ok: false });
  const pre = sp.get("product") || "";
  const qty = sp.get("quantity") || "";
  const dest = sp.get("destination") || "";
  return (
    <section className="section bg-white" id="enquiry">
      <div className="container">
        <SectionHead eyebrow={d.eyebrow} title={d.title} text={d.text} />
        <div className="contact-grid" style={d.showDetails ? undefined : { gridTemplateColumns: "1fr" }}>
          {d.showDetails ? (
            <div className="contact-cards">
              {settings.emails?.map((e, i) => (
                <div className="ccard" key={`e${i}`}><div className="ico"><Icon name="mail" /></div><div><div className="k">{e.label || "Email"}</div><a className="v" href={`mailto:${e.value}`}>{e.value}</a></div></div>
              ))}
              {settings.phones?.map((p, i) => (
                <div className="ccard" key={`p${i}`}><div className="ico"><Icon name="phone" /></div><div><div className="k">{p.label || "Phone"}</div><a className="v" href={telHref(p.value)}>{p.value}</a></div></div>
              ))}
              {settings.address ? (
                <div className="ccard"><div className="ico"><Icon name="pin" /></div><div><div className="k">Address</div><div className="v">{settings.address}</div></div></div>
              ) : null}
              {settings.businessHours ? (
                <div className="ccard"><div className="ico"><Icon name="clock" /></div><div><div className="k">Business hours</div><div className="v">{settings.businessHours}</div></div></div>
              ) : null}
            </div>
          ) : null}
          {state.ok ? (
            <div className="form-card"><div className="alert ok">{d.successMessage || "Thank you. We will get back to you soon."}</div></div>
          ) : (
            <form className="form-card" action={action}>
              {state.error ? <div className="alert err">{state.error}</div> : null}
              <div className="hp" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
              <div className="field-row">
                <div className="field"><label htmlFor="c-name">Name *</label><input id="c-name" name="name" required maxLength={120} /></div>
                <div className="field"><label htmlFor="c-email">Email *</label><input id="c-email" name="email" type="email" required maxLength={160} /></div>
              </div>
              <div className="field-row">
                <div className="field"><label htmlFor="c-company">Company</label><input id="c-company" name="company" maxLength={160} /></div>
                <div className="field"><label htmlFor="c-phone">Phone / WhatsApp</label><input id="c-phone" name="phone" maxLength={60} /></div>
              </div>
              <div className="field-row">
                <div className="field">
                  <label htmlFor="c-product">Product</label>
                  <select id="c-product" name="product" defaultValue={pre}>
                    <option value="">Select a product</option>
                    {products.map((p) => <option key={p} value={p}>{p}</option>)}
                    <option value="Other">Other / not sure</option>
                  </select>
                </div>
                <div className="field"><label htmlFor="c-country">Destination country / port</label><input id="c-country" name="country" defaultValue={dest} maxLength={120} /></div>
              </div>
              <div className="field"><label htmlFor="c-qty">Quantity & packing</label><input id="c-qty" name="quantity" defaultValue={qty} placeholder="e.g. 2 × 20ft FCL, 25 kg PP bags" maxLength={200} /></div>
              <div className="field"><label htmlFor="c-msg">Message</label><textarea id="c-msg" name="message" maxLength={4000} /></div>
              <button className="btn btn-gold" type="submit" disabled={pending}>{pending ? "Sending..." : d.submitLabel || "Send enquiry"}</button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
