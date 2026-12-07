import { listMedia } from "@/lib/media";
import { deleteMedia } from "../../actions";
import ConfirmButton from "../ConfirmButton";
import CopyButton from "./CopyButton";
import UploadBox from "./UploadBox";

export default async function MediaPage() {
  const files = await listMedia(true);
  return (
    <>
      <h1 className="page-title">Media library</h1>
      <p className="muted">Upload images (JPG, PNG, WebP, up to 5 MB) to use anywhere on the site. Every image field also has its own Upload button.</p>
      <UploadBox />
      <div className="media-grid big">
        {files.map((f) => (
          <div className="media-card" key={f.url}>
            <div className="mimg"><img src={f.url} alt="" loading="lazy" /></div>
            <div className="mname" title={f.name}>{f.name}</div>
            <div className="row-actions">
              <CopyButton text={f.url} />
              {f.builtIn ? <span className="badge">Built-in</span> : (
                <form action={deleteMedia}><input type="hidden" name="name" value={f.name} /><ConfirmButton className="abtn sm ghost danger" message="Delete this image? Pages using it will show no image.">Delete</ConfirmButton></form>
              )}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
