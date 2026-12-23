import { fixupPluginRules } from "@eslint/compat";
import config from "eslint-config-agent/recommended";

// Some plugins inside eslint-config-agent still call context APIs that ESLint 10
// removed. The compat shim restores them, with every rule still on.
const outdated = new Set(["react", "default"]);
const fixed = new Map();
const fix = (name, plugin) => {
  if (!fixed.has(name)) fixed.set(name, fixupPluginRules(plugin));
  return fixed.get(name);
};

export default config.map((entry) =>
  entry.plugins
    ? {
        ...entry,
        plugins: Object.fromEntries(
          Object.entries(entry.plugins).map(([name, plugin]) => [
            name,
            outdated.has(name) ? fix(name, plugin) : plugin,
          ]),
        ),
      }
    : entry,
);
