import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const auditPath = path.resolve(__dirname, 'audit-output.json');
const raw = fs.readFileSync(auditPath);
let text = raw.toString('utf16le');
if (text.charCodeAt(0) === 0xfeff) {
  text = text.slice(1);
}
const audit = JSON.parse(text);
const vulns = audit.vulnerabilities || {};
for (const [name, info] of Object.entries(vulns)) {
  const ranges = [...new Set((info.via || []).map(v => v.range).filter(Boolean))].join(', ');
  const titles = [...new Set((info.via || []).map(v => v.title).filter(Boolean))].join(' | ');
  console.log(`${name}\t${info.severity}\t${info.isDirect}\t${info.fixAvailable}\t${ranges}\t${titles}`);
}
