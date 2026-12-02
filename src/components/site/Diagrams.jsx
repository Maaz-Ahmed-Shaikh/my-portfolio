import { motion } from "framer-motion";

const Node = ({ x, y, w = 92, label, sub, color = "#7c9bff", delay = 0 }) => (
  <motion.g initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.1 }} transition={{ delay, duration: 0.6 }}>
    <rect x={x} y={y} width={w} height="44" rx="10" fill="#0d1220" stroke={color} strokeOpacity="0.55" />
    <text x={x + w / 2} y={y + 20} textAnchor="middle" fill="#f1f5f9" fontSize="11" fontFamily="Syne" fontWeight="700">{label}</text>
    {sub && <text x={x + w / 2} y={y + 34} textAnchor="middle" fill="#94a3b8" fontSize="8.5" fontFamily="JetBrains Mono">{sub}</text>}
  </motion.g>
);

const Flow = ({ d, color = "#7c9bff" }) => (
  <>
    <path d={d} fill="none" stroke={color} strokeOpacity="0.25" strokeWidth="1.5" />
    <path d={d} fill="none" stroke={color} strokeWidth="1.5" className="flow-dash" />
  </>
);

const Acq = () => (
  <svg viewBox="0 0 520 300" className="h-full w-full">
    <Flow d="M88 72 H140" /><Flow d="M232 72 H300" /><Flow d="M392 72 H430 V140" />
    <Flow d="M430 184 V220 H392" color="#22d3ee" /><Flow d="M300 220 H232" color="#22d3ee" />
    <Flow d="M186 94 V198" color="#a78bfa" />
    <Node x={4} y={50} w={84} label="Client" sub="HTTPS" />
    <Node x={140} y={50} label="Arcjet" sub="shield · rate" color="#a78bfa" delay={0.1} />
    <Node x={300} y={50} label="Express" sub="routes" delay={0.2} />
    <Node x={384} y={140} label="JWT Auth" sub="middleware" color="#a78bfa" delay={0.3} />
    <Node x={300} y={198} label="Drizzle" sub="ORM" color="#22d3ee" delay={0.4} />
    <Node x={140} y={198} label="PostgreSQL" sub="data" color="#22d3ee" delay={0.5} />
    <rect x="8" y="160" width="110" height="120" rx="12" fill="none" stroke="#4f7dff" strokeOpacity="0.4" strokeDasharray="4 4" />
    <text x="20" y="182" fill="#8fb0ff" fontSize="9" fontFamily="JetBrains Mono">docker compose</text>
    <text x="20" y="214" fill="#cbd5e1" fontSize="10" fontFamily="JetBrains Mono">▸ api</text>
    <text x="20" y="232" fill="#cbd5e1" fontSize="10" fontFamily="JetBrains Mono">▸ postgres</text>
    <text x="20" y="262" fill="#34d399" fontSize="9" fontFamily="JetBrains Mono">✓ actions: ci</text>
  </svg>
);

const Wl = () => (
  <svg viewBox="0 0 520 300" className="h-full w-full">
    <Flow d="M96 52 H140" /><Flow d="M232 52 H276" /><Flow d="M368 52 H412" />
    <Flow d="M458 74 V130" color="#a78bfa" /><Flow d="M412 152 H368" color="#a78bfa" />
    <Flow d="M322 174 V210" color="#22d3ee" />
    <Node x={4} y={30} label="GitHub" sub="source" />
    <Node x={140} y={30} label="Jenkins" sub="CI build" delay={0.1} />
    <Node x={276} y={30} label="SonarQube" sub="+ Trivy scan" color="#a78bfa" delay={0.2} />
    <Node x={412} y={30} w={100} label="Registry" sub="image push" delay={0.3} />
    <Node x={412} y={130} w={100} label="ArgoCD" sub="GitOps sync" color="#a78bfa" delay={0.4} />
    <rect x="150" y="122" width="236" height="164" rx="14" fill="#0a0f1c" stroke="#22d3ee" strokeOpacity="0.4" />
    <text x="166" y="142" fill="#67e8f9" fontSize="9" fontFamily="JetBrains Mono">AWS EKS cluster</text>
    <Node x={166} y={152} w={95} label="frontend" sub="React" color="#22d3ee" delay={0.5} />
    <Node x={276} y={152} w={95} label="backend" sub="Node/Express" color="#22d3ee" delay={0.55} />
    <Node x={166} y={210} w={95} label="MongoDB" sub="data" color="#22d3ee" delay={0.6} />
    <Node x={276} y={210} w={95} label="Prom/Grafana" sub="helm" color="#34d399" delay={0.65} />
    <text x="8" y="282" fill="#94a3b8" fontSize="9" fontFamily="JetBrains Mono">infra: terraform (basics)</text>
  </svg>
);

const K8s = () => (
  <svg viewBox="0 0 520 300" className="h-full w-full">
    <Flow d="M260 66 V98" />
    {[110, 260, 410].map((x) => <Flow key={x} d={`M260 142 V160 H${x} V180`} color="#22d3ee" />)}
    <Node x={200} y={22} w={120} label="kubectl / user" sub="minikube service" />
    <Node x={190} y={98} w={140} label="Service" sub="ClusterIP / NodePort" color="#a78bfa" delay={0.1} />
    <rect x="30" y="170" width="460" height="116" rx="14" fill="none" stroke="#4f7dff" strokeOpacity="0.35" strokeDasharray="4 4" />
    <text x="44" y="190" fill="#8fb0ff" fontSize="9" fontFamily="JetBrains Mono">Deployment → ReplicaSet (replicas: 3)</text>
    {[60, 210, 360].map((x, i) => (
      <g key={x}>
        <Node x={x} y={200} w={100} label={`api-pod-${i + 1}`} sub="docker image" color="#22d3ee" delay={0.2 + i * 0.1} />
        <circle cx={x + 18} cy={262} r="4" fill="#34d399" />
        <text x={x + 28} y={265} fill="#94a3b8" fontSize="8.5" fontFamily="JetBrains Mono">ready · live</text>
      </g>
    ))}
  </svg>
);

export const Diagram = ({ type }) => ({ acq: <Acq />, wl: <Wl />, k8s: <K8s /> }[type] || null);
