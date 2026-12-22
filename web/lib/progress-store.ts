"use client";
import { useSyncExternalStore } from "react";
import { EMPTY, parseProgress, type Progress } from "./progress";

const KEY = "creativeverse.progress.v1";
const listeners = new Set<() => void>();
let raw: string | null | undefined;
let current: Progress = EMPTY;

function read(): Progress {
  let next: string | null = null;
  try { next = localStorage.getItem(KEY); } catch { return current; } // storage blocked: keep this page's state
  if (next !== raw) {
    raw = next;
    current = (next !== null && parseProgress(next)) || EMPTY;
  }
  return current;
}

/** Returns false when the browser refuses to save. */
export function saveProgress(change: (p: Progress) => Progress): boolean {
  const before = read();
  const next = change(before);
  if (next === before) return true;
  let saved = true;
  try {
    const old = localStorage.getItem(KEY);
    if (old && !parseProgress(old)) localStorage.setItem(`${KEY}.unreadable`, old); // never lose data silently
    const text = JSON.stringify(next);
    localStorage.setItem(KEY, text);
    raw = text;
  } catch { saved = false; }
  current = next;
  listeners.forEach((l) => l());
  return saved;
}

export function clearProgress(): boolean {
  let saved = true;
  try { localStorage.removeItem(KEY); localStorage.removeItem(`${KEY}.unreadable`); raw = null; } catch { saved = false; }
  current = EMPTY;
  listeners.forEach((l) => l());
  return saved;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => { listeners.delete(listener); window.removeEventListener("storage", listener); };
}

export const useProgress = () => useSyncExternalStore(subscribe, read, () => EMPTY);
