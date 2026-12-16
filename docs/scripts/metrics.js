// Pure functions shared by the interface and Node tests.
const AtlasMetrics = {
  cosine(degrees) {
    const n = Math.cos((degrees * Math.PI) / 180);
    return Math.abs(n) < 1e-14 ? 0 : n;
  },
  attention(scores, values) {
    const high = Math.max(...scores);
    const numbers = scores.map((s) => Math.exp(s - high));
    const sum = numbers.reduce((a, b) => a + b, 0);
    const w = numbers.map((n) => n / sum);
    return { w, out: w.reduce((v, n, i) => v + n * values[i], 0) };
  },
  grounding(option) {
    const h = [2, 3, 3, 0][option],
      n = [2, 3, 4, 0][option];
    return { h, n, fidelity: n ? h / n : null, coverage: h / 3 };
  },
  trace(search) {
    const start = Math.max(search, 300);
    return { start, end: start + 400, cumulative: search + 700 };
  },
  retrieval(k, rerank = false) {
    const order = rerank
      ? [2, 4, 1, 7, 3, 5, 6, 8, 9, 10]
      : [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    const useful = [2, 4, 7];
    const r = order.slice(0, k).filter((n) => useful.includes(n)).length;
    const rank = order.findIndex((n) => useful.includes(n)) + 1;
    return { order, useful, r, rank };
  },
  tickets() {
    const scores = [
      96, 90, 84, 78, 73, 71, 66, 61, 55, 50, 46, 43, 38, 30, 26, 21, 17, 13, 9,
      2,
    ];
    const positives = new Set([0, 1, 4, 8, 13]);
    return { scores, positives };
  },
  classify(threshold) {
    const { scores, positives } = AtlasMetrics.tickets();
    let tp = 0,
      fp = 0;
    scores.forEach((s, j) => {
      if (s >= threshold) positives.has(j) ? tp++ : fp++;
    });
    return [tp, fp, positives.size - tp, scores.length - positives.size - fp];
  },
  memory(billions, bits, tokens, concurrency, reserveGiB) {
    const weights = (billions * 1e9 * bits) / 8 / 2 ** 30;
    // Two tensors, 32 layers, 8 KV heads, 128 dimensions, float16.
    const kv = (2 * 32 * 8 * 128 * 2 * tokens * concurrency) / 2 ** 30;
    return { weights, kv, total: weights + kv + reserveGiB };
  },
  lora(d, rank, projections, layers) {
    const num = projections * layers;
    return { num, base: d * d * num, add: 2 * d * rank * num };
  },
};
if (typeof module !== "undefined") module.exports = AtlasMetrics;
