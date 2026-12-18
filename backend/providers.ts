export type Language = 'python' | 'java' | 'csharp';
export type VisionResult = { text: string; uncertainRanges: Array<{ start: number; end: number }> };
export type ExecutionResult = { status: 'accepted' | 'wrong_answer' | 'compile_error' | 'runtime_error' | 'timeout'; stdout: string; stderr: string; cases: Array<{ passed: boolean; expected?: unknown; actual?: unknown }> };

/** Provider implementations stay server-only; no key belongs in the Expo bundle. */
export interface VisionProvider { transcribe(input: { imageBase64: string; language: Language; previousText?: string }): Promise<VisionResult> }
export interface ExecutionProvider { run(input: { language: Language; source: string; stdin: string; timeLimitMs: number; memoryLimitKb: number }): Promise<ExecutionResult> }

/** Clearly labelled local development stub. It never infers handwriting. */
export class MockVisionProvider implements VisionProvider {
  async transcribe(): Promise<VisionResult> { throw new Error('MOCK: vision provider is not configured; no handwriting was transcribed.'); }
}
/** Clearly labelled local development stub. It never executes student code. */
export class MockExecutionProvider implements ExecutionProvider {
  async run(): Promise<ExecutionResult> { return { status:'runtime_error', stdout:'', stderr:'MOCK: execution provider is not configured; student code was not run.', cases:[] }; }
}

export function validateTranscription(result: VisionResult): VisionResult {
  if (typeof result.text !== 'string' || !Array.isArray(result.uncertainRanges)) throw new Error('Invalid transcription response');
  return { text: result.text, uncertainRanges: result.uncertainRanges.filter(r => Number.isInteger(r.start) && Number.isInteger(r.end) && r.start >= 0 && r.end >= r.start && r.end <= result.text.length) };
}

export function enforceExecutionLimits(source: string, limits: { timeLimitMs: number; memoryLimitKb: number; maxSourceBytes?: number }) {
  if (Buffer.byteLength(source,'utf8') > (limits.maxSourceBytes ?? 64_000)) throw new Error('Source exceeds size limit');
  if (limits.timeLimitMs < 100 || limits.timeLimitMs > 10_000 || limits.memoryLimitKb < 16_384 || limits.memoryLimitKb > 524_288) throw new Error('Execution limits out of range');
}
