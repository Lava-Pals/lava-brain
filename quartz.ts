import { loadQuartzConfig, loadQuartzLayout } from "./quartz/plugins/loader/config-loader"
import { componentRegistry } from "./quartz/components/registry"
import { normalizeResource } from "./quartz/util/resources"

const config = await loadQuartzConfig()
export default config
export const layout = await loadQuartzLayout()

// Graph 0.1 uses --lightgray for idle edges, which Aubade maps to its background.
// Adapt the bundled renderer to use the theme's graph colour, retaining the
// original fallback for themes without --graph-line. Keep this out of node_modules.
for (const component of componentRegistry.getAllComponents()) {
  component.afterDOMLoaded = normalizeResource(component.afterDOMLoaded).map((script) =>
    script.includes("[Graph]")
      ? script.replaceAll(
          /([\w$]+)\.getPropertyValue\("--lightgray"\)/g,
          '($1.getPropertyValue("--graph-line").trim() || $1.getPropertyValue("--lightgray"))',
        )
      : script,
  )
}
