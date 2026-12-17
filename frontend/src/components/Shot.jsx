import { useState } from "react";

// Shows an image if the file exists in /public, otherwise a labelled placeholder.
export default function Shot({ src, hint, extra = "" }) {
  const [bad, setBad] = useState(!src);
  return (
    <div className={`shot ${bad ? "" : "has"} ${extra}`.trim()}>
      {bad ? <span>{hint || "Add a screenshot"}</span> : <img src={src} alt="" loading="lazy" onError={() => setBad(true)} />}
    </div>
  );
}
