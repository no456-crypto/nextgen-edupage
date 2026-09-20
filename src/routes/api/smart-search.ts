import { createFileRoute } from "@tanstack/react-router";
import { SITE_PAGES } from "@/lib/school-context";

export const Route = createFileRoute("/api/smart-search")({
  staticData: { sitemap: false },
  server: {
    handlers: {
      POST: async ({ request }) => {
        try {
          const { query } = await request.json();
          if (typeof query !== "string" || !query.trim()) {
            return new Response(JSON.stringify({ results: [] }), {
              headers: { "Content-Type": "application/json" },
            });
          }

          const LOVABLE_API_KEY = process.env.LOVABLE_API_KEY;
          if (!LOVABLE_API_KEY) {
            return new Response(JSON.stringify({ error: "AI not configured" }), {
              status: 500,
              headers: { "Content-Type": "application/json" },
            });
          }

          const pageList = SITE_PAGES.map(
            (p) => `${p.path} — ${p.title}: ${p.desc}`
          ).join("\n");

          const response = await fetch(
            "https://ai.gateway.lovable.dev/v1/chat/completions",
            {
              method: "POST",
              headers: {
                Authorization: `Bearer ${LOVABLE_API_KEY}`,
                "Content-Type": "application/json",
              },
              body: JSON.stringify({
                model: "google/gemini-2.5-flash-lite",
                messages: [
                  {
                    role: "system",
                    content: `You match user queries to the most relevant pages on the Saint Mary's School website. Return only pages from the provided list.`,
                  },
                  {
                    role: "user",
                    content: `User search: "${query}"\n\nAvailable pages:\n${pageList}\n\nReturn the 3-6 most relevant pages.`,
                  },
                ],
                tools: [
                  {
                    type: "function",
                    function: {
                      name: "return_results",
                      description: "Return matching pages",
                      parameters: {
                        type: "object",
                        properties: {
                          results: {
                            type: "array",
                            items: {
                              type: "object",
                              properties: {
                                path: { type: "string" },
                                title: { type: "string" },
                                reason: {
                                  type: "string",
                                  description: "Why this page matches (1 short sentence)",
                                },
                              },
                              required: ["path", "title", "reason"],
                              additionalProperties: false,
                            },
                          },
                        },
                        required: ["results"],
                        additionalProperties: false,
                      },
                    },
                  },
                ],
                tool_choice: {
                  type: "function",
                  function: { name: "return_results" },
                },
              }),
            }
          );

          if (!response.ok) {
            return new Response(JSON.stringify({ error: "AI error", results: [] }), {
              status: 500,
              headers: { "Content-Type": "application/json" },
            });
          }

          const data = await response.json();
          const args =
            data.choices?.[0]?.message?.tool_calls?.[0]?.function?.arguments;
          let results: Array<{ path: string; title: string; reason: string }> = [];
          if (args) {
            try {
              const parsed = JSON.parse(args);
              results = Array.isArray(parsed.results) ? parsed.results : [];
            } catch {
              results = [];
            }
          }

          // Filter to only known paths
          const validPaths = new Set(SITE_PAGES.map((p) => p.path));
          results = results.filter((r) => validPaths.has(r.path));

          return new Response(JSON.stringify({ results }), {
            headers: { "Content-Type": "application/json" },
          });
        } catch (e) {
          console.error("smart-search error", e);
          return new Response(
            JSON.stringify({ error: "Server error", results: [] }),
            { status: 500, headers: { "Content-Type": "application/json" } }
          );
        }
      },
    },
  },
});
