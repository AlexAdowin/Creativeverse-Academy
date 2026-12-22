import { LAYER_KINDS, makeLayer, MAX_LAYERS, type Layer, type LayerKind, type StudioDocument } from "./document";
import type { StudioId } from "./exercises";
import { HEIGHT, WIDTH, type Pixels } from "./paint";

/** Drawings stay in this browser, in IndexedDB. Each layer is compressed without loss. */
const NAME = "creativeverse.studio", STORE = "drawings";
type SavedLayer = { kind: LayerKind; copy: boolean; visible: boolean; locked: boolean; pixels: Blob };
type Saved = { version: 1; active: number; layers: SavedLayer[] };

const open = () => new Promise<IDBDatabase>((resolve, reject) => {
  const request = indexedDB.open(NAME, 1);
  request.onupgradeneeded = () => { request.result.createObjectStore(STORE); };
  request.onsuccess = () => resolve(request.result);
  request.onerror = () => reject(request.error);
  request.onblocked = () => reject(new Error("blocked"));
});
async function run<T>(mode: IDBTransactionMode, act: (store: IDBObjectStore) => IDBRequest<T>): Promise<T> {
  const db = await open();
  try {
    return await new Promise<T>((resolve, reject) => {
      const transaction = db.transaction(STORE, mode), request = act(transaction.objectStore(STORE));
      transaction.oncomplete = () => resolve(request.result);
      transaction.onabort = transaction.onerror = () => reject(transaction.error ?? request.error);
    });
  } finally { db.close(); }
}
const through = (blob: Blob, change: CompressionStream | DecompressionStream) => new Response(blob.stream().pipeThrough(change));

/** Saves one drawing, compressing only the layers that changed since the last time. */
export function makeSaver(id: StudioId) {
  let done = new Map<number, { revision: number; pixels: Blob }>();
  return async (doc: StudioDocument) => {
    const next: typeof done = new Map();
    // Read everything that can change before the first wait.
    const layers = doc.layers.map((l) => ({ ...l, old: done.get(l.id) }));
    const active = doc.layers.findIndex((l) => l.id === doc.active);
    const waiting = layers.map((l) => (l.old?.revision === l.revision ? l.old.pixels : new Blob([l.data])));
    const saved: SavedLayer[] = [];
    for (const [i, { id: layer, kind, copy, visible, locked, revision, old }] of layers.entries()) {
      const pixels = old?.revision === revision ? old.pixels : await through(waiting[i]!, new CompressionStream("gzip")).blob();
      next.set(layer, { revision, pixels });
      saved.push({ kind, copy, visible, locked, pixels });
    }
    await run("readwrite", (s) => s.put({ version: 1, active, layers: saved } satisfies Saved, id));
    done = next;
  };
}

/** Returns null when nothing usable is stored. */
export async function loadDrawing(id: StudioId): Promise<{ layers: Layer[]; active: number } | null> {
  const saved = (await run("readonly", (s) => s.get(id))) as Saved | undefined;
  if (saved?.version !== 1 || !Array.isArray(saved.layers) || saved.layers.length < 1 || saved.layers.length > MAX_LAYERS) return null;
  const layers: Layer[] = [];
  for (const { kind, copy, visible, locked, pixels } of saved.layers) {
    if (!LAYER_KINDS.includes(kind)) return null;
    const data: Pixels = new Uint8ClampedArray(await through(pixels, new DecompressionStream("gzip")).arrayBuffer());
    if (data.length !== 4 * WIDTH * HEIGHT) return null;
    layers.push(makeLayer(kind, data, { copy, visible, locked }));
  }
  return { layers, active: Math.min(layers.length - 1, Math.max(0, saved.active)) };
}
