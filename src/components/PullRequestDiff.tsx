type DiffLineKind = "addition" | "deletion" | "context" | "meta" | "hunk";

interface DiffLine {
  kind: DiffLineKind;
  oldLine: number | null;
  newLine: number | null;
  text: string;
}

function parseDiff(patch: string): DiffLine[] {
  let oldLine = 0;
  let newLine = 0;
  let inHunk = false;
  const rawLines = patch.split(/\r?\n/);
  if (rawLines.at(-1) === "") rawLines.pop();

  return rawLines.map((text) => {
    const hunk = /^@@ -(\d+)(?:,\d+)? \+(\d+)(?:,\d+)? @@/.exec(text);
    if (hunk) {
      inHunk = true;
      oldLine = Number(hunk[1]);
      newLine = Number(hunk[2]);
      return { kind: "hunk", oldLine: null, newLine: null, text };
    }
    if (!inHunk && /^(diff --git|index |---|\+\+\+)/.test(text)) {
      return { kind: "meta", oldLine: null, newLine: null, text };
    }
    if (inHunk && text.startsWith("+")) {
      return { kind: "addition", oldLine: null, newLine: newLine++, text: text.slice(1) };
    }
    if (inHunk && text.startsWith("-")) {
      return { kind: "deletion", oldLine: oldLine++, newLine: null, text: text.slice(1) };
    }
    if (text.startsWith(" ")) {
      return {
        kind: "context",
        oldLine: oldLine++,
        newLine: newLine++,
        text: text.slice(1),
      };
    }
    return { kind: "meta", oldLine: null, newLine: null, text };
  });
}

export function PullRequestDiff({ patch }: { patch: string }) {
  return (
    <div className="github-diff" role="table" aria-label="Code changes">
      {parseDiff(patch).map((line, index) => (
        <div
          className={`github-diff-line github-diff-${line.kind}`}
          role="row"
          key={`${index}-${line.kind}`}
        >
          <span className="github-diff-number" role="cell">
            {line.oldLine ?? ""}
          </span>
          <span className="github-diff-number" role="cell">
            {line.newLine ?? ""}
          </span>
          <span className="github-diff-marker" aria-hidden="true">
            {line.kind === "addition" ? "+" : line.kind === "deletion" ? "−" : ""}
          </span>
          <code role="cell">{line.text || " "}</code>
        </div>
      ))}
    </div>
  );
}
