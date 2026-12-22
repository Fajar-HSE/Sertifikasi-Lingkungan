import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { schemaTypes } from "./src/sanity/schema";

export default defineConfig({
  name: "training-jogja",
  title: "Training Jogja",
  projectId: "tr66ykvu",
  dataset: "production",
  plugins: [structureTool()],
  schema: { types: schemaTypes },
});
