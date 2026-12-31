import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

// O `next start` recarrega o next.config.ts em produção, e um deploy que leve
// só o build não tem o resto do projeto ao lado. Se ele importar algo do
// projeto, o servidor não sobe.
describe("next.config.ts é autocontido", () => {
  const source = readFileSync("next.config.ts", "utf8");
  const imports = [...source.matchAll(/^\s*import\s[^;]*?from\s+["']([^"']+)["']/gm)].map((m) => m[1]);

  it("só importa pacotes, nunca arquivos do projeto", () => {
    for (const spec of imports) {
      expect(spec.startsWith(".") || spec.startsWith("@/"), `import proibido: ${spec}`).toBe(false);
    }
  });
});
