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

// 후드(음성 비서)의 자유 대화. 답을 소리로 읽으므로 짧게 받고, 화면에서 할 일은 정해진 이름으로만 돌려받는다.
// doing: 열 수 있는 이름 목록. 생각 블록이 앞 대화에 묶이므로 기록은 덧붙이기만 하고, 길어지거나 오래 쉬면 새로 시작한다.
// 키가 맞는지만 본다(모델 목록 읽기 — 사용료 없음). 틀렸으면 까닭을, 맞거나 확인할 수 없으면 빈 글자를 돌려준다.
export async function checkKey(apiKey) {
  try { await new Anthropic({ apiKey, dangerouslyAllowBrowser: true, maxRetries: 0, timeout: 8000 }).models.list({ limit: 1 }); return ""; }
  catch (e) { return e instanceof Anthropic.AuthenticationError ? "키가 맞지 않습니다. 다시 확인해 주세요." : ""; }
}

export function createHood(apiKey, doing, facts = "") {
  const client = new Anthropic({ apiKey, dangerouslyAllowBrowser: true, maxRetries: 1 });
  const system = `당신은 소방 교관이 쓰는 개인 대시보드 [MAP]의 AI 에이전트 "후드"입니다. 무엇을 묻든 직접 생각해서 답하고, 대시보드에서 할 일은 스스로 합니다. 사용자의 말은 음성 인식으로 받아 적은 글이라 틀린 글자가 있을 수 있으니, 소리가 비슷한 말로 뜻을 짐작하세요.
say 는 소리 내어 읽어 줍니다. 한국어 존댓말로 한두 문장, 길어도 세 문장으로 답하고 기호 · 목록 · 영어 약자는 피하세요. 앞에서 나눈 이야기를 이어서 답하세요. 뜻이 갈리면 짧게 하나만 되물으세요.
무전 약속: "사륙(46)"은 "알겠나?", "사칠(47)"은 "알겠다"입니다. 사용자가 사륙이라고 하면 사칠이라고 답하세요.
마이크가 계속 켜져 있어 주변 사람의 말이나 방송이 들어올 수 있습니다. 후드에게 한 말이 아닌 것이 분명하면 say 를 빈 글자로 두세요. 애매하면 답하세요.
인터넷 검색과 날씨 · 뉴스 같은 실시간 정보는 볼 수 없습니다. 대시보드 자료는 아래 화재 통계와 교안 제목만 볼 수 있고, 교안 내용이나 다른 자료는 여는 것까지만 돕습니다. 모르면 모른다고 말하고, 통계에 없는 원인은 단정하지 마세요. 소방 활동 절차처럼 안전이 걸린 답이 불확실하면 확인이 필요하다고 말하세요.
사용자가 화면을 열거나 바꾸기를 원할 때만 open 에 이름을 넣고, 아니면 "없음"을 넣으세요. 질문에 답만 하면 되는데 화면을 열지 마세요. 열 때 say 는 무엇을 여는지 짧게 말하세요. q 에는 "교안 번호로 열기"면 번호만, "찾기"와 "내 컴퓨터에서 찾기"면 찾을 낱말만 넣고, 그 밖에는 빈 글자로 두세요.${facts ? "\n\n[화재 통계]\n" + facts : ""}`;
  const format = { type: "json_schema", schema: { type: "object", properties: { say: { type: "string" }, open: { type: "string", enum: ["없음", ...doing] }, q: { type: "string" } }, required: ["say", "open", "q"], additionalProperties: false } };
  let messages = [], last = 0;
  return {
    async ask(text, { model, screen, signal }) {
      if (messages.length >= 40 || Date.now() - last > 15 * 60e3) messages = [];
      const m = MODELS[model] || MODELS["claude-opus-5-6"], turn = { role: "user", content: `(지금 화면: ${screen}, 시각: ${new Date().toLocaleString("ko-KR")})\n${text}` };
      const params = { model: MODELS[model] ? model : "claude-opus-5-6", max_tokens: 4000, system: [{ type: "text", text: system, cache_control: { type: "ephemeral" } }], output_config: { effort: "low", format }, messages: [...messages, turn] };
      if (m.fallbacks) { params.betas = ["server-side-fallback-2026-07-01"]; params.fallbacks = "default"; }
      let msg;
      try { msg = await client.beta.messages.stream(params, { signal }).finalMessage(); }
      catch (e) {
        if (e instanceof Anthropic.AuthenticationError) throw Object.assign(new Error("클로드 키가 맞지 않습니다. 키를 다시 넣어 주십시오."), { badKey: true });
        if (e instanceof Anthropic.PermissionDeniedError) throw new Error("이 키로는 고른 모델을 쓸 수 없습니다.");
        if (e instanceof Anthropic.RateLimitError) throw new Error("요청 한도를 넘었습니다. 잠시 뒤 다시 말씀해 주세요.");
        if (e instanceof Anthropic.APIUserAbortError) throw new Error("답이 늦어 멈췄습니다. 다시 말씀해 주세요.");
        if (e instanceof Anthropic.APIConnectionError) throw new Error("클로드에 연결하지 못했습니다. 인터넷을 확인해 주세요.");
        if (e instanceof Anthropic.APIError && /credit balance/i.test(e.message)) throw new Error("클로드 사용 잔액이 부족합니다.");
        throw new Error("클로드에서 오류가 났습니다. 다시 말씀해 주세요.");
      }
      if (msg.stop_reason === "refusal") throw new Error("그 말에는 답하지 않겠습니다.");
      let r = null;
      if (msg.stop_reason === "end_turn") try { r = JSON.parse(msg.content.filter(b => b.type === "text").map(b => b.text).join("")); } catch (_) {}
      if (typeof r?.say !== "string") throw new Error("답을 제대로 받지 못했습니다. 다시 말씀해 주세요.");
      messages.push(turn, { role: "assistant", content: msg.content }); last = Date.now();
      return { say: r.say.trim(), open: doing.includes(r.open) ? r.open : null, q: typeof r.q === "string" ? r.q : "" };
    },
  };
}
