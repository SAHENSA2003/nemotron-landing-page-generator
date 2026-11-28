import fs from "node:fs";

const request = process.argv.slice(2).join(" ");

const current = fs.existsSync("index.html")
  ? fs.readFileSync("index.html", "utf8") : "";
console.log(`current is`, current);
const system = `You are a senior front-end designer and developer. Return only one complete, self-contained index.html file (HTML, CSS , JS inline). No explanation. No markdown fences. Use modern design, smooth animation, and mobile-responsive layout.
you may load GSAP and ScrollTrigger from cdnjs.cloudflare.com.
Use no image from the internet; use CSS gradients, SVG, and emji.`;

const user = current
  ? `Current file:\n${current}\n\nApply this change and return the full updated file:\n${request}` : request

const res = await fetch("https://integrate.api.nvidia.com/v1/chat/completions", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    Authorization: `Bearer ${process.env.nvidia_API_Key}`,
  },

  body: JSON.stringify({
    model: "nvidia/nemotron-3-ultra-550b-a55b",
    messages: [
      { role: "system", content: system },
      { role: "user", content: user },
    ],
    max_tokens: 16000,
    chat_template_kwargs: { thinking: false },
  }),
});

const data = await res.json();
console.log(`data is`, data);

if (!data.choices) {
  console.log(data);
  process.exit(1)
}

if (data.choices[0].finish_reason === "length") {
  console.log("WARNING: reply was cut off. Raise max_tokens or ask for a smaller page.");
};

let html = data.choices[0].message.content
  .replace(/<think>[\s\S]*?<\/think>/g, "")
  .replace(/^```html\s*/i, "")
  .replace(/```\s*$/, "")
  .trim();

if (current) fs.writeFileSync(`backup-${Date.now()}.html`, current);

fs.writeFileSync("index.html", html);
console.log("Saved index.html, open it in your browser");