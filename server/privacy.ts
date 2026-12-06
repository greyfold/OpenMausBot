/**
 * The opt-outs the engines' CLIs document, set on every engine's process. Only names that stop telemetry and nothing
 * else. Gemini CLI: GEMINI_TELEMETRY_ENABLED (its usage statistics have no variable). Qwen Code 0.29:
 * QWEN_TELEMETRY_ENABLED, QWEN_USAGE_STATISTICS_ENABLED. Kimi CLI: KIMI_DISABLE_TELEMETRY. Not Claude Code: its
 * DISABLE_TELEMETRY also turns off its feature flags, which some of its features need, so Claude Code's own settings
 * govern its telemetry. Codex reads no variable for its analytics.
 */
export const ENGINE_TELEMETRY_OPT_OUT: Readonly<Record<string, string>> = Object.freeze({
  GEMINI_TELEMETRY_ENABLED: "false",
  QWEN_TELEMETRY_ENABLED: "false",
  QWEN_USAGE_STATISTICS_ENABLED: "false",
  KIMI_DISABLE_TELEMETRY: "1",
});

export function withEngineTelemetryOff<T extends Record<string, string | undefined>>(env: T): T {
  return Object.assign(env, ENGINE_TELEMETRY_OPT_OUT);
}
