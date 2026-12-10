"use client";

import { useEffect, useState } from "react";

export default function CkEditorField({
  value = "",
  onChange,
  label = "Content",
  minHeight = 220,
}) {
  const [Editor, setEditor] = useState(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const [{ CKEditor }, ck] = await Promise.all([
          import("@ckeditor/ckeditor5-react"),
          import("ckeditor5"),
        ]);
        await import("ckeditor5/ckeditor5.css");
        if (!alive) return;

        function BoundEditor({ data, onData }) {
          return (
            <CKEditor
              editor={ck.ClassicEditor}
              data={data || ""}
              config={{
                licenseKey: "GPL",
                plugins: [
                  ck.Essentials,
                  ck.Paragraph,
                  ck.Bold,
                  ck.Italic,
                  ck.Underline,
                  ck.Heading,
                  ck.Link,
                  ck.List,
                  ck.BlockQuote,
                  ck.Undo,
                ],
                toolbar: [
                  "undo",
                  "redo",
                  "|",
                  "heading",
                  "|",
                  "bold",
                  "italic",
                  "underline",
                  "|",
                  "link",
                  "bulletedList",
                  "numberedList",
                  "blockQuote",
                ],
              }}
              onChange={(_, editor) => onData?.(editor.getData())}
            />
          );
        }

        setEditor(() => BoundEditor);
      } catch {
        if (alive) setFailed(true);
      }
    })();
    return () => {
      alive = false;
    };
  }, []);

  return (
    <div className="space-y-1.5">
      <label className="block text-[12px] font-semibold text-[#3e4676]">
        {label}
      </label>
      <div
        className="overflow-hidden rounded-md border border-[#dce3ee] bg-white [&_.ck-content]:min-h-[180px] [&_.ck-editor__editable_inline]:px-3 [&_.ck-toolbar]:border-[#dce3ee]!"
        style={{ minHeight }}
      >
        {Editor && !failed ? (
          <Editor data={value} onData={onChange} />
        ) : (
          <textarea
            value={value || ""}
            onChange={(e) => onChange?.(e.target.value)}
            rows={10}
            className="min-h-[180px] w-full resize-y border-0 px-3 py-2 text-[13px] outline-none"
            placeholder={
              failed ? "Paste HTML content here" : "Loading CKEditor..."
            }
          />
        )}
      </div>
    </div>
  );
}
