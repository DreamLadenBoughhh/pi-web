import assert from "node:assert/strict";
import test from "node:test";
import { createJiti } from "jiti";

const jiti = createJiti(import.meta.url, {
  jsx: { runtime: "automatic" },
    tsconfigPaths: true,
    });
    const { skillInstallPath } = await jiti.import("./SkillsConfig.tsx");

    test("shows the Agent Skills directory the skills CLI installs a pi skill into", () => {
      assert.equal(skillInstallPath("global", "/home/me/project"), "~/.agents/skills/");
        assert.equal(skillInstallPath("project", "/home/me/project"), "~/project/.agents/skills/");
        });
        
