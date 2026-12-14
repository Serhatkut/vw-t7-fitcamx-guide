// ============================================================================
// VW Multivan T7 Customization Portal — Central Scenario Registry
// To add a new scenario in the future:
//   1. Create `js/scenarios/my-project.js` defining `window.SCENARIO_MY_PROJECT`
//   2. Add `<script src="js/scenarios/my-project.js"></script>` in `index.html`
//   3. Append `window.SCENARIO_MY_PROJECT` to `PORTAL_SCENARIOS` below!
// ============================================================================
window.PORTAL_SCENARIOS = [
  window.SCENARIO_FITCAMX,
  window.SCENARIO_AMBIENT_LIGHT,
  window.SCENARIO_CAMPER_BED,
  window.SCENARIO_REAR_CARRIER
].filter(Boolean);

window.registerPortalScenario = function registerPortalScenario(scenarioObj) {
  if (!scenarioObj || !scenarioObj.id) return;
  const idx = window.PORTAL_SCENARIOS.findIndex(s => s.id === scenarioObj.id);
  if (idx >= 0) window.PORTAL_SCENARIOS[idx] = scenarioObj;
  else window.PORTAL_SCENARIOS.push(scenarioObj);
};
