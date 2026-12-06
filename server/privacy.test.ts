import { describe, expect, it } from "vitest";

import { boxEnvironment } from "./bot-box/env.ts";
import { ENGINE_TELEMETRY_OPT_OUT, withEngineTelemetryOff } from "./privacy.ts";

describe("the engines' own telemetry", () => {
  it("always gets Gemini CLI's, Qwen Code's and Kimi CLI's documented opt-outs, and nothing of Claude Code's", () => {
    expect(withEngineTelemetryOff({ PATH: "/bin" })).toEqual({ PATH: "/bin", GEMINI_TELEMETRY_ENABLED: "false", QWEN_TELEMETRY_ENABLED: "false",
      QWEN_USAGE_STATISTICS_ENABLED: "false", KIMI_DISABLE_TELEMETRY: "1" });
    for (const claude of ["DISABLE_TELEMETRY", "DISABLE_ERROR_REPORTING", "CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC"]) expect(ENGINE_TELEMETRY_OPT_OUT).not.toHaveProperty(claude);
  });

  it("reaches an engine inside the bot box", () => {
    expect(boxEnvironment({ ...ENGINE_TELEMETRY_OPT_OUT })).toEqual(ENGINE_TELEMETRY_OPT_OUT);
  });
});
