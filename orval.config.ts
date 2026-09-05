import { defineConfig } from "orval";

export default defineConfig({
  api: {
    input: "../thrivo-backend/docs/openapi.yaml",
    output: {
      mode: "tags-split",
      target: "src/lib/api/generated/api.ts",
      schemas: "src/lib/api/generated/models",
      client: "react-query",
      mock: false,
    },
  },
});
