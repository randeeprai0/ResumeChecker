const fs = require('fs');
const path = require('path');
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
