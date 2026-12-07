import { rowCommand } from "../actions";
import ConfirmButton from "./ConfirmButton";

export default function RowActions({ table, id, back, move = true, toggleLabel }: { table: string; id: string; back: string; move?: boolean; toggleLabel?: string }) {
  const H = ({ cmd }: { cmd: string }) => (
    <>
      <input type="hidden" name="table" value={table} />
      <input type="hidden" name="id" value={id} />
      <input type="hidden" name="cmd" value={cmd} />
      <input type="hidden" name="back" value={back} />
    </>
  );
  return (
    <div className="row-actions">
      {move ? (
        <>
          <form action={rowCommand}><H cmd="up" /><button className="icon-btn" title="Move up">↑</button></form>
          <form action={rowCommand}><H cmd="down" /><button className="icon-btn" title="Move down">↓</button></form>
        </>
      ) : null}
      {toggleLabel ? <form action={rowCommand}><H cmd="toggle" /><button className="abtn sm ghost">{toggleLabel}</button></form> : null}
      <form action={rowCommand}><H cmd="delete" /><ConfirmButton className="abtn sm ghost danger" message="Delete this permanently?">Delete</ConfirmButton></form>
    </div>
  );
}
