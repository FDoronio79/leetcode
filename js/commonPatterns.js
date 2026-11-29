// // Frequency count
// const count = new Map();
// for (const x of items) {
//   count.set(x, (count.get(x) ?? 0) + 1);
// }

// // Grouping
// const groups = new Map();
// for (const item of items) {
//   const key = 0/* what makes items belong together? */;
//   if (!groups.has(key)) groups.set(key, []);
//   groups.get(key).push(item);
// }

// DSA strategy examples: strings, arrays, objects
// Run with: node dsa-strategy-examples.js
// None of these are problems from the prep tracker. They show the technique only.

const log = (label, value) =>
  console.log(label.padEnd(38), value instanceof Map ? Object.fromEntries(value) : value);

// =====================================================================
// STRINGS
// =====================================================================

// 1. Count characters
// Map version: works for any characters.
const charCounts = (str) => {
  const counts = new Map();
  for (const ch of str) {
    counts.set(ch, (counts.get(ch) ?? 0) + 1);
  }
  return counts;
};

// 26-slot array version: only for lowercase a-z. 'a' is char code 97.
const letterCounts = (str) => {
  const counts = new Array(26).fill(0);
  for (const ch of str) {
    counts[ch.charCodeAt(0) - 97]++;
  }
  return counts;
};
log("1a. charCounts('banana')", charCounts("banana"));
log("1b. letterCounts('cab') first 3", letterCounts("cab").slice(0, 3));

// 2. Canonical form: reduce equivalent strings to one standard version
const canonicalCarrier = (name) => name.toLowerCase().replace(/[^a-z0-9]/g, "");
log("2. same carrier?", canonicalCarrier("  Fast-Freight, Inc ") === canonicalCarrier("fastfreight inc"));

// 3. Two pointers from both ends: reverse only the letters, keep other chars in place
const reverseOnlyLetters = (str) => {
  const chars = str.split("");
  const isLetter = (c) => /[a-z]/i.test(c);
  let left = 0;
  let right = chars.length - 1;
  while (left < right) {
    if (!isLetter(chars[left])) left++;
    else if (!isLetter(chars[right])) right--;
    else {
      [chars[left], chars[right]] = [chars[right], chars[left]];
      left++;
      right--;
    }
  }
  return chars.join("");
};
log("3. reverseOnlyLetters('ab-cd!')", reverseOnlyLetters("ab-cd!"));

// 4. Sliding window (variable size): longest substring with at most 2 distinct chars
const longestWithTwoDistinct = (str) => {
  const inWindow = new Map(); // char -> count inside the window
  let left = 0;
  let best = 0;
  for (let right = 0; right < str.length; right++) {
    inWindow.set(str[right], (inWindow.get(str[right]) ?? 0) + 1);
    while (inWindow.size > 2) { // window broke the rule: shrink from the left
      const out = str[left];
      inWindow.set(out, inWindow.get(out) - 1);
      if (inWindow.get(out) === 0) inWindow.delete(out);
      left++;
    }
    best = Math.max(best, right - left + 1);
  }
  return best;
};
log("4. longestWithTwoDistinct('eceba')", longestWithTwoDistinct("eceba")); // "ece" -> 3

// 5. Build output with an array, join once at the end
const formatTrailerList = (ids) => {
  const parts = [];
  for (const id of ids) {
    parts.push(`TRL-${String(id).padStart(4, "0")}`);
  }
  return parts.join(", ");
};
log("5. formatTrailerList([7, 42])", formatTrailerList([7, 42]));

// 6. Parse -> normalize -> build
// Input: "TRK-12 : Dock 3 ; trk-7:dock 1"
const parseDockAssignments = (raw) => {
  const result = {};
  for (const entry of raw.split(";")) {
    if (!entry.trim()) continue;                       // skip empty pieces
    const [truck, dock] = entry.split(":").map((p) => p.trim());
    const truckId = truck.toUpperCase();                // normalize
    const dockNum = Number(dock.replace(/\D/g, ""));    // "Dock 3" -> 3
    result[truckId] = dockNum;                          // build
  }
  return result;
};
log("6. parseDockAssignments", parseDockAssignments("TRK-12 : Dock 3 ; trk-7:dock 1;"));

// =====================================================================
// ARRAYS
// =====================================================================

// 1. Hash for lookups: unique ids present in both lists, O(n + m) instead of O(n * m)
const commonIds = (a, b) => {
  const inA = new Set(a);
  return [...new Set(b)].filter((id) => inA.has(id)); // Set(b) removes repeats from b
};
log("1. commonIds", commonIds([4, 9, 5], [9, 4, 9, 8, 4]));

// 2. Sort first: smallest gap between any two scheduled times
const smallestGap = (times) => {
  const sorted = [...times].sort((x, y) => x - y); // copy so the caller's array is untouched
  let best = Infinity;
  for (let i = 0; i < sorted.length - 1; i++) {
    best = Math.min(best, sorted[i + 1] - sorted[i]); // after sorting, only neighbors matter
  }
  return best;
};
log("2. smallestGap([900, 1300, 945, 1200])", smallestGap([900, 1300, 945, 1200]));

// 3. Two pointers, opposite ends: squares of a sorted array, still sorted
const sortedSquares = (nums) => {
  const out = new Array(nums.length);
  let left = 0;
  let right = nums.length - 1;
  for (let write = nums.length - 1; write >= 0; write--) { // fill from the back with the bigger square
    if (Math.abs(nums[left]) > Math.abs(nums[right])) {
      out[write] = nums[left] ** 2;
      left++;
    } else {
      out[write] = nums[right] ** 2;
      right--;
    }
  }
  return out;
};
log("3. sortedSquares([-4, -1, 0, 3, 10])", sortedSquares([-4, -1, 0, 3, 10]));

// 4. Sliding window (fixed size k): how many k-day windows have total load >= limit
const busyWindows = (loads, k, limit) => {
  let sum = 0;
  let count = 0;
  for (let i = 0; i < loads.length; i++) {
    sum += loads[i];                 // add the new day
    if (i >= k) sum -= loads[i - k]; // drop the day that fell out
    if (i >= k - 1 && sum >= limit) count++;
  }
  return count;
};
log("4. busyWindows", busyWindows([2, 2, 2, 2, 5, 5, 5, 8], 3, 12));

// 5. Prefix counts: how many late shipments between day i and day j (inclusive)?
const buildLateCounter = (lateFlags) => {
  const prefix = [0]; // prefix[d] = late shipments in days 0..d-1
  for (const late of lateFlags) prefix.push(prefix.at(-1) + (late ? 1 : 0));
  return (i, j) => prefix[j + 1] - prefix[i]; // each query is O(1)
};
const lateBetween = buildLateCounter([true, false, true, true, false]);
log("5. late shipments days 1..3", lateBetween(1, 3));

// 6. Two passes: distance from each position to the nearest checkpoint 'C'
const distanceToCheckpoint = (route) => {
  const n = route.length;
  const dist = new Array(n).fill(Infinity);
  let last = -Infinity;
  for (let i = 0; i < n; i++) {        // left to right: nearest C behind me
    if (route[i] === "C") last = i;
    dist[i] = i - last;
  }
  last = Infinity;
  for (let i = n - 1; i >= 0; i--) {   // right to left: nearest C ahead of me
    if (route[i] === "C") last = i;
    dist[i] = Math.min(dist[i], last - i);
  }
  return dist;
};
log("6. distanceToCheckpoint('..C...C.')", distanceToCheckpoint("..C...C."));

// 7. Loop backward when removing in place, so indexes you still need don't shift
const removeCancelled = (orders) => {
  for (let i = orders.length - 1; i >= 0; i--) {
    if (orders[i].status === "cancelled") orders.splice(i, 1);
  }
  return orders; // note: this mutates on purpose; say so in an interview
};
log("7. removeCancelled", removeCancelled([
  { id: 1, status: "cancelled" }, { id: 2, status: "open" }, { id: 3, status: "cancelled" },
]).map((o) => o.id));

// =====================================================================
// OBJECTS AND MAPS
// =====================================================================

const shipments = [
  { id: "S1", carrier: "C10", origin: "HNL", dest: "LAX", weight: 1200 },
  { id: "S2", carrier: "C20", origin: "HNL", dest: "SEA", weight: 800 },
  { id: "S3", carrier: "C10", origin: "HNL", dest: "LAX", weight: 400 },
];
const carriers = [{ id: "C10", name: "Island Freight" }, { id: "C20", name: "Pacific Haul" }];

// 1. Map vs plain object: inherited keys
const plain = {};
const map = new Map();
log("1. 'constructor' in {}", "constructor" in plain);   // true: inherited
log("1. map.has('constructor')", map.has("constructor")); // false: only your keys

// 2. The big three: count, group, index
const countByCarrier = new Map();
const groupByCarrier = new Map();
const indexById = new Map();
for (const s of shipments) {
  countByCarrier.set(s.carrier, (countByCarrier.get(s.carrier) ?? 0) + 1); // key -> number
  if (!groupByCarrier.has(s.carrier)) groupByCarrier.set(s.carrier, []);
  groupByCarrier.get(s.carrier).push(s.id);                                 // key -> array
  indexById.set(s.id, s);                                                   // id -> record
}
log("2a. count by carrier", countByCarrier);
log("2b. group by carrier", groupByCarrier);
log("2c. look up S2 by id", indexById.get("S2").dest);

// 3. Join by id: index one list, then look up from the other. O(n + m)
const carrierById = new Map(carriers.map((c) => [c.id, c]));
const withCarrierName = shipments.map((s) => ({ ...s, carrierName: carrierById.get(s.carrier)?.name ?? "Unknown" }));
log("3. joined", withCarrierName.map((s) => `${s.id}: ${s.carrierName}`));

// 4. Invert a mapping: value -> key
const dockToTruck = { D1: "TRK-7", D3: "TRK-12" };
const truckToDock = Object.fromEntries(Object.entries(dockToTruck).map(([dock, truck]) => [truck, dock]));
log("4. inverted", truckToDock);

// 5. Transform a whole object: entries -> map/filter -> fromEntries
const ratesInCents = { HNL: 1250, LAX: 0, SEA: 980 };
const ratesInDollars = Object.fromEntries(
  Object.entries(ratesInCents)
    .filter(([, cents]) => cents > 0)
    .map(([code, cents]) => [code, cents / 100])
);
log("5. ratesInDollars", ratesInDollars);

// 6. Complex key -> string key: total weight per lane (origin + dest pair)
const weightByLane = new Map();
for (const s of shipments) {
  const lane = `${s.origin}->${s.dest}`; // an array [origin, dest] would compare by reference
  weightByLane.set(lane, (weightByLane.get(lane) ?? 0) + s.weight);
}
log("6. weight by lane", weightByLane);

// 7. Recursion into nested data: collect every "sku" value at any depth
const collectSkus = (node, found = []) => {
  if (Array.isArray(node)) {
    for (const child of node) collectSkus(child, found);
  } else if (typeof node === "object" && node !== null) {
    for (const [key, value] of Object.entries(node)) {
      if (key === "sku") found.push(value);
      else collectSkus(value, found);
    }
  }
  return found; // base case: plain values add nothing
};
const order = { id: 1, items: [{ sku: "A1", qty: 2 }, { bundle: { items: [{ sku: "B7" }] } }], note: null };
log("7. collectSkus", collectSkus(order));

// 8. Don't mutate the input: shallow vs deep copy
const originalA = { id: "S9", stops: [{ city: "HNL" }] };
const shallow = { ...originalA };
shallow.stops[0].city = "CHANGED"; // the stops array is shared with originalA!
log("8a. original after shallow-copy edit", originalA.stops[0].city); // CHANGED

const originalB = { id: "S9", stops: [{ city: "HNL" }] };
const deep = structuredClone(originalB);
deep.stops[0].city = "CHANGED"; // fully separate copy
log("8b. original after deep-copy edit", originalB.stops[0].city); // HNL