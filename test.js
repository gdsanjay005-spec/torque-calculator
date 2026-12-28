// Run with: node test.js
const assert = require("node:assert/strict");
const { calculateTorque } = require("./torque.js");
function close(actual, expected) {
  assert.ok(Math.abs(actual - expected) < 1e-9, `${actual} != ${expected}`);
}
close(calculateTorque(100, 0.5, "m", 90), 50);
close(calculateTorque(100, 50, "cm", 90), 50);
close(calculateTorque(100, 500, "mm", 30), 25);
close(calculateTorque(100, 1, "m", 0), 0);
close(calculateTorque(100, 1, "m", 180), 0);
assert.throws(() => calculateTorque(-1, 1, "m", 90));
assert.throws(() => calculateTorque(1, 1, "m", 181));
assert.throws(() => calculateTorque(1, 1, "ft", 90));
assert.throws(() => calculateTorque(NaN, 1, "m", 90));
console.log("All torque tests passed.");
