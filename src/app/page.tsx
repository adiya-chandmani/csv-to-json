import type { Metadata } from "next";
import { CsvToJsonTool } from "./_components/CsvToJsonTool";

export const metadata: Metadata = {
  title: "CSV to JSON Converter",
  description:
    "Convert CSV to JSON instantly in your browser. Paste CSV or upload a file, choose delimiter, and export JSON.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return <CsvToJsonTool />;
}
