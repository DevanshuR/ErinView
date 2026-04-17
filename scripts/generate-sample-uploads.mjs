import fs from "node:fs";
import path from "node:path";
import * as XLSX from "xlsx";

const outputDir = path.join(process.cwd(), "data", "raw-upload-samples");

fs.mkdirSync(outputDir, { recursive: true });

const workbook = XLSX.utils.book_new();
const rows = [
  {
    "Company Name": "Lattice Media",
    "Run Rate Revenue": 68.7,
    "Rev Growth": 11.8,
    "Gross Churn": 6.8,
    "GM %": 71.3,
    "Adj EBITDA %": 12.7,
    NRR: 101,
    Upsell: 6.4
  }
];

const sheet = XLSX.utils.json_to_sheet(rows);
XLSX.utils.book_append_sheet(workbook, sheet, "Upload");
XLSX.writeFile(workbook, path.join(outputDir, "lattice_media_board_pack.xlsx"));

console.log("Generated XLSX upload sample.");
