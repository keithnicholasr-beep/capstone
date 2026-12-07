export const utc = (value) =>
  new Date(value).toISOString().replace("T", " ").replace(".000Z", " UTC");
export const number = (value) => new Intl.NumberFormat("en-US").format(value);
export const severities = ["Critical", "High", "Medium", "Low"];
