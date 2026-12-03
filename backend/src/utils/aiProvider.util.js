const DEFAULT_OPENAI_MODEL = process.env.OPENAI_MODEL || 'gpt-4o-mini';
const DEFAULT_GEMINI_MODEL = process.env.LLM_MODEL || 'gemini-2.5-flash';

/**
 * Queries DuckDuckGo Instant Answer API and Wikipedia Search API
 * to provide live web context when answering user questions.
 */
async function searchWebContext(query) {
  const q = String(query || '').trim();
  if (!q) return { summary: '', sources: [] };

  const sources = [];
  const snippets = [];

  const ddgUrl = `https://api.duckduckgo.com/?q=${encodeURIComponent(q)}&format=json&no_html=1&skip_disambig=1`;
  const wikiUrl = `https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(
    `${q} India law`
  )}&format=json&utf8=1&srlimit=3`;

  const [ddgRes, wikiRes] = await Promise.allSettled([
    fetch(ddgUrl, { signal: AbortSignal.timeout(4000) }).then((r) => (r.ok ? r.json() : null)),
    fetch(wikiUrl, { signal: AbortSignal.timeout(4000) }).then((r) => (r.ok ? r.json() : null)),
  ]);

  if (ddgRes.status === 'fulfilled' && ddgRes.value) {
    const ddg = ddgRes.value;
    if (ddg.AbstractText) {
      snippets.push(ddg.AbstractText);
      if (ddg.AbstractURL) {
        sources.push({
          title: ddg.Heading || 'DuckDuckGo Instant Answer',
          url: ddg.AbstractURL,
          snippet: ddg.AbstractText.slice(0, 220),
        });
      }
    }
    if (Array.isArray(ddg.RelatedTopics)) {
      for (const topic of ddg.RelatedTopics.slice(0, 2)) {
        if (topic?.Text && topic?.FirstURL) {
          snippets.push(topic.Text);
          sources.push({
            title: topic.Text.split(' - ')[0]?.slice(0, 80) || 'Web Reference',
            url: topic.FirstURL,
            snippet: topic.Text.slice(0, 220),
          });
        }
      }
    }
  }

  if (wikiRes.status === 'fulfilled' && wikiRes.value?.query?.search?.length) {
    for (const item of wikiRes.value.query.search.slice(0, 2)) {
      const cleanSnippet = String(item.snippet || '').replace(/<[^>]+>/g, '').trim();
      if (cleanSnippet) {
        snippets.push(`${item.title}: ${cleanSnippet}`);
        sources.push({
          title: `Wikipedia: ${item.title}`,
          url: `https://en.wikipedia.org/wiki/${encodeURIComponent(item.title.replace(/\s+/g, '_'))}`,
          snippet: cleanSnippet,
        });
      }
    }
  }

  return {
    summary: snippets.slice(0, 3).join('\n\n'),
    sources: sources.slice(0, 4),
  };
}

/**
 * Calls OpenAI Chat Completions API (ChatGPT) if OPENAI_API_KEY is configured.
 */
async function askOpenAI(systemPrompt, userPrompt) {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) return null;

  try {
    const res = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: DEFAULT_OPENAI_MODEL,
        temperature: 0.25,
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt },
        ],
      }),
      signal: AbortSignal.timeout(15000),
    });

    if (!res.ok) return null;
    const data = await res.json();
    return data?.choices?.[0]?.message?.content?.trim() || null;
  } catch {
    return null;
  }
}

/**
 * Calls Google Gemini API via @google/genai if GEMINI_API_KEY is configured.
 */
async function askGemini(systemPrompt, userPrompt) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;

  try {
    const { GoogleGenAI } = require('@google/genai');
    const ai = new GoogleGenAI({ apiKey });
    const response = await ai.models.generateContent({
      model: DEFAULT_GEMINI_MODEL,
      contents: userPrompt,
      config: {
        systemInstruction: systemPrompt,
        temperature: 0.25,
      },
    });
    return response?.text?.trim() || null;
  } catch {
    return null;
  }
}

/**
 * Tries configured LLM providers (OpenAI ChatGPT first, then Google Gemini).
 * Returns { text, provider } or null if neither is configured/available.
 */
async function generateWithConfiguredLLM(systemPrompt, userPrompt) {
  const openAiReply = await askOpenAI(systemPrompt, userPrompt);
  if (openAiReply) {
    return { text: openAiReply, provider: 'openai' };
  }

  const geminiReply = await askGemini(systemPrompt, userPrompt);
  if (geminiReply) {
    return { text: geminiReply, provider: 'gemini' };
  }

  return null;
}

module.exports = {
  searchWebContext,
  askOpenAI,
  askGemini,
  generateWithConfiguredLLM,
};
