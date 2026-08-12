type DiagramKind = "catalog" | "cicd" | "liaison";

const nodeClass = "fill-panel stroke-hairline";
const labelClass = "fill-ink font-medium";
const subClass = "fill-muted";
const flowClass = "stroke-accent";
const accentNodeClass = "fill-accent-soft stroke-accent";

function Arrow({ x1, y1, x2, y2 }: { x1: number; y1: number; x2: number; y2: number }) {
  return <line x1={x1} y1={y1} x2={x2} y2={y2} className={flowClass} strokeWidth={1.5} markerEnd="url(#arrow)" />;
}

function Defs() {
  return (
    <defs>
      <marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M0 0 10 5 0 10z" className="fill-accent" />
      </marker>
    </defs>
  );
}

function Box({
  x,
  y,
  w,
  title,
  sub,
  accent,
}: {
  x: number;
  y: number;
  w: number;
  title: string;
  sub?: string;
  accent?: boolean;
}) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={54} rx={10} className={accent ? accentNodeClass : nodeClass} strokeWidth={1.25} />
      <text x={x + w / 2} y={sub ? y + 24 : y + 31} textAnchor="middle" className={labelClass} fontSize={13}>
        {title}
      </text>
      {sub && (
        <text x={x + w / 2} y={y + 40} textAnchor="middle" className={subClass} fontSize={11}>
          {sub}
        </text>
      )}
    </g>
  );
}

function CatalogDiagram() {
  return (
    <svg viewBox="0 0 640 260" className="h-auto w-full" role="img" aria-label="Data catalog architecture. Datasets are indexed into a metadata catalog, which users search through a single interface.">
      <Defs />
      <Box x={20} y={30} w={150} title="5,000+ datasets" sub="raw storage" />
      <Box x={20} y={110} w={150} title="Metadata" sub="schema, owners, tags" />
      <Box x={20} y={190} w={150} title="Data governance" sub="RBAC" />

      <Box x={245} y={110} w={150} title="Catalog" sub="ELK + OpenMetadata" accent />

      <Box x={470} y={70} w={150} title="Search" sub="find the right dataset" />
      <Box x={470} y={150} w={150} title="Enterprise users" sub="self service" />

      <Arrow x1={170} y1={57} x2={245} y2={130} />
      <Arrow x1={170} y1={137} x2={245} y2={137} />
      <Arrow x1={170} y1={217} x2={245} y2={150} />
      <Arrow x1={395} y1={130} x2={470} y2={100} />
      <Arrow x1={395} y1={145} x2={470} y2={177} />
    </svg>
  );
}

function CicdDiagram() {
  return (
    <svg viewBox="0 0 640 160" className="h-auto w-full" role="img" aria-label="CI/CD pipeline. A commit triggers GitLab CI, which builds a Docker image, packages it with Helm and deploys to OpenShift.">
      <Defs />
      <Box x={10} y={55} w={120} title="Commit" sub="Git" />
      <Box x={160} y={55} w={120} title="GitLab CI" sub="build and test" />
      <Box x={310} y={55} w={120} title="Docker image" sub="registry" />
      <Box x={460} y={55} w={120} title="Helm" sub="package" accent />

      <Arrow x1={130} y1={82} x2={160} y2={82} />
      <Arrow x1={280} y1={82} x2={310} y2={82} />
      <Arrow x1={430} y1={82} x2={460} y2={82} />

      <text x={520} y={140} textAnchor="middle" className={subClass} fontSize={11}>
        deploys to OpenShift
      </text>
      <line x1={520} y1={109} x2={520} y2={125} className={flowClass} strokeWidth={1.5} markerEnd="url(#arrow)" />
    </svg>
  );
}

function LiaisonDiagram() {
  return (
    <svg viewBox="0 0 640 240" className="h-auto w-full" role="img" aria-label="Technical liaison flow. User problems flow through a single technical contact, split into documentation and enablement on one side and product feedback on the other.">
      <Defs />
      <Box x={20} y={95} w={150} title="80+ users" sub="architecture, access" />
      <Box x={245} y={95} w={150} title="Technical liaison" sub="single point of contact" accent />
      <Box x={470} y={30} w={150} title="Docs and enablement" sub="fewer tickets" />
      <Box x={470} y={160} w={150} title="Product and PRD" sub="shipped features" />

      <Arrow x1={170} y1={122} x2={245} y2={122} />
      <Arrow x1={395} y1={110} x2={470} y2={60} />
      <Arrow x1={395} y1={135} x2={470} y2={185} />
    </svg>
  );
}

export default function ArchitectureDiagram({ kind }: { kind: DiagramKind }) {
  return (
    <div className="rounded-2xl border border-hairline bg-paper p-4 sm:p-6">
      {kind === "catalog" && <CatalogDiagram />}
      {kind === "cicd" && <CicdDiagram />}
      {kind === "liaison" && <LiaisonDiagram />}
    </div>
  );
}
