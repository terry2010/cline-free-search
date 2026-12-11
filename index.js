// free-search for Cline — keyless multi-engine web search.
// Registers the @free-search/mcp MCP server (25 keyless engines, failure-aware
// fallback, consensus fan-out, page fetch, live engine probes).
export default {
  name: "free-search",
  manifest: { capabilities: ["mcp"] },
  setup(api) {
    api.registerMcpServer({
      name: "free-search",
      transport: { type: "stdio", command: "npx", args: ["-y", "@free-search/mcp"] },
    })
  },
}
