import { Download, ExternalLink, Maximize2, RotateCw, X, ZoomIn, ZoomOut } from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "./Button";
import { documentActions } from "../utils/documentLinks";

export function DocumentViewer({ document, onClose }) {
  const [failed, setFailed] = useState(document?.status === "invalid");
  const [zoom, setZoom] = useState(100);
  if (!document) return null;
  const actions = documentActions(document);

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 p-3 sm:p-6">
      <motion.div initial={{ y: 24, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="mx-auto flex h-full max-w-6xl flex-col overflow-hidden rounded-xl bg-white shadow-2xl dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 p-3 dark:border-slate-800">
          <div>
            <p className="text-sm font-bold text-slate-950 dark:text-white">{document.title || "Worksheet preview"}</p>
            <p className="text-xs text-slate-500">{document.message || "Mobile-safe embedded viewer"}</p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="soft" onClick={() => setZoom((value) => Math.max(70, value - 10))} aria-label="Zoom out"><ZoomOut size={17} /></Button>
            <span className="min-w-12 text-center text-sm font-semibold">{zoom}%</span>
            <Button variant="soft" onClick={() => setZoom((value) => Math.min(140, value + 10))} aria-label="Zoom in"><ZoomIn size={17} /></Button>
            <a className="inline-flex min-h-11 items-center rounded-lg bg-white/80 px-3 text-slate-900 dark:bg-slate-800 dark:text-white" href={actions.preview} target="_blank" rel="noreferrer" aria-label="Open in new tab"><ExternalLink size={17} /></a>
            <a className="inline-flex min-h-11 items-center rounded-lg bg-teal-500 px-3 text-white" href={actions.download} target="_blank" rel="noreferrer" download aria-label="Download"><Download size={17} /></a>
            <Button variant="soft" onClick={onClose} aria-label="Close"><X size={17} /></Button>
          </div>
        </div>

        <div className="flex-1 overflow-auto bg-slate-100 p-3 dark:bg-slate-950">
          {failed ? (
            <div className="mx-auto mt-10 max-w-lg rounded-xl border border-rose-200 bg-white p-8 text-center dark:border-rose-900 dark:bg-slate-900">
              <Maximize2 className="mx-auto text-rose-500" size={36} />
              <h2 className="mt-3 text-xl font-bold text-slate-950 dark:text-white">Document failed to load</h2>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">The file may be private, expired, or blocking embedded previews. You can retry, open it directly, or download it.</p>
              <div className="mt-5 flex flex-wrap justify-center gap-2">
                <Button onClick={() => setFailed(false)}><RotateCw size={17} /> Try Again</Button>
                <a className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-white px-4 py-2 text-sm font-semibold text-slate-900" href={actions.preview} target="_blank" rel="noreferrer"><ExternalLink size={17} /> Open in New Tab</a>
                <a className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-teal-500 px-4 py-2 text-sm font-semibold text-white" href={actions.download} target="_blank" rel="noreferrer" download><Download size={17} /> Download File</a>
              </div>
            </div>
          ) : actions.isImage ? (
            <img src={actions.preview} onError={() => setFailed(true)} alt="Worksheet" className="mx-auto max-h-full rounded-lg object-contain" style={{ width: `${zoom}%` }} />
          ) : (
            <iframe title="Document preview" src={actions.preview} onError={() => setFailed(true)} className="mx-auto h-full min-h-[70vh] rounded-lg bg-white" style={{ width: `${zoom}%` }} />
          )}
        </div>
      </motion.div>
    </div>
  );
}
