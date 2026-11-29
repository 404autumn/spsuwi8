// Validation-only projection of the authored Architecture inventory; not runtime routing policy.
export function authoredWorkflowPaths(architecture: string): readonly string[] {
  const start = architecture.indexOf("### 6.1 Coverage and source layout");
  const end = architecture.indexOf("### 6.2 ", start);
  if (start === -1 || end <= start) return [];
  const paths = architecture.slice(start, end).match(/workflows\/[a-z0-9][a-z0-9/-]*\.md/g) ?? [];
  return [...new Set(paths)].sort();
}
