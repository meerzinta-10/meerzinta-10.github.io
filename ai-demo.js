const components = [
  { name: "Frame", mass: 4, baseline: 0, tray: 0, battery: 0 },
  { name: "Battery", mass: 2, baseline: -60, tray: -60, battery: -20 },
  { name: "Payload", mass: 3, baseline: 30, tray: 60, battery: 30 },
  { name: "Electronics", mass: 3, baseline: 10, tray: 10, battery: 10 },
];

const layout = document.querySelector("#layout");
const rows = document.querySelector("#layout-rows");
const readout = document.querySelector("#center-readout");
const check = document.querySelector("#layout-check");
const totalMass = components.reduce((total, component) => total + component.mass, 0);
const signed = (value) => `${value > 0 ? "+" : ""}${Number(value.toFixed(2))}`;

function renderComparison() {
  const changes = components.map((component) => ({
    ...component,
    revised: component[layout.value],
    contribution: component.mass * (component[layout.value] - component.baseline) / totalMass,
  }));
  const shift = changes.reduce((total, change) => total + change.contribution, 0);
  const largest = changes.reduce((a, b) => Math.abs(a.contribution) >= Math.abs(b.contribution) ? a : b);
  readout.value = `${signed(shift)} mm`;
  rows.replaceChildren(...changes.map((change) => {
    const row = document.createElement("tr");
    const label = document.createElement("th");
    label.scope = "row";
    label.textContent = change.name;
    row.append(label);
    for (const value of [change.mass, change.baseline, change.revised, signed(change.contribution)]) {
      const cell = row.insertCell();
      cell.textContent = value;
    }
    return row;
  }));
  check.textContent = `Hand check: ${largest.name}, ${largest.mass} kg × (${largest.revised} − ${largest.baseline}) mm ÷ ${totalMass} kg = ${signed(largest.contribution)} mm.`;
}

layout.addEventListener("change", renderComparison);
renderComparison();
