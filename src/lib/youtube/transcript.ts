export type TranscriptChunk = { start: number; dur: number; text: string };

export async function getTranscript(_url: string): Promise<TranscriptChunk[] | null> {
  // TODO: integrate a transcript provider if you have one.
  // For MVP: return null so UI asks user to paste transcript.
  return null;
}
