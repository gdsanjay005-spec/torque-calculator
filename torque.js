// Torque magnitude in newton-metres.
function calculateTorque(force, distance, unit, angle) {
  const scales = { m: 1, cm: 0.01, mm: 0.001 };
  if (![force, distance, angle].every(Number.isFinite) ||
      force < 0 || distance < 0 || angle < 0 || angle > 180 ||
      !Object.prototype.hasOwnProperty.call(scales, unit)) {
    throw new Error("Enter non-negative force and distance, a valid unit, and an angle from 0 to 180 degrees.");
  }
  const metres = distance * scales[unit];
  const sine = angle === 0 || angle === 180 ? 0 : Math.sin(angle * Math.PI / 180);
  const torque = force * metres * sine;
  if (!Number.isFinite(torque)) throw new Error("The result is too large. Try smaller values.");
  return torque;
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { calculateTorque };
}

if (typeof document !== "undefined") {
  const form = document.getElementById("calculator");
  const get = id => document.getElementById(id);
  function update() {
    try {
      const force = get("force").valueAsNumber;
      const distance = get("distance").valueAsNumber;
      const unit = get("unit").value;
      const angle = get("angle").valueAsNumber;
      const result = calculateTorque(force, distance, unit, angle);
      get("answer").textContent = Number(result.toPrecision(8)).toString() + " N·m";
      const radians = angle * Math.PI / 180;
      get("forceArrow").setAttribute("x2", String(220 + 65 * Math.cos(radians)));
      get("forceArrow").setAttribute("y2", String(120 - 65 * Math.sin(radians)));
      get("error").hidden = true;
    } catch (error) {
      get("error").textContent = error.message;
      get("error").hidden = false;
      get("answer").textContent = "—";
    }
  }
  form.addEventListener("submit", event => { event.preventDefault(); update(); });
  form.addEventListener("input", update);
  update();
}
