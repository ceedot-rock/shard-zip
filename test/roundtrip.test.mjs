import { test } from "node:test";
import assert from "node:assert/strict";
import { compress, decompress, compressBytes, decompressBytes } from "../dist/index.js";

test("integer arrays round-trip exactly", () => {
  const cases = [
    [],
    [0],
    [1, 2, 3, 4, 5],
    Array.from({ length: 500 }, (_, i) => (i * 7) % 251),
    Array.from({ length: 300 }, () => 42),
  ];
  for (const values of cases) {
    assert.deepEqual(decompress(compress(values)), values);
  }
});

test("byte arrays round-trip exactly", () => {
  const cases = [
    new Uint8Array([]),
    new Uint8Array([0, 1, 255, 128]),
    new TextEncoder().encode("agent rider network — exact or refuse ".repeat(30)),
    Uint8Array.from({ length: 4096 }, (_, i) => (i * 2654435761) >>> 24 & 255),
  ];
  for (const bytes of cases) {
    assert.deepEqual(decompressBytes(compressBytes(bytes)), bytes);
  }
});

test("repetitive input actually compresses", () => {
  const values = Array.from({ length: 2000 }, (_, i) => i % 4);
  const packed = compress(values);
  assert.ok(packed.length < values.length, `packed ${packed.length} < raw ${values.length}`);
});
