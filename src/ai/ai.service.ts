import { Injectable, Logger } from '@nestjs/common';
import axios from 'axios';
import { AiProvider } from '../common/enums/ai-provider.enum';

@Injectable()
export class AiService {
  private readonly logger = new Logger(AiService.name);
  private readonly provider = (process.env.AI_PROVIDER as AiProvider) ?? AiProvider.EXTRACTIVE;
  private readonly openaiApiKey = process.env.OPENAI_API_KEY ?? '';
  private readonly huggingfaceApiKey = process.env.HUGGINGFACE_API_KEY ?? '';
  private lastApiCall = 0;
  private readonly rateLimitMs = 1000; // 1 second between API calls

  async generateSummary(title: string, content: string): Promise<string> {
    const normalized = (content || '').trim();
    if (!normalized) return '';

    if (this.provider === AiProvider.OPENAI && this.openaiApiKey) {
      return this.openAiSummary(title, normalized);
    }

    if (this.provider === AiProvider.HUGGINGFACE && this.huggingfaceApiKey) {
      return this.huggingFaceSummary(normalized);
    }

    return this.extractiveSummary(normalized);
  }

  // Mockable: set AI_PROVIDER=openai and OPENAI_API_KEY to test; otherwise skip.
  private async openAiSummary(title: string, content: string): Promise<string> {
    await this.enforceRateLimit();
    try {
      const prompt = [
        `Summarize the following article in 2-3 sentences, in plain English.`,
        `Title: ${title}`,
        `Article: ${content}`,
        `Summary:`,
      ].join('\n\n');

      const res = await axios.post(
        'https://api.openai.com/v1/chat/completions',
        {
          model: 'gpt-4o-mini',
          messages: [
            { role: 'system', content: 'You are a helpful assistant that writes concise summaries.' },
            { role: 'user', content: prompt },
          ],
          temperature: 0.3,
          max_tokens: 180,
        },
        {
          headers: {
            Authorization: `Bearer ${this.openaiApiKey}`,
            'Content-Type': 'application/json',
          },
          timeout: 10000,
        },
      );

      const text = res.data?.choices?.[0]?.message?.content?.trim();
      return text || this.extractiveSummary(content);
    } catch (err) {
      this.logger.warn(`OpenAI call failed, falling back to extractive: ${err?.message || err}`);
      return this.extractiveSummary(content);
    }
  }

  private async huggingFaceSummary(content: string): Promise<string> {
    await this.enforceRateLimit();
    try {
      const res = await axios.post(
        'https://api-inference.huggingface.co/models/facebook/bart-large-cnn',
        { inputs: content.slice(0, 4000) },
        { headers: { Authorization: `Bearer ${this.huggingfaceApiKey}` }, timeout: 10000 },
      );
      const text =
        Array.isArray(res.data) && res.data[0]?.summary_text
          ? String(res.data[0].summary_text).trim()
          : '';
      return text || this.extractiveSummary(content);
    } catch (err) {
      this.logger.warn(`HF call failed, falling back to extractive: ${err?.message || err}`);
      return this.extractiveSummary(content);
    }
  }

  // Lightweight TF-IDF-ish approach: sentence scoring by non-stopword term frequency.
  private extractiveSummary(content: string): string {
    const sentences = content
      .replace(/\s+/g, ' ')
      .split(/(?<=[\.\!\?])\s+/)
      .filter(Boolean);

    if (sentences.length <= 2) return content;

    const stop = new Set(
      [
        'the','a','an','and','or','but','if','then','else','of','for','to','in','on','at','by','from',
        'with','without','as','is','are','was','were','be','been','being','that','this','these','those',
        'it','its','into','than','so','such','not','no','can','could','should','would','will','just',
        'about','over','under','up','down','out','very','more','most','less','least','also','we','you',
        'they','he','she','them','him','her','our','your','their',
      ].map((w) => w.toLowerCase()),
    );

    const tokenize = (s: string) =>
      s
        .toLowerCase()
        .replace(/[^a-z0-9\s]/g, ' ')
        .split(/\s+/)
        .filter((t) => t && !stop.has(t));

    const termFreq = new Map<string, number>();
    const sentenceTokens = sentences.map((s) => tokenize(s));
    for (const tokens of sentenceTokens) {
      for (const t of tokens) {
        termFreq.set(t, (termFreq.get(t) || 0) + 1);
      }
    }

    const sentenceScores = sentenceTokens.map((tokens, idx) => {
      const score = tokens.reduce((acc, t) => acc + (termFreq.get(t) || 0), 0);
      return { idx, score };
    });

    sentenceScores.sort((a, b) => b.score - a.score);
    const top = sentenceScores.slice(0, Math.min(3, sentenceScores.length));
    top.sort((a, b) => a.idx - b.idx); // preserve order

    const summary = top.map((t) => sentences[t.idx]).join(' ');
    return summary.length > 600 ? summary.slice(0, 597) + '...' : summary;
  }

  private async enforceRateLimit(): Promise<void> {
    const now = Date.now();
    const timeSinceLastCall = now - this.lastApiCall;
    if (timeSinceLastCall < this.rateLimitMs) {
      await new Promise(resolve => setTimeout(resolve, this.rateLimitMs - timeSinceLastCall));
    }
    this.lastApiCall = Date.now();
  }
}