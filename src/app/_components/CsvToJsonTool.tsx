"use client";

import { useId, useMemo, useState } from "react";
import { CsvToJsonOptions, csvToJson } from "@/lib/csvToJson";

const SAMPLE = `name,age,city
Ada,28,Seoul
Terry,19,Busan`;

function downloadText(filename: string, content: string) {
  const blob = new Blob([content], { type: "application/json;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

export function CsvToJsonTool() {
  const delimiterId = useId();
  const headerId = useId();
  const trimId = useId();
  const skipEmptyId = useId();

  const [csv, setCsv] = useState<string>(SAMPLE);
  const [error, setError] = useState<string>("");
  const [options, setOptions] = useState<CsvToJsonOptions>({
    delimiter: ",",
    hasHeader: true,
    trimFields: true,
    skipEmptyLines: true,
  });
  const [pretty, setPretty] = useState(true);

  const json = useMemo(() => {
    try {
      setError("");
      const data = csvToJson(csv, options);
      return JSON.stringify(data, null, pretty ? 2 : 0);
    } catch (e) {
      const msg = e instanceof Error ? e.message : "Failed to convert.";
      setError(msg);
      return "";
    }
  }, [csv, options, pretty]);

  async function onCopy() {
    await navigator.clipboard.writeText(json);
  }

  async function onFile(file: File | null) {
    if (!file) return;
    const text = await file.text();
    setCsv(text);
  }

  return (
    <section className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight">CSV to JSON Converter</h1>
        <p className="max-w-3xl text-zinc-700">
          Paste CSV (or upload a file) and get JSON instantly. Runs fully in your browser — no uploads.
        </p>
      </div>

      <div className="grid gap-4 rounded-xl border border-zinc-200 bg-zinc-50 p-4 md:grid-cols-2">
        <div className="space-y-3">
          <h2 className="text-sm font-medium text-zinc-900">Options</h2>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="space-y-1">
              <label htmlFor={delimiterId} className="text-sm text-zinc-700">
                Delimiter
              </label>
              <select
                id={delimiterId}
                className="w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900"
                value={options.delimiter}
                onChange={(e) =>
                  setOptions((o) => ({
                    ...o,
                    delimiter: e.target.value,
                  }))
                }
              >
                <option value=",">Comma (,)</option>
                <option value="\t">Tab (\t)</option>
                <option value=";">Semicolon (;)</option>
                <option value="|">Pipe (|)</option>
              </select>
            </div>

            <div className="space-y-1">
              <span className="text-sm text-zinc-700">Output</span>
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  className="h-4 w-4"
                  checked={pretty}
                  onChange={(e) => setPretty(e.target.checked)}
                />
                Pretty-print JSON
              </label>
            </div>
          </div>

          <div className="grid gap-2 sm:grid-cols-2">
            <label htmlFor={headerId} className="flex items-center gap-2 text-sm">
              <input
                id={headerId}
                type="checkbox"
                className="h-4 w-4"
                checked={options.hasHeader}
                onChange={(e) =>
                  setOptions((o) => ({
                    ...o,
                    hasHeader: e.target.checked,
                  }))
                }
              />
              First row is a header
            </label>

            <label htmlFor={trimId} className="flex items-center gap-2 text-sm">
              <input
                id={trimId}
                type="checkbox"
                className="h-4 w-4"
                checked={options.trimFields}
                onChange={(e) =>
                  setOptions((o) => ({
                    ...o,
                    trimFields: e.target.checked,
                  }))
                }
              />
              Trim fields
            </label>

            <label htmlFor={skipEmptyId} className="flex items-center gap-2 text-sm">
              <input
                id={skipEmptyId}
                type="checkbox"
                className="h-4 w-4"
                checked={options.skipEmptyLines}
                onChange={(e) =>
                  setOptions((o) => ({
                    ...o,
                    skipEmptyLines: e.target.checked,
                  }))
                }
              />
              Skip empty lines
            </label>
          </div>

          <div className="flex flex-wrap gap-2 pt-2">
            <label className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm hover:bg-zinc-50 focus-within:ring-2 focus-within:ring-zinc-900">
              <input
                type="file"
                accept=".csv,text/csv"
                className="sr-only"
                onChange={(e) => onFile(e.target.files?.[0] ?? null)}
              />
              Upload CSV
            </label>
            <button
              type="button"
              className="rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm hover:bg-zinc-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900"
              onClick={() => setCsv("")}
            >
              Clear
            </button>
            <button
              type="button"
              className="rounded-md bg-zinc-900 px-3 py-2 text-sm text-white hover:bg-zinc-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900"
              onClick={() => downloadText("data.json", json)}
              disabled={!json}
            >
              Download JSON
            </button>
            <button
              type="button"
              className="rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm hover:bg-zinc-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900"
              onClick={onCopy}
              disabled={!json}
            >
              Copy
            </button>
          </div>

          {error ? (
            <p role="alert" className="text-sm text-red-700">
              {error}
            </p>
          ) : null}
        </div>

        <div className="space-y-3">
          <div>
            <label className="text-sm font-medium text-zinc-900" htmlFor="csv-input">
              CSV input
            </label>
            <textarea
              id="csv-input"
              className="mt-1 h-56 w-full rounded-md border border-zinc-300 bg-white px-3 py-2 font-mono text-xs leading-5 focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900"
              value={csv}
              onChange={(e) => setCsv(e.target.value)}
              spellCheck={false}
            />
          </div>
          <div>
            <label className="text-sm font-medium text-zinc-900" htmlFor="json-output">
              JSON output
            </label>
            <textarea
              id="json-output"
              className="mt-1 h-56 w-full rounded-md border border-zinc-300 bg-white px-3 py-2 font-mono text-xs leading-5 focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900"
              value={json}
              readOnly
              spellCheck={false}
            />
          </div>
        </div>
      </div>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">FAQ</h2>
        <div className="space-y-3 text-zinc-700">
          <div>
            <h3 className="font-medium text-zinc-900">Is this CSV to JSON converter private?</h3>
            <p>
              Yes. The conversion happens locally in your browser. Nothing is uploaded to a server.
            </p>
          </div>
          <div>
            <h3 className="font-medium text-zinc-900">Does it support quoted CSV values?</h3>
            <p>
              It supports basic quoted fields (including delimiters inside quotes and escaped quotes). For highly
              irregular CSV, you may still want a full CSV library.
            </p>
          </div>
          <div>
            <h3 className="font-medium text-zinc-900">What JSON format do I get?</h3>
            <p>
              Output is an array of objects. If your CSV has a header row, header values become keys. Otherwise
              keys are generated as col_1, col_2, etc.
            </p>
          </div>
        </div>
      </section>
    </section>
  );
}
