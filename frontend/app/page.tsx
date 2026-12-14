
"use client";

import { useState } from "react";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";

const palette: Record<string, string> = {
  positive: "#e9a6c1",
  neutral: "#c7b1ed",
  negative: "#df8299",
};


function Flower({
  className = "",
  color = "#d98eae",
  size = 180,
}: {
  className?: string;
  color?: string;
  size?: number;
}) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g opacity=".9">
        <path d="M100 180 C75 150 40 145 35 110 C20 65 65 20 100 25 C145 10 185 65 165 110 C155 145 125 160 100 180Z"
          fill={color} fillOpacity=".16" stroke={color} strokeOpacity=".55" strokeWidth="1.5"/>
        <path d="M100 160 C65 155 45 125 58 95 C68 70 91 60 110 70 C140 48 165 85 148 112 C138 135 118 150 100 160Z"
          fill={color} fillOpacity=".35"/>
        <path d="M100 145 C75 140 67 115 83 95 C95 80 116 82 125 97 C143 120 120 143 100 145Z"
          fill={color} fillOpacity=".65"/>
        <path d="M100 125 C84 115 91 94 106 92 C122 90 129 108 117 120 C112 126 105 128 100 125Z"
          fill={color}/>
        <path d="M100 180 C90 150 72 137 60 125 M100 180 C115 150 135 140 150 120"
          stroke="#a5a77e" strokeWidth="2" strokeOpacity=".8"/>
        <path d="M63 135 C25 125 25 100 54 106 C72 112 75 125 63 135Z"
          fill="#718b79" fillOpacity=".65" stroke="#a5a77e" strokeOpacity=".7"/>
        <path d="M139 145 C170 120 185 130 167 148 C154 159 143 155 139 145Z"
          fill="#718b79" fillOpacity=".65" stroke="#a5a77e" strokeOpacity=".7"/>
        <path d="M100 180 C98 188 96 194 92 198"
          stroke="#a5a77e" strokeWidth="2"/>
      </g>
    </svg>
  );
}


function BotanicalVine({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 300 500"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M30 490 C120 390 30 320 140 230 C220 160 100 100 230 10"
        stroke="#c88ca9"
        strokeWidth="2"
        strokeOpacity=".65"
      />
      <path
        d="M95 380 C20 350 20 285 85 295 C130 310 120 350 95 380Z"
        fill="#77927f"
        fillOpacity=".5"
        stroke="#a7b59a"
        strokeOpacity=".5"
      />
      <path
        d="M125 260 C200 245 230 190 170 190 C130 190 115 220 125 260Z"
        fill="#77927f"
        fillOpacity=".5"
        stroke="#a7b59a"
        strokeOpacity=".5"
      />
      <path
        d="M170 140 C100 120 95 65 150 75 C190 85 190 115 170 140Z"
        fill="#77927f"
        fillOpacity=".5"
        stroke="#a7b59a"
        strokeOpacity=".5"
      />
      <path
        d="M65 440 C10 430 0 385 45 385 C80 390 85 415 65 440Z"
        fill="#77927f"
        fillOpacity=".4"
        stroke="#a7b59a"
        strokeOpacity=".5"
      />
    </svg>
  );
}


function FloralCorner({
  className = "",
  flip = false,
}: {
  className?: string;
  flip?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 220 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{ transform: flip ? "scaleX(-1)" : undefined }}
    >
      <path
        d="M5 215 C30 155 15 105 75 80 C115 60 145 30 155 5"
        stroke="#c58ba9"
        strokeWidth="1.5"
        strokeOpacity=".7"
      />
      <path
        d="M25 165 C-5 120 25 105 45 130 C55 145 45 160 25 165Z"
        fill="#82927c"
        fillOpacity=".65"
      />
      <path
        d="M75 95 C35 75 55 45 85 60 C105 70 95 88 75 95Z"
        fill="#82927c"
        fillOpacity=".6"
      />
      <path
        d="M112 60 C85 25 120 5 135 30 C145 45 130 60 112 60Z"
        fill="#82927c"
        fillOpacity=".6"
      />
      <circle cx="153" cy="26" r="9" fill="#d7a1b8" />
      <circle cx="153" cy="26" r="4" fill="#e5c58b" />
      <path
        d="M151 46 C125 35 135 10 153 17 C174 7 183 30 165 43 C160 47 155 47 151 46Z"
        stroke="#d7a1b8"
        strokeWidth="2"
      />
      <path
        d="M60 145 C80 130 105 135 110 155 C85 150 70 165 60 145Z"
        fill="#82927c"
        fillOpacity=".55"
      />
      <path
        d="M18 195 C45 180 65 188 70 207"
        stroke="#d7a1b8"
        strokeWidth="1"
        strokeOpacity=".7"
      />
    </svg>
  );
}


export default function Home() {
  const [tweet, setTweet] = useState("");
  const [model, setModel] = useState("lstm");
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function analyzeSentiment() {
    if (!tweet.trim()) {
      setError("Please write something before analyzing.");
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const response = await fetch(`${API_URL}/predict`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: tweet, model }),
      });

      const data = await response.json();

      if (!response.ok || data.error) {
        throw new Error(data.error || "Prediction failed.");
      }

      setResult(data);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Could not connect to the backend."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#090b18] text-[#f7eaf0]">
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=DM+Sans:wght@400;500;600;700&display=swap');

        body {
          font-family: 'DM Sans', sans-serif;
        }

        .editorial {
          font-family: 'Cormorant Garamond', serif;
        }

        .bloom {
          animation: floatBloom 8s ease-in-out infinite;
        }

        .bloom-slow {
          animation: floatBloom 11s ease-in-out infinite reverse;
        }

        .glow {
          box-shadow: 0 0 80px rgba(180, 104, 151, .12);
        }

        .flower-frame {
          background: linear-gradient(145deg, rgba(111, 59, 88, .18), rgba(19, 17, 36, .8));
          border: 1px solid rgba(222, 169, 192, .18);
          backdrop-filter: blur(20px);
        }

        @keyframes floatBloom {
          0%, 100% { transform: translateY(0) rotate(-4deg); }
          50% { transform: translateY(-18px) rotate(4deg); }
        }

        ::selection {
          background: #a65c83;
          color: white;
        }
      `}</style>

      {/* Atmospheric background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="bloom absolute left-[25%] top-[48%] text-2xl text-[#d99ab9]/40">❀</div>
<div className="bloom-slow absolute right-[25%] top-[62%] text-xl text-[#c3a4e2]/40">✿</div>
<div className="bloom absolute left-[45%] bottom-[8%] text-xl text-[#d6a8c4]/30">✧</div>
        <div className="absolute left-1/2 top-[-300px] h-[700px] w-[900px] -translate-x-1/2 rounded-full bg-[#632b53]/20 blur-[150px]" />
        <div className="absolute bottom-0 right-[-200px] h-[500px] w-[500px] rounded-full bg-[#42316d]/20 blur-[140px]" />
        <div className="absolute left-[-180px] top-[45%] h-[400px] w-[400px] rounded-full bg-[#8c3d65]/10 blur-[120px]" />

        <BotanicalVine className="bloom absolute -left-20 top-20 hidden h-[520px] w-[260px] opacity-70 md:block" />
        <BotanicalVine className="bloom-slow absolute -right-24 top-[35%] hidden h-[520px] w-[260px] rotate-180 opacity-60 md:block" />

        
<Flower className="bloom absolute left-[5%] top-[18%] hidden md:block" size={190} color="#a94e78" />

<Flower className="bloom-slow absolute right-[5%] top-[12%] hidden md:block" size={220} color="#c4779b" />

<Flower className="bloom absolute bottom-[12%] left-[7%] hidden md:block" size={145} color="#9471b0" />

<Flower className="bloom-slow absolute bottom-[8%] right-[7%] hidden md:block" size={185} color="#a94e78" />

        <div className="absolute left-[25%] top-[22%] text-xl text-[#d6a8c4]/40">✧</div>
        <div className="absolute right-[25%] top-[30%] text-2xl text-[#d6a8c4]/40">✦</div>
        <div className="absolute left-[18%] bottom-[25%] text-2xl text-[#b9a3d8]/40">✧</div>
        <div className="absolute right-[20%] bottom-[20%] text-xl text-[#d6a8c4]/40">♡</div>
      </div>

      {/* Navigation */}
      <nav className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-6 py-7">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#c78aa9]/40 bg-[#542a49]/40 text-2xl text-[#e7b3cd]">
            ✿
          </div>
          <div>
            <p className="editorial text-2xl font-semibold tracking-wide">
              AirlineSense
            </p>
            <p className="text-[9px] uppercase tracking-[.32em] text-[#c28ba9]">
              The art of understanding
            </p>
          </div>
        </div>

        <div className="hidden items-center gap-8 text-xs uppercase tracking-[.18em] text-[#b9a8b8] md:flex">
  <a href="#analyzer" className="transition hover:text-pink-300">
    Analyzer
  </a>

  <a href="#comparison" className="transition hover:text-pink-300">
    Comparison
  </a>

  <a href="#about" className="transition hover:text-pink-300">
    About
  </a>

  <a href="#resources" className="transition hover:text-pink-300">
    Resources
  </a>

    <span className="rounded-full border border-[#c78aa9]/30 px-4 py-2 text-[#d8a8c1]">
    RNN · LSTM
  </span>
</div>
</nav>

      {/* Hero */}
<section className="relative z-10 mx-auto max-w-7xl px-6 pb-10 pt-5 text-center md:pt-8">        <div className="mb-7 flex items-center justify-center gap-3 text-[10px] uppercase tracking-[.35em] text-[#d49ab8]">
          <span className="h-px w-10 bg-[#9f6285]" />
          A journey through customer emotions
          <span className="h-px w-10 bg-[#9f6285]" />
        </div>

<h1 className="editorial text-6xl font-medium leading-[.94] tracking-tight md:text-8xl">          Every journey
          <br />
          has a <span className="italic text-[#d99ab9]">feeling.</span>
        </h1>

<p className="mx-auto mt-6 max-w-xl text-sm leading-8 text-[#b8aeba] md:text-base">          Behind every airline experience is a story.
          Discover the emotion hidden in customer words through
          the power of recurrent neural networks.
        </p>

        <div className="mt-9 flex items-center justify-center gap-4 text-xs text-[#c9a6bb]">
          <span>✧</span>
          <span className="uppercase tracking-[.25em]">Listen · Understand · Analyze</span>
          <span>✧</span>
        </div>
      </section>

      {/* Analyzer */}
      <section id="analyzer" className="relative z-10 mx-auto max-w-5xl scroll-mt-10 px-5 pb-24">
        <div className="flower-frame glow relative rounded-[32px] p-6 md:p-10">

<FloralCorner className="pointer-events-none absolute -left-5 -top-5 z-0 h-36 w-36 opacity-80 md:h-48 md:w-48" />

<FloralCorner
  flip
  className="pointer-events-none absolute -bottom-5 -right-5 z-0 h-36 w-36 rotate-180 opacity-80 md:h-48 md:w-48"
/>

          <div className="pointer-events-none absolute right-7 top-5 text-4xl text-[#c887a8]/40">❀</div>
          <div className="pointer-events-none absolute bottom-5 left-7 text-3xl text-[#b29aca]/30">✧</div>

          <div className="relative z-10 mb-8 text-center">
            <p className="mb-3 text-[10px] uppercase tracking-[.35em] text-[#ce91ae]">
              The sentiment studio
            </p>
            <h2 className="editorial text-4xl md:text-5xl">
              What does the journey feel like?
            </h2>
            <p className="mt-3 text-xs text-[#b9a9b9]">
              Let your chosen model read between the lines.
            </p>
          </div>

          <label className="mb-3 block text-xs uppercase tracking-[.2em] text-[#d8b1c5]">
            Your airline experience
          </label>

          <textarea
            value={tweet}
            onChange={(e) => setTweet(e.target.value)}
            placeholder="Write or paste an airline tweet here..."
            rows={5}
            className="w-full resize-none rounded-2xl border border-[#a66a8b]/30 bg-[#0b0d1b]/80 p-5 text-sm leading-7 text-[#f7eaf0] outline-none transition placeholder:text-[#776b7d] focus:border-[#d99ab9] focus:ring-2 focus:ring-[#bd759b]/10"
          />

          <div className="mt-7">
            <p className="mb-4 text-xs uppercase tracking-[.2em] text-[#d8b1c5]">
              Choose your neural network
            </p>

            <div className="grid gap-4 sm:grid-cols-2">
              <button
                onClick={() => setModel("rnn")}
                className={`rounded-2xl border p-5 text-left transition duration-300 ${
                  model === "rnn"
                    ? "border-[#d99ab9] bg-[#6b3455]/30 shadow-[0_0_30px_rgba(199,112,158,.12)]"
                    : "border-[#a66a8b]/20 bg-[#0b0d1b]/60 hover:border-[#d99ab9]/50"
                }`}
              >
                <span className="editorial text-3xl">01 · RNN</span>
                <span className="mt-2 block text-xs text-[#c0afc0]">
                  Simple Recurrent Neural Network
                </span>
                <span className="mt-4 block text-[10px] uppercase tracking-[.2em] text-[#d99ab9]">
                  {model === "rnn" ? "✦ Selected" : "Select model"}
                </span>
              </button>

              <button
                onClick={() => setModel("lstm")}
                className={`rounded-2xl border p-5 text-left transition duration-300 ${
                  model === "lstm"
                    ? "border-[#c3a4e2] bg-[#51406e]/30 shadow-[0_0_30px_rgba(170,133,211,.12)]"
                    : "border-[#a66a8b]/20 bg-[#0b0d1b]/60 hover:border-[#c3a4e2]/50"
                }`}
              >
                <span className="editorial text-3xl">02 · LSTM</span>
                <span className="mt-2 block text-xs text-[#c0afc0]">
                  Long Short-Term Memory
                </span>
                <span className="mt-4 block text-[10px] uppercase tracking-[.2em] text-[#c3a4e2]">
                  {model === "lstm" ? "✦ Selected" : "Select model"}
                </span>
              </button>
            </div>
          </div>

          <button
            onClick={analyzeSentiment}
            disabled={loading}
            className="mt-8 w-full rounded-full border border-[#e2afc6]/40 bg-gradient-to-r from-[#743b5e] via-[#925174] to-[#594875] px-6 py-4 text-xs font-semibold uppercase tracking-[.24em] text-white shadow-[0_10px_40px_rgba(125,63,100,.25)] transition hover:brightness-125 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? "Reading your words..." : "✧  Reveal the sentiment  ✧"}
          </button>

          {error && (
            <p className="mt-5 rounded-xl border border-rose-400/30 bg-rose-400/10 p-4 text-sm text-rose-200">
              {error}
            </p>
          )}

          {result && (
            <div className="mt-9 rounded-3xl border border-[#bd87a9]/30 bg-[#0b0d1b]/80 p-6 md:p-8">
              <div className="text-center">
                <p className="text-[10px] uppercase tracking-[.3em] text-[#c995b1]">
                  Your sentiment reading
                </p>
                <h3
                  className="editorial mt-3 text-5xl capitalize md:text-6xl"
                  style={{ color: palette[result.sentiment] || "#e9a6c1" }}
                >
                  {result.sentiment}
                </h3>
                <p className="mt-2 text-xs text-[#b9a9b9]">
                  Analyzed using {result.model_used}
                </p>
              </div>

              <div className="mx-auto mt-7 max-w-xs rounded-2xl border border-[#bd87a9]/20 bg-[#171426] p-5 text-center">
                <p className="editorial text-4xl">{result.confidence}%</p>
                <p className="mt-1 text-[10px] uppercase tracking-[.2em] text-[#c995b1]">
                  Model confidence
                </p>
              </div>

              <div className="mt-8 space-y-5">
                {Object.entries(result.probabilities).map(([label, value]) => (
                  <div key={label}>
                    <div className="mb-2 flex justify-between text-xs">
                      <span className="capitalize text-[#e6d6e1]">{label}</span>
                      <span className="text-[#d9b1c5]">{String(value)}%</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-white/10">
                      <div
                        className="h-full rounded-full transition-all duration-700"
                        style={{
                          width: `${Number(value)}%`,
                          backgroundColor: palette[label] || "#c3a4e2",
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-6 text-center text-[10px] leading-5 text-[#938397]">
                Confidence represents the model's predicted probability,
                not a guarantee of correctness.
              </p>
            </div>
          )}
        </div>
      </section>
      
{/* RNN vs LSTM Comparison */}
<section id="comparison" className="relative z-10 mx-auto max-w-6xl px-6 pb-24">
  <div className="mb-14 text-center">
    <p className="text-[10px] uppercase tracking-[.35em] text-[#ce91ae]">
      Inside the experiment
    </p>

    <h2 className="editorial mt-4 text-5xl md:text-6xl">
      Two models, one journey.
    </h2>

    <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#b8aeba]">
      We trained two recurrent neural networks on the same airline
      sentiment dataset and evaluated their performance on unseen data.
    </p>

    <div className="mt-5 text-xl text-[#d99ab9]">✧ ❀ ✧</div>
  </div>

  <div className="grid gap-6 md:grid-cols-2">

    {/* RNN Card */}
    <div className="flower-frame relative overflow-hidden rounded-[28px] p-7 md:p-9">
      <div className="absolute -right-8 -top-8 text-8xl text-[#bd7898]/10">
        ❀
      </div>

      <p className="text-[10px] uppercase tracking-[.3em] text-[#d99ab9]">
        Model 01
      </p>

      <h3 className="editorial mt-3 text-4xl">Simple RNN</h3>

      <p className="mt-3 text-xs leading-6 text-[#b8aeba]">
        A recurrent neural network that processes sequential information
        while maintaining a hidden state.
      </p>

      <div className="my-8 border-t border-[#bd87a9]/20" />

      <div className="flex items-end justify-between">
        <div>
          <p className="text-[10px] uppercase tracking-[.2em] text-[#b8aeba]">
            Test accuracy
          </p>
          <p className="editorial mt-2 text-6xl text-[#e5a6c3]">
            77.12%
          </p>
        </div>
        <span className="mb-2 rounded-full border border-[#d99ab9]/30 px-3 py-2 text-[10px] text-[#d99ab9]">
          RNN
        </span>
      </div>

      <div className="mt-7">
        <div className="mb-2 flex justify-between text-xs text-[#cbb9c9]">
          <span>Accuracy</span>
          <span>77.12%</span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-white/10">
          <div className="h-full rounded-full bg-gradient-to-r from-[#8c496d] to-[#e5a6c3]" style={{ width: "77.12%" }} />
        </div>
      </div>

      <div className="mt-7 grid grid-cols-2 gap-4">
        <div className="rounded-xl bg-[#ffffff08] p-4">
          <p className="text-[10px] text-[#b8aeba]">Weighted F1</p>
          <p className="editorial mt-1 text-3xl text-[#e5a6c3]">0.76</p>
        </div>
        <div className="rounded-xl bg-[#ffffff08] p-4">
          <p className="text-[10px] text-[#b8aeba]">Parameters</p>
          <p className="editorial mt-1 text-3xl text-[#e5a6c3]">650K</p>
        </div>
      </div>
    </div>

    {/* LSTM Card */}
    <div className="flower-frame relative overflow-hidden rounded-[28px] p-7 md:p-9">
      <div className="absolute -right-8 -top-8 text-8xl text-[#a991d0]/10">
        ✿
      </div>

      <p className="text-[10px] uppercase tracking-[.3em] text-[#c3a4e2]">
        Model 02
      </p>

      <h3 className="editorial mt-3 text-4xl">LSTM</h3>

      <p className="mt-3 text-xs leading-6 text-[#b8aeba]">
        Long Short-Term Memory networks use special gates to manage
        information across a sequence.
      </p>

      <div className="my-8 border-t border-[#bd87a9]/20" />

      <div className="flex items-end justify-between">
        <div>
          <p className="text-[10px] uppercase tracking-[.2em] text-[#b8aeba]">
            Test accuracy
          </p>
          <p className="editorial mt-2 text-6xl text-[#c3a4e2]">
            77.21%
          </p>
        </div>
        <span className="mb-2 rounded-full border border-[#c3a4e2]/30 px-3 py-2 text-[10px] text-[#c3a4e2]">
          LSTM
        </span>
      </div>

      <div className="mt-7">
        <div className="mb-2 flex justify-between text-xs text-[#cbb9c9]">
          <span>Accuracy</span>
          <span>77.21%</span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-white/10">
          <div className="h-full rounded-full bg-gradient-to-r from-[#75609a] to-[#c3a4e2]" style={{ width: "77.21%" }} />
        </div>
      </div>

      <div className="mt-7 grid grid-cols-2 gap-4">
        <div className="rounded-xl bg-[#ffffff08] p-4">
          <p className="text-[10px] text-[#b8aeba]">Weighted F1</p>
          <p className="editorial mt-1 text-3xl text-[#c3a4e2]">0.78</p>
        </div>
        <div className="rounded-xl bg-[#ffffff08] p-4">
          <p className="text-[10px] text-[#b8aeba]">Parameters</p>
          <p className="editorial mt-1 text-3xl text-[#c3a4e2]">675K</p>
        </div>
      </div>
    </div>
  </div>

  {/* Experiment conclusion */}
  <div className="flower-frame mt-8 rounded-3xl p-7 text-center md:p-9">
    <p className="text-[10px] uppercase tracking-[.3em] text-[#d99ab9]">
      What did we discover?
    </p>

    <h3 className="editorial mt-4 text-3xl md:text-4xl">
      A very close competition.
    </h3>

    <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#b8aeba]">
      LSTM achieved a slightly higher test accuracy and weighted F1-score
      than Simple RNN. The accuracy difference was only 0.09 percentage
      points, so both models performed similarly overall.
    </p>

    <div className="mt-6 text-2xl text-[#d99ab9]">✧ ❀ ✧</div>
  </div>
</section>

      {/* Project story */}
      <section id="about" className="relative z-10 mx-auto max-w-6xl px-6 pb-24">
        <div className="mb-12 text-center">
          <p className="text-[10px] uppercase tracking-[.35em] text-[#ce91ae]">
            Behind the analysis
          </p>
          <h2 className="editorial mt-3 text-5xl">A little science, a little insight.</h2>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {[
            {
              number: "14,452",
              title: "Tweet samples",
              description: "Cleaned airline customer reviews used in model training.",
            },
            {
              number: "03",
              title: "Sentiment classes",
              description: "Negative, neutral and positive customer opinions.",
            },
            {
              number: "02",
              title: "Neural networks",
              description: "A comparison of Simple RNN and LSTM architectures.",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="flower-frame rounded-3xl p-7 text-center transition duration-300 hover:-translate-y-2 hover:border-[#d99ab9]/50"
            >
              <p className="editorial text-5xl text-[#d99ab9]">{item.number}</p>
              <h3 className="editorial mt-3 text-2xl">{item.title}</h3>
              <p className="mt-3 text-xs leading-6 text-[#b9a9b9]">
                {item.description}
              </p>
              <p className="mt-4 text-lg text-[#c995b1]">✧ ❀ ✧</p>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="editorial text-3xl italic text-[#d7a7bf]">
            Every word tells a story.
          </p>
          <p className="mt-4 text-[9px] uppercase tracking-[.3em] text-[#8e8092]">
            AirlineSense · Deep Learning Project · RNN & LSTM
          </p>
          <p className="mt-3 text-xs text-[#8e8092]">
            Dataset: Twitter US Airline Sentiment
          </p>
        </div>
      </section>


{/* Project Resources */}
<section
  id="resources"
  className="relative z-10 mx-auto max-w-6xl px-6 pb-24"
>
  <div className="mb-12 text-center">
    <p className="text-[10px] uppercase tracking-[.35em] text-[#ce91ae]">
      Explore the project
    </p>

    <h2 className="editorial mt-4 text-5xl md:text-6xl">
      Beyond the predictions.
    </h2>

    <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#b8aeba]">
      Discover the research, resources and development behind AirlineSense.
    </p>

    <div className="mt-5 text-xl text-[#d99ab9]">✧ ❀ ✧</div>
  </div>

  <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
    {[
      {
        icon: "⌘",
        title: "GitHub Repository",
        description: "Explore the source code and implementation.",
        label: "Repository",
        href: "https://github.com/nabeellha/-AirlineSense",
        links: [],
      },
      {
        icon: "✿",
        title: "Dataset",
        description: "Explore the Twitter US Airline Sentiment dataset.",
        label: "Dataset",
        href: "https://www.kaggle.com/datasets/crowdflower/twitter-airline-sentiment",
        links: [],
      },
      {
        icon: "▤",
        title: "Project Report",
        description: "Read about the methodology, experiments and results.",
        label: "Documentation",
        href: "https://docs.google.com/document/d/1vzNd4vZb_XgFMAV83afL4cm6NKXcioCF/edit?usp=sharing",
        links: [],
      },
      {
        icon: "✧",
        title: "Model Weights",
        description: "Download the trained Simple RNN and LSTM model files.",
        label: "Trained Models",
        href: "",
        links: [
          {
            label: "RNN Weights",
            href: "https://drive.google.com/file/d/1eVHOgpgZwlTNRkBXakj7BzV4mDEaAFt-/view?usp=sharing",
          },
          {
            label: "LSTM Weights",
            href: "https://drive.google.com/file/d/1ev_WLakUK_8q2oi3QGelgfUIabBnpAUL/view?usp=sharing",
          },
        ],
      },
      {
        icon: "▷",
        title: "Video Demonstration",
        description: "Watch the project walkthrough and model demonstration.",
        label: "YouTube",
        href: "https://youtu.be/UB6LAtes8b8",
        links: [],
      },
      {
        icon: "♡",
        title: "LinkedIn",
        description: "Discover the project announcement and updates.",
        label: "Project post",
        href: "https://lnkd.in/p/dYZRE9sM",
        links: [],
      },
    ].map((item) => (
      <div
        key={item.title}
        className="flower-frame group rounded-3xl p-6 transition duration-300 hover:-translate-y-2 hover:border-[#d99ab9]/50"
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#d99ab9]/30 bg-[#743b5e]/20 text-2xl text-[#e5a6c3]">
          {item.icon}
        </div>

        <h3 className="editorial mt-5 text-3xl">
          {item.title}
        </h3>

        <p className="mt-3 min-h-12 text-xs leading-6 text-[#b8aeba]">
          {item.description}
        </p>

        {item.links.length > 0 ? (
          <div className="mt-5 flex flex-wrap gap-3 border-t border-[#bd87a9]/20 pt-4">
            {item.links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[10px] uppercase tracking-widest text-[#c995b1] transition hover:text-pink-300"
              >
                {link.label} ↗
              </a>
            ))}
          </div>
        ) : (
          <a
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 flex items-center justify-between border-t border-[#bd87a9]/20 pt-4 text-[10px] uppercase tracking-[.2em] text-[#c995b1] transition hover:text-pink-300"
          >
            <span>{item.label}</span>
            <span className="text-lg">↗</span>
          </a>
        )}
      </div>
    ))}
  </div>
</section>

      
      {/* Footer */}
      <footer className="relative z-10 border-t border-[#bd87a9]/20 bg-[#090b18]/80 px-6 py-12">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <div className="mb-4 text-2xl text-[#d99ab9]">
              ✧ ❀ ✧
            </div>

            <h2 className="editorial text-4xl text-[#e5a6c3]">
              AirlineSense
            </h2>

            <p className="mt-3 text-xs leading-6 text-[#b8aeba]">
              Understanding emotions through the power of RNN and LSTM.
            </p>

            <div className="my-7 flex flex-wrap justify-center gap-6 text-[10px] uppercase tracking-[.2em] text-[#b9a8b8]">
              <a href="#analyzer" className="transition hover:text-pink-300">
                Analyzer
              </a>
              <a href="#comparison" className="transition hover:text-pink-300">
                Comparison
              </a>
              <a href="#about" className="transition hover:text-pink-300">
                About
              </a>
              <a href="#resources" className="transition hover:text-pink-300">
                Resources
              </a>
            </div>

            <div className="border-t border-[#bd87a9]/20 pt-6">
              <p className="text-[10px] tracking-wide text-[#88778c]">
                © 2026 AirlineSense. Deep Learning Project.
              </p>
              <p className="mt-2 text-xs text-[#c995b1]">
                Every word tells a story. ♡
              </p>
            </div>
          </div>
        </div>
      </footer>

    </main>
  );
}
