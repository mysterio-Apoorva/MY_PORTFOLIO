import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { FEATURED_PROJECTS } from '../data/portfolio';

const SPOTLIGHTS = [
  {
    id: 'sentinelchain-ai',
    label: 'SentinelChain AI',
    layers: [
      { title: 'Cognito / JWT Auth', detail: 'Strict identity & auth gates protecting every dashboard route and API endpoint.', metric: '21 pages tested' },
      { title: 'Express API Layer', detail: '7 clean REST endpoints coordinating incidents, chat sessions, PDF exports, and notifications.', metric: '7 endpoints' },
      { title: 'Amazon Bedrock', detail: 'AI incident reasoning and interactive operational decision support.', metric: 'AWS Bedrock' },
      { title: 'DynamoDB & SNS', detail: 'Persistent audit logs, event-driven alert pipelines, and CloudShell IaC.', metric: 'AWS-native' },
    ],
  },
  {
    id: 'agentic-ai-research',
    label: 'Agentic AI Research',
    layers: [
      { title: 'Research Corpus', detail: 'Indexed 703 recent LLM-agent papers into clean, retrievable scientific passages.', metric: '703 papers' },
      { title: 'FAISS Vector Index', detail: 'Fast semantic retrieval across 37,447 dense vector chunks.', metric: '37,447 chunks' },
      { title: 'Reflection Loop', detail: 'Multi-step planning catches evidence gaps and refines queries iteratively.', metric: '10/10 pass' },
      { title: 'Citation Grounding', detail: 'Verifies every claim against explicit source passages before answering.', metric: '452 ms avg' },
    ],
  },
  {
    id: 'sukoon-ai',
    label: 'Sukoon AI',
    layers: [
      { title: 'Text Sentiment NLP', detail: 'Transformer classifier analyzing journal text across 7 mental-health classes.', metric: '7 classes' },
      { title: 'Voice Emotion Keras', detail: 'CNN + BiLSTM + Attention model reading acoustic cues (RAVDESS).', metric: 'Multimodal' },
      { title: 'PHQ-9 Check-In', detail: 'Standard validated questionnaire grounding the fusion score.', metric: 'PHQ-9' },
      { title: 'Fusion & Safety', detail: '4 FastAPI endpoints weighting all 3 signals with hard safety overrides + Gemini.', metric: 'Hard overrides' },
    ],
  },
];

export function ArchitectureSpotlight() {
  const [selectedId, setSelectedId] = useState(SPOTLIGHTS[0].id);
  const [activeLayer, setActiveLayer] = useState(0);

  const current = SPOTLIGHTS.find((s) => s.id === selectedId) ?? SPOTLIGHTS[0];
  const project = FEATURED_PROJECTS.find((p) => p.id === current.id);

  return (
    <section
      id="architecture"
      aria-labelledby="arch-title"
      className="relative -mt-10 rounded-t-[44px] bg-[#faf8f3] px-4 pb-12 pt-24 text-[#162038] sm:-mt-12 sm:rounded-t-[60px] sm:px-8 sm:pt-28"
    >
      <div className="mx-auto max-w-[1120px]">
        <div className="mb-10 text-center">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-[#8c600d]">
            Under the Hood
          </p>
          <h2
            id="arch-title"
            className="mt-2 font-display text-[clamp(2.2rem,5.5vw,3.8rem)] font-bold leading-[1.05] tracking-[-0.02em] text-[#162038]"
          >
            How My Systems Fit Together
          </h2>
        </div>

        <div role="tablist" aria-label="Choose system" className="mb-8 flex flex-wrap justify-center gap-2.5">
          {SPOTLIGHTS.map((s) => {
            const active = s.id === selectedId;
            return (
              <button
                key={s.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => {
                  setSelectedId(s.id);
                  setActiveLayer(0);
                }}
                className={`min-h-[42px] rounded-full px-5 text-sm font-semibold transition ${
                  active
                    ? 'bg-[#141e35] text-[#f6d98a] shadow-md'
                    : 'bg-white text-[#334155] border border-[#162038]/12 hover:border-[#8c600d]/50'
                }`}
              >
                {s.label}
              </button>
            );
          })}
        </div>

        <div className="surface-cream grid gap-6 rounded-[32px] p-6 sm:p-8 lg:grid-cols-2 lg:items-center">
          <div className="space-y-3">
            {current.layers.map((layer, idx) => {
              const isSel = idx === activeLayer;
              return (
                <button
                  key={layer.title}
                  type="button"
                  onClick={() => setActiveLayer(idx)}
                  className={`flex w-full items-center justify-between gap-4 rounded-2xl border p-4 text-left transition ${
                    isSel
                      ? 'border-[#141e35] bg-[#141e35] text-white'
                      : 'border-[#162038]/10 bg-[#faf8f3] text-[#162038] hover:border-[#8c600d]/50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl font-mono text-xs font-bold ${
                        isSel ? 'bg-[#e5bc5b] text-[#141e35]' : 'bg-[#e7dfce] text-[#162038]'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <span className="font-display text-base font-bold">{layer.title}</span>
                  </div>
                  <span
                    className={`shrink-0 rounded-full px-2.5 py-0.5 font-mono text-[11px] ${
                      isSel ? 'bg-white/15 text-[#f6d98a]' : 'bg-white text-[#8c600d]'
                    }`}
                  >
                    {layer.metric}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex min-h-[240px] flex-col justify-between rounded-2xl bg-[#faf8f3] p-6 sm:p-8">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#8c600d]">
                Step 0{activeLayer + 1} &middot; {current.layers[activeLayer].metric}
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold text-[#162038] sm:text-3xl">
                {current.layers[activeLayer].title}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-[#334155]">
                {current.layers[activeLayer].detail}
              </p>
            </div>
            {project && (
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-cream-ghost !min-h-[40px] !px-4 !text-xs"
                >
                  Read README <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-gold !min-h-[40px] !px-4 !text-xs"
                  >
                    Open Live App <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
