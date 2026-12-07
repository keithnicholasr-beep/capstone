import fixtures from "./fixtures.json";
// TODO(MEMBER-3): Replace local mock data only after manual API integration.
export const { metadata, hosts, processes, flows, alerts } = fixtures;
export const summary = {
  hosts: hosts.length,
  flows: flows.length,
  alerts: alerts.length,
};
export const traffic = Array.from({ length: 6 }, (_, index) => {
  const rows = flows.filter(
    (flow) =>
      Math.floor(new Date(flow.observed_at).getUTCMinutes() / 10) === index,
  );
  return {
    time: `09:${String(index * 10).padStart(2, "0")}`,
    bytes: rows.reduce((total, flow) => total + flow.byte_count, 0),
    flows: rows.length,
  };
});
export const evaluation = {
  status: "unavailable",
  precision: null,
  recall: null,
  f1: null,
  false_positive_rate: null,
  confusion_matrix: null,
  model_version: null,
  dataset: null,
};
export const system = [
  ["Frontend", "Local fixtures"],
  ["Backend", "Not connected"],
  ["Database", "Not connected"],
  ["Network collector", "Not integrated"],
  ["Host collector", "Not integrated"],
  ["Machine learning", "Not integrated"],
  ["SHAP", "Not integrated"],
];
