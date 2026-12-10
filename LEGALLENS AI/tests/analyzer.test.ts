import { describe, it, expect } from 'vitest';
import { parseDocument } from '../lib/services/parser';
import { askDocument } from '../lib/services/rag';
import { DEMO_CONTRACT_TEXT_V1 } from '../lib/services/demoData';

describe('Analyzer & RAG Grounded Intelligence Verification', () => {
  it('should parse text buffer cleanly into pages and sections', async () => {
    const textBuffer = Buffer.from(DEMO_CONTRACT_TEXT_V1, 'utf-8');
    const parsed = await parseDocument(textBuffer, 'sample.txt', 'text/plain');

    expect(parsed.title).toBe('sample');
    expect(parsed.rawText).toContain('FREELANCE SERVICES AGREEMENT');
    expect(parsed.pageCount).toBeGreaterThan(0);
    expect(parsed.pages.length).toBeGreaterThan(0);
  });

  it('should return ungrounded refusal response when query matches no document chunks', async () => {
    const result = await askDocument('non-existent-doc-id', 'What is the speed of light in vacuum?');
    expect(result.confidence).toBe('ungrounded');
    expect(result.answer).toContain("I couldn't find enough information");
  });
});
