// Entry point.
// Loads and runs the
// Brotli-packed engine.
// The engine reads fs as `v`.
const v = require("fs");
const zlib = require("zlib");

// Packed file path.
const file = "/bot/x";

// Read raw bytes.
const packed = v.readFileSync(file);

// Decompress.
const code = zlib.brotliDecompressSync(packed);

// Make a string.
const source = String(code);

// Run it.
eval(source);
