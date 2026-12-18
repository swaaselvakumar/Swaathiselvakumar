import type { Diagram } from "../data/projects";

const tones = {
  blue: "#6ea8ff",
  teal: "#65d6c0",
  amber: "#f0b865",
  violet: "#b79cff",
} as const;

const Connector = ({ color }: { color: string }) => (
  <div
    aria-hidden="true"
    className="flex shrink-0 items-center justify-center py-1 lg:px-1 lg:py-0"
  >
    <div className="flow-line relative h-9 w-px lg:hidden">
      <span className="flow-dot flow-dot-y" style={{ background: color }} />
    </div>
    <div className="flow-line relative hidden h-px w-10 lg:block">
      <span className="flow-dot flow-dot-x" style={{ background: color }} />
    </div>
  </div>
);

const FlowDiagram = ({ diagram }: { diagram: Diagram }) => {
  return (
    <figure
      className="mt-10 rounded-3xl border border-white/10 bg-[#13151d] p-5 md:p-7"
      aria-label={diagram.title}
    >
      <figcaption className="mb-6 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.22em] text-[#95979D]">
        <span
          aria-hidden="true"
          className="h-2 w-2 rounded-full bg-[#6ea8ff] shadow-[0_0_12px_#6ea8ff]"
        />
        {diagram.title}
      </figcaption>

      <ol className="flex list-none flex-col items-stretch lg:flex-row">
        {diagram.layers.map((layer, i) => {
          const color = tones[layer.tone];
          return (
            <li
              key={layer.label}
              className="flex flex-col items-stretch lg:flex-1 lg:flex-row"
            >
              <div
                className="flex-1 rounded-2xl border bg-[#171a23] p-4"
                style={{ borderColor: `${color}40` }}
              >
                <p
                  className="text-[10px] font-bold uppercase tracking-[0.2em]"
                  style={{ color }}
                >
                  {layer.label}
                </p>
                <ul className="mt-3 flex list-none flex-col gap-2">
                  {layer.nodes.map((node) => (
                    <li
                      key={node}
                      className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-[12px] font-semibold leading-snug text-[#e4ded7] md:text-[13px]"
                    >
                      {node}
                    </li>
                  ))}
                </ul>
              </div>
              {i < diagram.layers.length - 1 && <Connector color={color} />}
            </li>
          );
        })}
      </ol>

      {diagram.note && (
        <p className="mt-5 text-[12px] font-medium leading-relaxed text-[#95979D]">
          {diagram.note}
        </p>
      )}
    </figure>
  );
};

export default FlowDiagram;
