import type { EditOp, EnvView } from "./ipc";

export interface Draft {
  id: number;
  key: string;
  originalKey: string;
  disabled: boolean;
  originalDisabled: boolean;
  value: string | null;
  removed: boolean;
  created: boolean;
  malformed: boolean;
  text: string;
  originalText: string;
}

export function draftOf(file: EnvView): Draft[] {
  const rows: Draft[] = file.variables.map((variable) => ({
    id: variable.id,
    key: variable.key,
    originalKey: variable.key,
    disabled: variable.disabled,
    originalDisabled: variable.disabled,
    value: null,
    removed: false,
    created: false,
    malformed: false,
    text: "",
    originalText: "",
  }));

  for (const line of file.malformed) {
    rows.push({
      id: line.id,
      key: "",
      originalKey: "",
      disabled: false,
      originalDisabled: false,
      value: null,
      removed: false,
      created: false,
      malformed: true,
      text: line.text,
      originalText: line.text,
    });
  }

  return rows.sort((left, right) => left.id - right.id);
}

export function keyProblem(key: string): string | null {
  if (key.length === 0) return "A variable needs a name.";
  if (/\s/.test(key)) return "A variable name cannot contain spaces.";
  if (key.includes("#")) return "A variable name cannot contain #.";
  return null;
}

export function canMove(draft: Draft[], id: number, delta: -1 | 1): boolean {
  const index = draft.findIndex((row) => row.id === id);
  const target = index + delta;
  return index >= 0 && target >= 0 && target < draft.length;
}

export function movedTo(draft: Draft[], id: number, edge: "top" | "bottom"): Draft[] {
  const index = draft.findIndex((row) => row.id === id);
  if (index < 0) return draft;
  const carried = draft[index];
  if (!carried) return draft;
  const rest = draft.filter((row) => row.id !== id);
  return edge === "top" ? [carried, ...rest] : [...rest, carried];
}

export function moved(draft: Draft[], id: number, delta: -1 | 1): Draft[] {
  const index = draft.findIndex((row) => row.id === id);
  const target = index + delta;
  if (index < 0 || target < 0 || target >= draft.length) return draft;
  const next = [...draft];
  const carried = next[index];
  const displaced = next[target];
  if (!carried || !displaced) return draft;
  next[index] = displaced;
  next[target] = carried;
  return next;
}

export function copyKey(source: string, taken: Set<string>): string {
  let candidate = `${source}_COPY`;
  let suffix = 2;
  while (taken.has(candidate)) {
    candidate = `${source}_COPY_${suffix}`;
    suffix += 1;
  }
  return candidate;
}

export function opsFor(draft: Draft[], original: EnvView): EditOp[] {
  const ops: EditOp[] = [];
  const drafted = new Map<number, Draft>();
  for (const row of draft) drafted.set(row.id, row);

  const wasOrdered = [
    ...original.variables.map((variable) => variable.id),
    ...original.malformed.map((line) => line.id),
  ].sort((left, right) => left - right);
  const nowOrdered = draft
    .filter((row) => !row.created)
    .map((row) => row.id);

  if (
    nowOrdered.length === wasOrdered.length &&
    nowOrdered.some((id, index) => id !== wasOrdered[index])
  ) {
    ops.push({ kind: "reorder", rows: nowOrdered });
  }

  for (const variable of original.variables) {
    const row = drafted.get(variable.id);
    if (!row || row.removed) {
      ops.push({ kind: "remove", row: variable.id });
      continue;
    }
    if (row.key !== row.originalKey) {
      ops.push({ kind: "setKey", row: row.id, key: row.key });
    }
    if (row.value !== null) {
      ops.push({ kind: "setValue", row: row.id, value: row.value });
    }
    if (row.disabled !== row.originalDisabled) {
      ops.push({ kind: "setDisabled", row: row.id, disabled: row.disabled });
    }
  }

  for (const line of original.malformed) {
    const row = drafted.get(line.id);
    if (!row || row.removed) {
      ops.push({ kind: "remove", row: line.id });
      continue;
    }
    if (!row.malformed) {
      ops.push({ kind: "replaceMalformed", row: row.id, text: row.text });
    }
  }

  let anchor: number | null = null;
  let pending: EditOp[] = [];
  for (const row of draft) {
    if (row.removed) continue;
    if (row.created) {
      pending.push({
        kind: "insert",
        after: anchor,
        key: row.key,
        value: row.value ?? "",
        disabled: row.disabled,
      });
      continue;
    }
    ops.push(...pending.reverse());
    pending = [];
    anchor = row.id;
  }
  ops.push(...pending.reverse());

  return ops;
}
