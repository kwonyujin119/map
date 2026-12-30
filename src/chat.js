// A 폴더: 브라우저에서 사용자의 Claude API 키로 바로 대화한다(서버 없음).
// 키는 이 브라우저 localStorage 에만 저장되고, 요청은 api.anthropic.com 으로만 간다.
import Anthropic from "@anthropic-ai/sdk";

// 1M 토큰당 달러(입력, 출력) — claude-api 스킬 표(2026-12-10)
export const MODELS = {
  "claude-opus-5-6": { name: "Opus 5.6", price: [4, 20], fallbacks: true },
  "claude-sonnet-5-6": { name: "Sonnet 5.6", price: [2, 10], fallbacks: true },
  "claude-haiku-5-5": { name: "Haiku 5.5", price: [0.1, 0.5], fallbacks: false },
};

export function createChat(apiKey) {
  const client = new Anthropic({ apiKey, dangerouslyAllowBrowser: true });
  const messages = [];
  return {
    messages,
    reset() { messages.length = 0; },
    async send(text, { model, effort, onText, signal }) {
      messages.push({ role: "user", content: text });
      const m = MODELS[model];
      const params = {
        model,
        max_tokens: 16000,
        system: "당신은 소방 교관 권유진의 업무를 돕는 조수입니다. 한국어로 짧고 실용적으로 답합니다. 사실이 불확실하면 그렇다고 말합니다.",
        output_config: { effort },
        messages,
      };
      if (m.fallbacks) { params.betas = ["server-side-fallback-2026-07-01"]; params.fallbacks = "default"; }
      try {
        const stream = client.beta.messages.stream(params, { signal });
        stream.on("text", onText);
        const msg = await stream.finalMessage();
        messages.push({ role: "assistant", content: msg.content });
        const u = msg.usage;
        const cost = ((u.input_tokens + (u.cache_creation_input_tokens || 0)) * m.price[0] + u.output_tokens * m.price[1]) / 1e6;
        return { stop: msg.stop_reason, model: msg.model, input: u.input_tokens, output: u.output_tokens, cost };
      } catch (e) {
        messages.pop();
        if (e instanceof Anthropic.AuthenticationError) throw new Error("API 키가 맞지 않습니다.");
        if (e instanceof Anthropic.PermissionDeniedError) throw new Error("이 키로는 이 모델을 쓸 수 없습니다.");
        if (e instanceof Anthropic.RateLimitError) throw new Error("요청 한도를 넘었습니다. 잠시 뒤 다시 보내세요.");
        if (e instanceof Anthropic.APIUserAbortError) throw new Error("멈췄습니다.");
        if (e instanceof Anthropic.APIStatusError) throw new Error(`API 오류 ${e.status}: ${e.message}`);
        if (e instanceof Anthropic.APIConnectionError) throw new Error("연결하지 못했습니다(네트워크).");
        throw e;
      }
    },
  };
}
