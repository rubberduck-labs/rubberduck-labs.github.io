// Stiplet strek under fagord i studieguiden, med forklaring ved peker, fokus eller trykk.
(() => {
  const G = {
    "agent": "The model chooses the next step itself, and keeps going until the job is done.",
    "subagent": "A helper agent that gets one task, works in its own context and reports back.",
    "workflow": "A fixed recipe: your code runs step 1, then step 2, and so on. The model only does the steps.",
    "Agent SDK": "Anthropic's library with the agent loop and tools built in. You run it yourself.",
    "Messages API": "The basic API: you send messages and get a reply. Any loop is your own code.",
    "Managed Agents": "A service where Anthropic runs the agent for you.",
    "hook": "Your own code that runs automatically at a set point, such as before a tool call.",
    "PreToolUse": "A hook that runs before a tool call and can stop it.",
    "PostToolUse": "A hook that runs after a tool call.",
    "stop_reason": "A field in the reply that says why Claude stopped.",
    "tool_use": "Claude is asking your code to run a tool.",
    "tool_result": "The answer from the tool, sent back to Claude.",
    "end_turn": "Claude finished its answer normally.",
    "tool_choice": "A setting for whether Claude may, or must, use a tool.",
    "allowedTools": "Tools that may run without asking for permission.",
    "tools": "The list of tools Claude has at all.",
    "fork_session": "Copies a session, so you can try another direction from the same point.",
    "--resume": "Continues an earlier session.",
    "/compact": "Summarises the conversation to free up space.",
    "MCP": "Model Context Protocol: a standard way to connect tools and data to AI apps.",
    "RAG": "Retrieval-augmented generation: find relevant text first, then give it to the model.",
    "context": "Everything the model can see right now: instructions, messages and tool results.",
    "token": "The unit text is measured and billed in. About ¾ of an English word.",
    "cache": "Reusing the unchanged start of a request, so it costs less and runs faster.",
    "caching": "Reusing the unchanged start of a request, so it costs less and runs faster.",
    "schema": "A description of the exact shape data must have.",
    "structured output": "A reply forced to follow your schema.",
    "system prompt": "Standing instructions sent before the conversation.",
    "streaming": "Getting the reply in pieces while it is written.",
    "batch": "Many requests sent together and processed later, at a lower price.",
    "Batches": "Many requests sent together and processed later, at a lower price.",
    "prompt injection": "Hidden instructions in content that try to steer the model.",
    "jailbreak": "A user trying to talk the model out of its rules.",
    "least privilege": "Give only the access the task needs, nothing more.",
    "confused deputy": "A system with many rights is tricked into using them for someone with fewer.",
    "sandbox": "A closed environment where code cannot reach the rest of the machine.",
    "Skill": "A folder of instructions Claude loads only when the task needs it.",
    "plugin": "A package that adds skills, hooks, subagents or MCP servers.",
    "marketplace": "A list of plugins people can install from.",
    "CLAUDE.md": "A file with instructions Claude Code reads at the start of a session.",
    "Plan mode": "Claude proposes a plan and changes nothing until you approve.",
    "CI": "Continuous integration: automatic checks that run when code changes.",
    "stdio": "Two programs on the same machine talking through input and output.",
    "Streamable HTTP": "The way to talk to an MCP server over the network.",
    "eval": "A repeatable test of how good the model's answers are.",
    "judge": "A model that grades another model's answers.",
    "ADR": "Architecture decision record: a short note on a choice and why.",
    "API": "How one program asks another to do something.",
    "retention": "How long data is stored.",
    "Glob": "Claude Code's tool for finding files by name.",
    "prompt": "The text you send to the model: your question and instructions.",
    "model": "The AI itself. Claude comes in several models of different size and price.",
    "tool": "Something the model can ask your code to do, such as search or read a file.",
    "session": "One conversation with its history. It can be saved and continued.",
    "coordinator": "The agent in charge, which hands work to subagents.",
    "orchestrator": "The agent in charge, which hands work to other agents.",
    "routing": "Sending each case to the handler that fits it.",
    "chaining": "Running steps one after another, each using the previous result.",
    "parallel": "At the same time, not one after another.",
    "headless": "Running without a screen or a person, for example in a script.",
    "thinking": "Extra reasoning the model does before it answers.",
    "effort": "A setting for how hard the model works on an answer.",
    "tier": "A model size. Bigger tiers are smarter, slower and more expensive.",
    "latency": "How long you wait for the answer.",
    "SLA": "A promised service level, such as maximum response time or uptime.",
    "few-shot": "Showing a few worked examples in the prompt.",
    "XML tags": "Labels like <document> that mark where each part of a prompt starts and ends.",
    "JSON": "A common text format for structured data.",
    "enum": "A field that only allows values from a fixed list.",
    "grounding": "Basing answers on documents you provide, not on memory.",
    "citations": "References that show where each claim came from.",
    "regression": "Something that worked before and no longer does.",
    "golden set": "Test cases with known good answers.",
    "rollout": "Releasing a change to users.",
    "deprecation": "A version being retired. It stops working after a set date.",
    "back off": "Wait longer before each new try.",
    "idempotency": "Sending the same request twice has the same effect as once.",
    "compaction": "Summarising a long conversation to free up space.",
    "context editing": "Automatically removing old tool results from the conversation.",
    "scratchpad": "A notes file the agent writes to during a task.",
    "breakpoint": "A mark saying: cache everything up to here.",
    "prefix": "The beginning of a request.",
    "frontmatter": "Settings at the top of a file.",
    "deny rule": "A setting that blocks an action.",
    "rate limit": "A cap on how many requests you can send per minute.",
    "quota": "The amount of usage you are allowed.",
    "fallback": "What to use when the first choice fails.",
    "escalate": "Hand the case to a person.",
    "repository": "The folder of code that git keeps track of.",
    "git": "The tool that keeps the history of your code.",
    "log": "A record of what happened.",
    "trace": "A step-by-step record of one run: prompts, tool calls and results.",
    "truncated": "Cut off before the end.",
    "stale": "Out of date.",
    "audit": "A check afterwards of who did what, and why.",
    "compliance": "Following laws and rules.",
    "PII": "Personal data that can identify someone.",
    "redaction": "Removing sensitive text.",
    "tenant isolation": "Keeping one customer's data away from another's.",
    "residency": "Which country or region data is stored in.",
    "Amazon Bedrock": "Claude offered through Amazon's cloud.",
    "Google Vertex AI": "Claude offered through Google's cloud.",
    "Microsoft Foundry": "Claude offered through Microsoft's cloud.",
    "runtime": "Where and how the program runs.",
    "guardrail": "A check that stops unwanted input, actions or output.",
    "refusal": "Claude declines to answer.",
    "Task": "The older name for the tool that starts subagents.",
    "Agent": "The tool that starts a subagent.",
    "/memory": "Shows which instruction files are loaded.",
    "/clear": "Starts over with an empty conversation.",
    "-p": "Print mode: Claude Code answers once and exits, without a chat.",
    "claude -p": "Runs Claude Code once without a chat, for scripts.",
    "--output-format json": "Gives the result as JSON that code can read.",
    "--allowedTools": "Lists tools that may run without asking.",
    ".mcp.json": "The project file that lists MCP servers, shared with the team.",
    "~/.claude.json": "Your own settings file, not shared.",
    ".claude/rules/": "A folder of extra instruction files for the project.",
    "context: fork": "Runs the skill in a separate context.",
    "allowed-tools": "Tools a skill may use without asking.",
    "disallowed-tools": "Tools a skill may not use.",
    "isError": "A flag that says the tool call failed.",
    "null": "An empty value: nothing there.",
    "bypassPermissions": "A mode that skips the permission checks.",
    "acceptEdits": "A mode that allows file changes without asking.",
    "dontAsk": "A mode that refuses anything not approved in advance.",
    "message_stop": "The last event of a streamed reply.",
    "custom_id": "Your own label on each request in a batch.",
    "system": "The field for standing instructions.",
    "Grep": "Claude Code's tool for searching inside files."
  };
  const CODE = {"default": "The mode that asks before risky actions.", "plan": "The mode that only proposes a plan.", "auto": "Lets the model, or a checker, decide.", "any": "Claude must use some tool."};
  const main = document.querySelector("main");
  if (!main) return;
  const tip = document.createElement("div");
  tip.id = "tip"; tip.role = "tooltip"; tip.hidden = true; document.body.append(tip);
  const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const keys = Object.keys(G).sort((a, b) => b.length - a.length);
  const words = new RegExp("(?<![\\w./`-])(" + keys.filter(k => !["tools", "system", "Task", "null", "-p"].includes(k)).map(esc).join("|") + ")(?:s(?![\\w]))?(?![\\w-]|\\.\\w)", "gi");
  const lower = Object.fromEntries(keys.map(k => [k.toLowerCase(), k]));
  const mark = (el, key) => {
    el.classList.add("term"); el.tabIndex = 0; el.dataset.def = G[key] || CODE[key];
    el.setAttribute("aria-describedby", "tip");
  };
  // Hvert ord markeres bare første gang i hver boks, ellers blir siden full av streker.
  main.querySelectorAll("section, .more").forEach(box => {
    const seen = new Set();
    const skip = "a,button,summary,textarea,h1,h2,dt,.term";
    const nodes = [];
    const walk = document.createTreeWalker(box, NodeFilter.SHOW_TEXT);
    while (walk.nextNode()) nodes.push(walk.currentNode);
    for (const node of nodes) {
      const parent = node.parentElement;
      if (parent.closest(skip)) continue;
      const code = parent.closest("code");
      if (code) {
        const k = G[code.textContent] || CODE[code.textContent] ? code.textContent : null;
        if (k && !seen.has(k.toLowerCase())) { seen.add(k.toLowerCase()); mark(code, k); }
        continue;
      }
      const text = node.textContent, out = [];
      let last = 0, m;
      words.lastIndex = 0;
      while ((m = words.exec(text))) {
        const k = lower[m[1].toLowerCase()], id = k.toLowerCase();
        // korte forkortelser må stå slik de skrives, ellers treffer «ci» og «rag» vanlige ord
        if (seen.has(id) || (k === k.toUpperCase() && m[1] !== k)) continue;
        seen.add(id);
        const span = document.createElement("span");
        span.textContent = m[0]; mark(span, k);
        out.push(text.slice(last, m.index), span); last = m.index + m[0].length;
      }
      if (out.length) node.replaceWith(...out, text.slice(last));
    }
  });
  let current = null;
  const hide = () => { tip.hidden = true; current = null; };
  const show = el => {
    current = el; tip.textContent = el.dataset.def; tip.hidden = false;
    const r = el.getBoundingClientRect(), w = tip.offsetWidth, room = document.documentElement.clientWidth;
    tip.style.left = Math.max(8, Math.min(r.left, room - w - 8)) + scrollX + "px";
    const below = r.bottom + 8 + tip.offsetHeight < innerHeight;
    tip.style.top = (below ? r.bottom + 8 : r.top - tip.offsetHeight - 8) + scrollY + "px";
  };
  const term = e => e.target.closest && e.target.closest(".term");
  document.addEventListener("mouseover", e => { const t = term(e); if (t) show(t); });
  document.addEventListener("mouseout", e => { const t = term(e); if (t && t !== document.activeElement) hide(); });
  document.addEventListener("focusin", e => { const t = term(e); if (t) show(t); });
  document.addEventListener("focusout", hide);
  document.addEventListener("click", e => { const t = term(e); if (t) show(t); else hide(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") hide(); });
})();
