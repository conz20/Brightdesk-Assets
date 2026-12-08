import fs from "node:fs";
import { pathToFileURL } from "node:url";

const SEVERITIES = ["critical", "high", "moderate", "low", "info"];

function safeExitStatus(value) {
  return Number.isInteger(value) && value >= 0 && value <= 255 ? value : 1;
}

export function summarizeNpmAuditReport(report, exitStatus = 0) {
  const status = safeExitStatus(exitStatus);
  if (!report || typeof report !== "object" || Array.isArray(report)) {
    return Object.freeze({ errorCode: "INVALID_REPORT", exitStatus: status });
  }
  if (report.error && typeof report.error === "object") {
    const rawCode = String(report.error.code || "AUDIT_ERROR");
    const errorCode = /^[A-Z0-9_-]{1,64}$/.test(rawCode) ? rawCode : "AUDIT_ERROR";
    return Object.freeze({ errorCode, exitStatus: status });
  }

  const counts = report.metadata?.vulnerabilities ?? {};
  const vulnerabilities = report.vulnerabilities && typeof report.vulnerabilities === "object"
    ? Object.values(report.vulnerabilities)
    : [];
  let fixAvailable = 0;
  let majorFixAvailable = 0;
  for (const vulnerability of vulnerabilities) {
    const fix = vulnerability?.fixAvailable;
    if (fix === true || (fix && typeof fix === "object")) {
      fixAvailable += 1;
      if (fix && typeof fix === "object" && fix.isSemVerMajor === true) {
        majorFixAvailable += 1;
      }
    }
  }
  const severityCounts = Object.fromEntries(
    SEVERITIES.map(severity => [
      severity,
      Number.isSafeInteger(counts[severity]) && counts[severity] >= 0 ? counts[severity] : 0
    ])
  );
  return Object.freeze({
    severityCounts: Object.freeze(severityCounts),
    affectedPackageCount: vulnerabilities.length,
    fixAvailableCount: fixAvailable,
    majorFixAvailableCount: majorFixAvailable,
    exitStatus: status
  });
}

export function formatNpmAuditSummary(summary, label = "Dependency audit") {
  const safeLabel = typeof label === "string" && /^[A-Za-z0-9 -]{1,40}$/.test(label)
    ? label
    : "Dependency audit";
  if (!summary || typeof summary !== "object") {
    return safeLabel + " summary unavailable; details withheld.";
  }
  if (typeof summary.errorCode === "string") {
    return safeLabel + " could not complete; error code=" +
      summary.errorCode + "; exit=" + safeExitStatus(summary.exitStatus) + ".";
  }
  const counts = summary.severityCounts ?? {};
  const values = SEVERITIES.map(severity => severity + "=" +
    (Number.isSafeInteger(counts[severity]) && counts[severity] >= 0 ? counts[severity] : 0));
  return safeLabel + ": " + values.join(", ") +
    "; affected packages=" + (Number.isSafeInteger(summary.affectedPackageCount) ? summary.affectedPackageCount : 0) +
    "; fixes available=" + (Number.isSafeInteger(summary.fixAvailableCount) ? summary.fixAvailableCount : 0) +
    "; major fixes required=" + (Number.isSafeInteger(summary.majorFixAvailableCount) ? summary.majorFixAvailableCount : 0) +
    "; exit=" + safeExitStatus(summary.exitStatus) + ".";
}

function main() {
  const reportPath = process.argv[2];
  const exitStatus = Number(process.argv[3]);
  const label = process.argv[4] || "Dependency audit";
  if (typeof reportPath !== "string" || !reportPath.trim() || !Number.isInteger(exitStatus)) {
    process.stdout.write("Dependency audit summary unavailable; invalid arguments; details withheld.\n");
    process.exitCode = 2;
    return;
  }
  try {
    const report = JSON.parse(fs.readFileSync(reportPath, "utf8"));
    process.stdout.write(formatNpmAuditSummary(summarizeNpmAuditReport(report, exitStatus), label) + "\n");
  } catch {
    process.stdout.write("Dependency audit could not be summarised; report parse or read failed; details withheld.\n");
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main();
}
