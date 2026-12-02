export const PROFILE = {
  name: "Maaz Ahmed Shaikh",
  location: "Bengaluru, India",
  phone: "+91-8792389891",
  email: "maazshaikh1231902f@gmail.com",
  github: "https://github.com/Maaz-Ahmed-Shaikh",
  linkedin: "https://www.linkedin.com/in/maaz-shaikh-90829532b",
  resume: "/Maaz_Ahmed_Shaikh_Resume.pdf",
  roles: ["Aspiring Cloud Engineer", "DevOps Engineer", "Software Developer"],
};

export const NAV = [
  { id: "about", label: "About" },
  { id: "stack", label: "Stack" },
  { id: "projects", label: "Work" },
  { id: "pipeline", label: "Pipeline" },
  { id: "journey", label: "Journey" },
  { id: "contact", label: "Contact" },
];

// level: "Hands-on" = used in a listed project, "Studied" = coursework/learning
export const STACK = [
  {
    key: "cloud", label: "Cloud", code: "01", color: "#4f7dff",
    blurb: "AWS fundamentals from the Cloud Practitioner coursework, applied while deploying Wanderlust on EKS.",
    skills: [
      { name: "AWS", level: "Hands-on" }, { name: "EKS", level: "Hands-on" }, { name: "EC2", level: "Studied" },
      { name: "S3", level: "Studied" }, { name: "IAM", level: "Studied" }, { name: "VPC", level: "Studied" },
      { name: "RDS", level: "Studied" }, { name: "CloudWatch", level: "Studied" }, { name: "Route 53", level: "Studied" },
      { name: "ELB", level: "Studied" }, { name: "Auto Scaling", level: "Studied" }, { name: "Lambda", level: "Studied" },
    ],
  },
  {
    key: "devops", label: "DevOps", code: "02", color: "#8b5cf6",
    blurb: "Containers, orchestration, pipelines, GitOps and observability — the path from commit to running app.",
    skills: [
      { name: "Docker", level: "Hands-on" }, { name: "Kubernetes", level: "Hands-on" }, { name: "GitHub Actions", level: "Hands-on" },
      { name: "Jenkins", level: "Hands-on" }, { name: "ArgoCD", level: "Hands-on" }, { name: "Linux", level: "Hands-on" },
      { name: "Git", level: "Hands-on" }, { name: "GitHub", level: "Hands-on" }, { name: "Prometheus", level: "Hands-on" },
      { name: "Grafana", level: "Hands-on" }, { name: "Helm", level: "Hands-on" }, { name: "Terraform", level: "Basics" },
    ],
  },
  {
    key: "backend", label: "Backend", code: "03", color: "#22d3ee",
    blurb: "Structured, production-oriented APIs built with Node.js and Express.",
    skills: [{ name: "Node.js", level: "Hands-on" }, { name: "Express.js", level: "Hands-on" }, { name: "REST APIs", level: "Hands-on" }],
  },
  {
    key: "database", label: "Database", code: "04", color: "#60a5fa",
    blurb: "Relational data modelling with type-safe queries and migrations.",
    skills: [{ name: "PostgreSQL", level: "Hands-on" }, { name: "Drizzle ORM", level: "Hands-on" }],
  },
  {
    key: "security", label: "Security", code: "05", color: "#a78bfa",
    blurb: "Auth, bot/rate protection and scanning baked into the delivery pipeline.",
    skills: [
      { name: "JWT", level: "Hands-on" }, { name: "Arcjet", level: "Hands-on" }, { name: "SonarQube", level: "Hands-on" },
      { name: "Trivy", level: "Hands-on" }, { name: "OWASP Dependency-Check", level: "Studied" },
    ],
  },
];

export const PROJECTS = [
  {
    id: "acquisitions", index: "01", title: "Acquisitions API", kind: "Backend · Security · CI/CD",
    tagline: "A production-oriented Node.js API with auth, security and automation built in from day one.",
    repo: "https://github.com/Maaz-Ahmed-Shaikh/acquisitions",
    stack: ["Node.js", "Express", "PostgreSQL", "Drizzle ORM", "JWT", "Arcjet", "Docker", "GitHub Actions"],
    problem: "Tutorial APIs usually stop at CRUD — no real auth, no protection against abuse, and no repeatable way to run or ship them.",
    solution: "A layered Express service with JWT authentication, Arcjet security middleware, a Drizzle-managed PostgreSQL schema, a Dockerised dev environment and GitHub Actions workflows on every push.",
    features: ["JWT auth flow with protected routes", "Arcjet shield, bot detection & rate limiting", "Drizzle ORM schema + migrations on PostgreSQL", "Docker dev environment", "GitHub Actions lint/test workflow"],
    diagram: "acq",
  },
  {
    id: "wanderlust", index: "02", title: "Wanderlust Mega Project", kind: "MERN · AWS EKS · GitOps",
    tagline: "A MERN application delivered end-to-end on AWS EKS with CI, security scanning, GitOps and monitoring.",
    repo: "https://github.com/Maaz-Ahmed-Shaikh/Wanderlust-Mega-Project",
    stack: ["MERN", "AWS EKS", "Docker", "Jenkins", "SonarQube", "Trivy", "ArgoCD", "Helm", "Prometheus", "Grafana", "Terraform (basics)"],
    problem: "Shipping a multi-tier app by hand is slow, inconsistent and blind — no quality gates, no image scanning, no visibility once it is live.",
    solution: "Jenkins builds and tests, SonarQube and Trivy gate quality and vulnerabilities, images are pushed and ArgoCD syncs manifests to EKS, while Prometheus and Grafana (via Helm) watch the cluster.",
    features: ["Jenkins CI pipeline", "SonarQube quality gate + Trivy image scan", "ArgoCD GitOps sync to AWS EKS", "Prometheus & Grafana via Helm", "Terraform basics for infrastructure"],
    diagram: "wl",
  },
  {
    id: "k8s", index: "03", title: "Kubernetes Demo", kind: "Architecture demo · Minikube",
    tagline: "A containerised API deployed to a local Kubernetes cluster with replicas, services and health probes.",
    repo: null,
    note: "Architecture demo — no separate public repository.",
    stack: ["Docker", "Kubernetes", "Minikube", "kubectl", "Services", "Deployments", "ReplicaSets", "Probes"],
    problem: "A single container has no self-healing, no load distribution and no way for the platform to know if it is actually healthy.",
    solution: "A Deployment manages a ReplicaSet of API pods behind a Service, with readiness and liveness probes so traffic only reaches healthy pods and failed ones restart.",
    features: ["Docker image for the API", "Deployment → ReplicaSet → 3 pods", "Service-based networking", "Readiness & liveness probes", "Managed with kubectl on Minikube"],
    diagram: "k8s",
  },
];

export const PIPELINE = [
  { key: "dev", name: "Developer", sub: "Commit", detail: "Code is written locally, linted and committed in small, reviewable changes on a feature branch.", log: ["$ git checkout -b feat/auth", "$ git commit -m \"feat: jwt auth\"", "$ git push origin feat/auth"] },
  { key: "gh", name: "GitHub", sub: "Push / PR", detail: "A push or pull request is the single source of truth and the trigger for every automated step that follows.", log: ["→ push received: feat/auth", "→ pull request #12 opened", "→ webhook dispatched to Actions"] },
  { key: "actions", name: "GitHub Actions", sub: "Workflow", detail: "A YAML workflow spins up a clean runner, installs dependencies and orchestrates test, build and push jobs.", log: ["on: [push, pull_request]", "runs-on: ubuntu-latest", "✓ setup-node · npm ci"] },
  { key: "test", name: "Automated Testing", sub: "Quality gate", detail: "Lint, unit tests and scans (e.g. SonarQube, Trivy, OWASP Dependency-Check) must pass before anything ships.", log: ["✓ eslint — 0 problems", "✓ tests — passed", "✓ dependency scan — no criticals"] },
  { key: "docker", name: "Docker Build", sub: "Containerise", detail: "The app is packaged into an immutable image so it runs identically on a laptop, a runner or a cluster.", log: ["$ docker build -t api:sha-7f3c .", "→ layer cache hit 6/8", "✓ image built"] },
  { key: "registry", name: "Container Registry", sub: "Push image", detail: "The tagged image is pushed to a registry (Docker Hub / ECR), versioned by commit SHA for traceability.", log: ["$ docker push registry/api:sha-7f3c", "→ digest sha256:…", "✓ pushed"] },
  { key: "k8s", name: "Kubernetes / Cloud", sub: "Deploy", detail: "Manifests update the Deployment; Kubernetes (or ArgoCD in GitOps) rolls out new pods with zero-downtime rolling updates.", log: ["$ kubectl apply -f k8s/", "deployment.apps/api configured", "✓ rollout complete 3/3"] },
  { key: "run", name: "Running Application", sub: "Observe", detail: "Readiness and liveness probes guard traffic while Prometheus and Grafana keep the running service visible.", log: ["GET /health → 200 OK", "pods ready: 3/3", "✓ monitored"] },
];

export const JOURNEY = [
  { period: "Feb 2026 — May 2026", type: "Experience", title: "Android App Development Intern (Generative AI)", org: "MindMatrix · Remote", points: ["Built Android apps with Kotlin + Jetpack Compose — UI, testing and deployment", "Integrated generative models via Google AI Studio", "Received an excellent performance rating"] },
  { period: "2026", type: "Training", title: "Android App Development using Generative AI", org: "MindMatrix", points: ["Training programme completed alongside the internship"] },
  { period: "2023 — 2026", type: "Education", title: "B.E. Information Science & Engineering", org: "Dayananda Sagar Academy of Technology and Management", points: ["Bengaluru"] },
  { period: "Coursework", type: "Training", title: "AWS Cloud Practitioner Course", org: "Bsoft", points: ["Cloud fundamentals coursework — not an exam certificate"] },
  { period: "2020 — 2023", type: "Education", title: "Diploma, Electrical & Electronics Engineering", org: "R N Shetty Institute", points: ["Foundation in systems thinking before moving into software"] },
];

export const MARQUEE = ["Cloud Computing", "AWS", "Docker", "Kubernetes", "CI/CD Automation", "GitOps", "Node.js", "Observability", "Infrastructure"];
