import { Code2, ShieldCheck, Zap, Cloud, GitBranch, TestTube2 } from 'lucide-react'
import type { ElementType } from 'react'

export interface ProcessStep {
  step: string
  title: string
  desc: string
}

export interface Highlight {
  value: string
  label: string
}

export interface ServiceData {
  id: string
  slug: string
  icon: ElementType
  title: string
  subtitle: string
  description: string
  longDescription: string
  image: string
  accentGradient: string
  glow: string
  iconColor: string
  borderHover: string
  tags: string[]
  benefits: string[]
  deliverables: string[]
  highlights: Highlight[]
  process: ProcessStep[]
}

export const services: ServiceData[] = [
  {
    id: 'software-dev',
    slug: 'software-development',
    icon: Code2,
    title: 'Software Development',
    subtitle: 'Build. Scale. Deliver.',
    description:
      'Full-stack development with modern frameworks. We build scalable, maintainable, and high-performance applications tailored to your business needs.',
    longDescription:
      'From greenfield projects to complex system migrations, ODSA Global delivers end-to-end software development across the full stack. Our engineers combine deep technical expertise with agile delivery to build applications that are fast, secure, and built to scale. We work closely with your team from architecture design through to production deployment.',
    image: '/images/services/software-development.svg',
    accentGradient: 'from-cyan-500 to-blue-600',
    glow: 'rgba(6,182,212,0.15)',
    iconColor: 'text-cyan-400',
    borderHover: 'hover:border-cyan-500/50',
    tags: ['React', 'Next.js', 'Node.js', 'TypeScript', 'Python', 'PostgreSQL', 'REST', 'GraphQL'],
    benefits: [
      'Custom web & mobile application development',
      'Microservices and API design & integration',
      'Legacy system modernization and migration',
      'Code reviews, architecture consulting & audits',
      'Agile delivery with transparent sprint cycles',
    ],
    deliverables: ['Source code & documentation', 'CI/CD pipeline setup', 'Test suite', 'Deployment runbook'],
    highlights: [
      { value: '300+', label: 'Apps Shipped' },
      { value: '99.5%', label: 'On-time Delivery' },
      { value: '40%', label: 'Avg Cost Savings' },
    ],
    process: [
      { step: '01', title: 'Discovery & Requirements', desc: 'We run structured workshops to map business goals to technical requirements, defining scope, constraints, and success metrics.' },
      { step: '02', title: 'Architecture & Design', desc: 'Our architects produce system designs, data models, and API contracts — reviewed and approved before a single line of code is written.' },
      { step: '03', title: 'Agile Build Cycles', desc: 'Two-week sprints with working demos, daily standups, and full transparency via shared project boards and GitHub.' },
      { step: '04', title: 'Quality & Testing', desc: 'Unit, integration, and E2E tests are authored alongside code. Every PR is gated by automated checks and peer review.' },
      { step: '05', title: 'Deploy & Handover', desc: 'Production deployment using CI/CD pipelines, with full documentation, runbooks, and optional ongoing support retainers.' },
    ],
  },
  {
    id: 'perf-testing',
    slug: 'performance-testing',
    icon: Zap,
    title: 'Performance Testing',
    subtitle: 'Stress-test at scale.',
    description:
      'Identify bottlenecks before your users do. We simulate real-world traffic to ensure your systems perform flawlessly under load.',
    longDescription:
      'Performance issues discovered in production are expensive. ODSA Global engineers design and execute comprehensive load testing strategies — from baseline benchmarks to full-scale stress tests — using industry-leading tools. We deliver actionable reports with root-cause analysis and clear remediation paths so your team can fix issues before they impact users.',
    image: '/images/services/performance-testing.svg',
    accentGradient: 'from-yellow-500 to-orange-500',
    glow: 'rgba(245,158,11,0.15)',
    iconColor: 'text-yellow-400',
    borderHover: 'hover:border-yellow-500/50',
    tags: ['JMeter', 'k6', 'Locust', 'Gatling', 'NeoLoad', 'Grafana', 'InfluxDB'],
    benefits: [
      'Load, stress, spike, and soak testing',
      'Bottleneck identification and root-cause analysis',
      'SLA / SLO validation and capacity planning',
      'Real-user monitoring (RUM) setup',
      'Continuous performance baseline in CI/CD pipelines',
    ],
    deliverables: ['Test plan & scripts', 'Detailed performance report', 'Remediation recommendations', 'CI integration guide'],
    highlights: [
      { value: '10M+', label: 'Virtual Users Simulated' },
      { value: '70%', label: 'Faster Bottleneck Detection' },
      { value: '100%', label: 'SLA Compliance Achieved' },
    ],
    process: [
      { step: '01', title: 'Baseline & Goal Setting', desc: 'We establish current performance benchmarks and define clear SLA/SLO targets aligned to your business requirements.' },
      { step: '02', title: 'Test Plan Design', desc: 'Detailed test scenarios — load, stress, spike, soak — with realistic user profiles and data sets tailored to your application.' },
      { step: '03', title: 'Environment Prep', desc: 'We set up isolated test environments and monitoring stacks (Grafana, InfluxDB, Prometheus) to capture every metric.' },
      { step: '04', title: 'Test Execution', desc: 'Scripts are executed with graduated load ramp-ups. Results are captured in real time with automated threshold alerts.' },
      { step: '05', title: 'Analysis & Reporting', desc: 'Root-cause analysis of every bottleneck found, with a prioritised remediation report and re-test sign-off.' },
    ],
  },
  {
    id: 'security',
    slug: 'security-testing',
    icon: ShieldCheck,
    title: 'Security Testing',
    subtitle: 'Zero vulnerabilities.',
    description:
      'Comprehensive vulnerability assessments, penetration testing, and OWASP compliance checks to protect your applications and data.',
    longDescription:
      'Security is not an afterthought. ODSA Global performs thorough security assessments across your entire attack surface — from application code and APIs to infrastructure and network layers. Our certified security engineers leverage industry-standard methodologies to surface vulnerabilities before attackers do, and provide prioritised remediation guidance.',
    image: '/images/services/security-testing.svg',
    accentGradient: 'from-purple-500 to-pink-600',
    glow: 'rgba(139,92,246,0.15)',
    iconColor: 'text-purple-400',
    borderHover: 'hover:border-purple-500/50',
    tags: ['OWASP Top 10', 'Burp Suite', 'OWASP ZAP', 'Metasploit', 'Nmap', 'Pentest'],
    benefits: [
      'Web application penetration testing (OWASP Top 10)',
      'API security testing and authentication audits',
      'Infrastructure and cloud security reviews',
      'Dependency and supply chain vulnerability scanning',
      'Compliance checks (PCI-DSS, HIPAA, GDPR readiness)',
    ],
    deliverables: ['Vulnerability assessment report', 'CVSS-scored findings', 'Remediation roadmap', 'Re-test verification'],
    highlights: [
      { value: '500+', label: 'Vulnerabilities Found & Fixed' },
      { value: '100%', label: 'OWASP Top 10 Coverage' },
      { value: '48h', label: 'Report Turnaround' },
    ],
    process: [
      { step: '01', title: 'Reconnaissance', desc: 'Passive and active information gathering on your application surface — endpoints, technologies, authentication flows, and dependencies.' },
      { step: '02', title: 'Vulnerability Scanning', desc: 'Automated and manual scanning using Burp Suite Pro, OWASP ZAP, and custom tooling to enumerate potential weaknesses.' },
      { step: '03', title: 'Exploitation & Validation', desc: 'Each finding is manually validated and exploited where safe to do so, confirming real impact and eliminating false positives.' },
      { step: '04', title: 'CVSS Scoring & Analysis', desc: 'Every vulnerability is scored using CVSS 3.1, categorised by severity, and mapped to business risk.' },
      { step: '05', title: 'Remediation & Re-test', desc: 'Detailed fix guidance is provided per finding. We re-test all critical and high issues after your team has applied patches.' },
    ],
  },
  {
    id: 'test-automation',
    slug: 'test-automation',
    icon: TestTube2,
    title: 'Test Automation',
    subtitle: 'Ship faster, break less.',
    description:
      'End-to-end test automation that accelerates delivery cycles. Reduce manual effort while increasing test coverage and reliability.',
    longDescription:
      'Manual testing slows you down. ODSA Global designs and builds robust automated test suites covering UI, API, mobile, and end-to-end flows — fully integrated into your CI/CD pipeline. We adopt the right framework for your stack, establish maintainable patterns, and train your team to own the test suite going forward.',
    image: '/images/services/test-automation.svg',
    accentGradient: 'from-pink-500 to-rose-600',
    glow: 'rgba(236,72,153,0.15)',
    iconColor: 'text-pink-400',
    borderHover: 'hover:border-pink-500/50',
    tags: ['Selenium', 'Cypress', 'Playwright', 'Appium', 'RestAssured', 'Jest', 'TestNG'],
    benefits: [
      'UI, API, and mobile end-to-end test automation',
      'BDD framework setup (Cucumber / Behave)',
      'CI/CD pipeline integration (GitHub Actions, Jenkins)',
      'Cross-browser and cross-device test coverage',
      'Test reporting dashboards and flake detection',
    ],
    deliverables: ['Automated test suite', 'Framework documentation', 'CI/CD integration', 'Coverage report'],
    highlights: [
      { value: '95%', label: 'Avg Test Coverage' },
      { value: '3x', label: 'Faster Release Cycles' },
      { value: '80%', label: 'Reduction in Manual QA' },
    ],
    process: [
      { step: '01', title: 'Test Audit & Gap Analysis', desc: 'We assess your existing test coverage and manual testing workflows to identify the highest-value automation targets.' },
      { step: '02', title: 'Framework Architecture', desc: 'We design a maintainable, scalable automation framework using the best-fit tool for your stack — Playwright, Cypress, Selenium, or Appium.' },
      { step: '03', title: 'Test Suite Development', desc: 'Automated tests are authored following the Page Object Model and BDD patterns, with full peer review and documentation.' },
      { step: '04', title: 'CI/CD Integration', desc: 'Test suites are integrated into your pipeline so every pull request triggers automated regression and API tests.' },
      { step: '05', title: 'Reporting & Knowledge Transfer', desc: 'Allure/HTML reports wired up to dashboards, and your team is trained to extend and maintain the suite independently.' },
    ],
  },
  {
    id: 'cloud',
    slug: 'cloud-infrastructure',
    icon: Cloud,
    title: 'Cloud Infrastructure',
    subtitle: 'Architect for the future.',
    description:
      'Design, migration, and management of cloud-native architectures on AWS, Azure, and GCP. Scalable, secure, and cost-optimized.',
    longDescription:
      'ODSA Global cloud architects design and implement resilient, cost-efficient cloud environments tailored to your workload. Whether you are migrating from on-premise, re-architecting monoliths, or scaling existing cloud infrastructure, we bring deep multi-cloud expertise across AWS, Azure, and GCP to deliver environments that are secure, observable, and easy to operate.',
    image: '/images/services/cloud-infrastructure.svg',
    accentGradient: 'from-sky-500 to-indigo-600',
    glow: 'rgba(99,102,241,0.15)',
    iconColor: 'text-sky-400',
    borderHover: 'hover:border-sky-500/50',
    tags: ['AWS', 'Azure', 'GCP', 'Kubernetes', 'Terraform', 'Helm', 'Prometheus', 'Datadog'],
    benefits: [
      'Cloud architecture design and Well-Architected review',
      'Lift-and-shift and re-platform migrations',
      'Kubernetes cluster provisioning and management',
      'Cost optimisation and FinOps practices',
      'Disaster recovery and high-availability design',
    ],
    deliverables: ['Architecture diagrams', 'Infrastructure-as-code (Terraform)', 'Runbooks & SOPs', 'Cost analysis report'],
    highlights: [
      { value: '50+', label: 'Cloud Migrations Completed' },
      { value: '35%', label: 'Avg Cloud Bill Reduction' },
      { value: '99.99%', label: 'Uptime Achieved' },
    ],
    process: [
      { step: '01', title: 'Cloud Readiness Assessment', desc: 'We evaluate your current infrastructure, workloads, and dependencies to produce a migration readiness scorecard.' },
      { step: '02', title: 'Architecture Design', desc: 'Target-state architecture is designed following AWS/Azure/GCP Well-Architected Frameworks — secure, scalable, and cost-optimised.' },
      { step: '03', title: 'IaC & Environment Provisioning', desc: 'All infrastructure is codified in Terraform with remote state, modular design, and environment parity across dev/staging/prod.' },
      { step: '04', title: 'Migration Execution', desc: 'Phased migration with zero-downtime cutovers, data synchronisation, and rollback procedures for every workload.' },
      { step: '05', title: 'Optimisation & Monitoring', desc: 'Post-migration cost reviews, right-sizing recommendations, and observability stack setup with alerting and runbooks.' },
    ],
  },
  {
    id: 'devops',
    slug: 'devops-cicd',
    icon: GitBranch,
    title: 'DevOps & CI/CD',
    subtitle: 'Automate everything.',
    description:
      'Streamline your deployment pipeline with automated build, test, and release workflows. Achieve continuous delivery with confidence.',
    longDescription:
      'ODSA Global DevOps engineers embed reliability, speed, and automation throughout your entire software delivery lifecycle. From setting up your first CI/CD pipeline to implementing GitOps practices at scale, we help teams ship more frequently with less risk. We establish platform engineering foundations that enable developers to self-serve and move fast without breaking things.',
    image: '/images/services/devops-cicd.svg',
    accentGradient: 'from-lime-500 to-green-600',
    glow: 'rgba(132,204,22,0.15)',
    iconColor: 'text-lime-400',
    borderHover: 'hover:border-lime-500/50',
    tags: ['Jenkins', 'GitHub Actions', 'GitLab CI', 'ArgoCD', 'Docker', 'Terraform', 'Ansible'],
    benefits: [
      'CI/CD pipeline design and implementation',
      'GitOps workflows with ArgoCD / Flux',
      'Container orchestration and Docker optimization',
      'Infrastructure as Code (Terraform, Ansible)',
      'Observability stack setup (logging, metrics, tracing)',
    ],
    deliverables: ['Pipeline configuration', 'IaC codebase', 'Runbooks', 'Observability dashboard'],
    highlights: [
      { value: '10x', label: 'Faster Deployments' },
      { value: '90%', label: 'Reduction in Manual Steps' },
      { value: '0', label: 'Production Incidents Post-Deploy' },
    ],
    process: [
      { step: '01', title: 'Pipeline Audit', desc: 'We review your current build, test, and deploy processes to identify bottlenecks, manual steps, and reliability risks.' },
      { step: '02', title: 'Pipeline Design', desc: 'A target-state CI/CD architecture is designed — including branching strategy, environment promotion gates, and security scanning steps.' },
      { step: '03', title: 'Implementation', desc: 'Pipelines are built in GitHub Actions, Jenkins, or GitLab CI with parallel test execution, artefact caching, and rollback support.' },
      { step: '04', title: 'GitOps & IaC Integration', desc: 'ArgoCD or Flux is set up for Kubernetes deployments with full GitOps workflow — every change tracked, reviewed, and auditable.' },
      { step: '05', title: 'Observability & Handover', desc: 'Logging, metrics, and tracing are wired up. Dashboards and alerting are configured before full handover and documentation.' },
    ],
  },
]
