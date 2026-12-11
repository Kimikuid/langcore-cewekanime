// Populate public/mediapipe/ for local face tracking:
// - wasm runtime copied from the installed @mediapipe/tasks-vision package
//   (byte-identical to the files upstream ships in public/mediapipe/wasm)
// - face_landmarker.task model downloaded from Google's official
//   MediaPipe model storage (same file upstream ships; Apache-2.0 assets)
import { cpSync, mkdirSync, writeFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const wasmSrc = join(root, 'node_modules', '@mediapipe', 'tasks-vision', 'wasm');
const wasmDst = join(root, 'public', 'mediapipe', 'wasm');
const modelDst = join(root, 'public', 'mediapipe', 'face_landmarker.task');
const MODEL_URL =
  'https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task';

if (!existsSync(wasmSrc)) {
  console.error('fetch-mediapipe: node_modules/@mediapipe/tasks-vision/wasm not found — run npm ci first');
  process.exit(1);
}
mkdirSync(wasmDst, { recursive: true });
cpSync(wasmSrc, wasmDst, { recursive: true });
console.log('fetch-mediapipe: wasm copied from @mediapipe/tasks-vision');

const res = await fetch(MODEL_URL);
if (!res.ok) {
  console.error(`fetch-mediapipe: model download failed HTTP ${res.status}`);
  process.exit(1);
}
const buf = Buffer.from(await res.arrayBuffer());
writeFileSync(modelDst, buf);
console.log(`fetch-mediapipe: face_landmarker.task downloaded (${buf.length} bytes)`);
