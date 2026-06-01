import { FlaskConical, GraduationCap, Database, BarChart3, GitBranch, Eye, Activity, Shield, Users, BookOpen, Award, TrendingUp, MessageSquare } from 'lucide-react'
import type { ElementType } from 'react'

export interface ProductFeature {
  icon: ElementType
  title: string
  desc: string
}

export interface ProductStep {
  step: string
  title: string
  desc: string
}

export interface PricingTier {
  name: string
  price: string
  period: string
  desc: string
  features: string[]
  highlighted: boolean
  cta: string
}

export interface ProductStat {
  value: string
  label: string
}

export interface ProductData {
  slug: string
  name: string
  tagline: string
  description: string
  longDescription: string
  badge: string
  icon: ElementType
  gradient: string
  accentColor: string
  textColor: string
  borderColor: string
  glow: string
  logo: string
  heroImage: string
  stats: ProductStat[]
  features: ProductFeature[]
  howItWorks: ProductStep[]
  integrations: string[]
  pricing: PricingTier[]
}

export const products: ProductData[] = [
  {
    slug: 'assertone',
    name: 'AssertOne',
    tagline: 'Trust Your Data. Automate Your Validation.',
    description: 'End-to-end ETL test automation and data validation platform — assert schemas, reconcile row counts, and catch data quality issues before they reach production.',
    longDescription:
      'AssertOne is purpose-built for data engineering teams that demand trustworthy pipelines. It connects directly to your source and target systems, runs automated assertions on row counts, nulls, schemas, transformations, and business rules — then surfaces failures with drill-down lineage so you know exactly where data broke. From Informatica to dbt to Spark, AssertOne integrates with your existing stack in minutes and scales to billions of rows.',
    badge: 'Data Quality',
    icon: FlaskConical,
    gradient: 'from-brand-cyan to-blue-600',
    accentColor: 'brand-cyan',
    textColor: 'text-cyan-400',
    borderColor: 'border-cyan-500/30',
    glow: 'rgba(6,182,212,0.12)',
    logo: '/images/products/assertone-logo.png',
    heroImage: '/images/products/assertone-hero.svg',
    stats: [
      { value: '1B+', label: 'Rows Validated Daily' },
      { value: '99.9%', label: 'Pipeline Accuracy' },
      { value: '75%', label: 'Faster Root Cause' },
      { value: '80+', label: 'Data Source Connectors' },
    ],
    features: [
      {
        icon: Database,
        title: 'Schema & Structure Validation',
        desc: 'Detect column additions, type changes, nullable drift, and missing keys between source and target automatically on every pipeline run.',
      },
      {
        icon: BarChart3,
        title: 'Row Count & Data Reconciliation',
        desc: 'Automated diff across source and target with configurable tolerance thresholds. Drill down to the exact mismatched rows in seconds.',
      },
      {
        icon: GitBranch,
        title: 'Transformation Rule Testing',
        desc: 'Write assertion rules in SQL or YAML and AssertOne executes them end-to-end — covering business logic, aggregations, and derived fields.',
      },
      {
        icon: Activity,
        title: 'Data Drift Detection',
        desc: 'ML-based profiling monitors value distributions, null rates, and cardinality. Flags statistical anomalies in real time before consumers are impacted.',
      },
      {
        icon: Shield,
        title: 'Pipeline Regression Testing',
        desc: 'A regression suite runs on every pipeline deployment. Catch breaking changes before they propagate downstream to dashboards and reports.',
      },
      {
        icon: Eye,
        title: 'Lineage & Audit Trail',
        desc: 'Full column-level data lineage with change history. Compliance-ready audit logs show who changed what, when, and which pipelines were affected.',
      },
    ],
    howItWorks: [
      { step: '01', title: 'Connect Your Data Sources', desc: 'Point AssertOne at your source and target systems — Snowflake, Redshift, BigQuery, Oracle, SQL Server, S3, and more. Zero-config connectors get you running in minutes.' },
      { step: '02', title: 'Define Assertions', desc: 'Write validation rules as SQL, YAML, or point-and-click. Cover row counts, nulls, referential integrity, business logic, and transformation accuracy.' },
      { step: '03', title: 'Run in Your Pipeline', desc: 'Integrate with Informatica, dbt, AWS Glue, Airflow, or any orchestrator. Assertions fire automatically on every pipeline execution — blocking bad data at the gate.' },
      { step: '04', title: 'Investigate & Fix', desc: 'Drill into failures with column-level diff, data lineage, and AI-assisted root-cause suggestions. Fix issues fast and track resolution history.' },
    ],
    integrations: ['Snowflake', 'BigQuery', 'Redshift', 'dbt', 'Informatica', 'AWS Glue', 'Apache Spark', 'Databricks', 'Oracle', 'SQL Server', 'PostgreSQL', 'Airflow', 'Talend', 'Slack', 'Jira'],
    pricing: [
      {
        name: 'Starter',
        price: 'Free',
        period: 'forever',
        desc: 'For individual data engineers exploring automated validation.',
        features: ['Up to 3 pipelines', '100M rows/mo', 'Schema & null checks', 'dbt + SQL rule authoring', 'Email support'],
        highlighted: false,
        cta: 'Get Started Free',
      },
      {
        name: 'Pro',
        price: '$99',
        period: 'per month',
        desc: 'For data engineering teams running production pipelines.',
        features: ['Unlimited pipelines', '10B rows/mo', 'Full reconciliation & drift detection', 'All connector integrations', 'Pipeline regression suite', 'Column-level lineage', 'Slack & Teams alerts', 'Priority support'],
        highlighted: true,
        cta: 'Start Free Trial',
      },
      {
        name: 'Enterprise',
        price: 'Custom',
        period: 'contact us',
        desc: 'For large organisations with complex data estates.',
        features: ['Unlimited rows', 'On-premise deployment', 'SSO & SAML', 'Dedicated data quality engineer', 'Custom SLA & uptime', 'Private model fine-tuning', 'Custom connectors', '24/7 support'],
        highlighted: false,
        cta: 'Contact Sales',
      },
    ],
  },
  {
    slug: 'acadedge',
    name: 'Acadedge',
    tagline: 'Your Gateway to Academic Excellence.',
    description: 'Expert-led preparation for JEE, NEET & OUAT entrance exams. Join thousands of successful students who achieved their dreams with us.',
    longDescription:
      "Acadedge is India's premier exam preparation platform for JEE, NEET, and OUAT aspirants. Learn from top-ranked educators through live daily classes and 500+ recorded video lectures. Benchmark yourself with weekly scholarship tests every Sunday, sharpen exam-day skills with full-length mock tests, and follow in the footsteps of our toppers who have scored 690+ in NEET and 99.5 percentile in JEE.",
    badge: 'Exam Prep',
    icon: GraduationCap,
    gradient: 'from-brand-purple to-brand-pink',
    accentColor: 'brand-purple',
    textColor: 'text-purple-400',
    borderColor: 'border-purple-500/30',
    glow: 'rgba(139,92,246,0.12)',
    logo: '/images/products/acadedge-logo.webp',
    heroImage: '/images/products/acadedge-hero.svg',
    stats: [
      { value: '10K+', label: 'Students Enrolled' },
      { value: '95%', label: 'Success Rate' },
      { value: '500+', label: 'Video Lectures' },
      { value: '3', label: 'Exams Covered' },
    ],
    features: [
      {
        icon: MessageSquare,
        title: 'Live Classes by Top Educators',
        desc: 'Attend daily live sessions for JEE, NEET & OUAT with top-ranked educators. Ask questions, get instant clarifications, and never miss a concept.',
      },
      {
        icon: BookOpen,
        title: '500+ Video Lecture Library',
        desc: 'Access an ever-growing library of recorded lessons across Physics, Chemistry, Biology, and Mathematics — watch anytime, anywhere.',
      },
      {
        icon: Award,
        title: 'Weekly Scholarship Tests',
        desc: 'Every Sunday, compete in scholarship assessments to earn fee waivers and cash rewards while benchmarking yourself against thousands of peers.',
      },
      {
        icon: BarChart3,
        title: 'Full-Length Mock Tests',
        desc: 'Simulate real exam conditions with chapter-wise and full syllabus mock tests designed to mirror the exact JEE, NEET & OUAT paper pattern.',
      },
      {
        icon: Users,
        title: 'Topper Strategies & Guidance',
        desc: 'Learn from students who scored 690+ in NEET 2024 and 99.5 percentile in JEE. Access their study plans, notes, and strategy sessions.',
      },
      {
        icon: TrendingUp,
        title: 'Personalised Progress Tracking',
        desc: 'Detailed performance reports highlight your strengths and weak chapters. Get faculty guidance targeted at exactly where you need to improve.',
      },
    ],
    howItWorks: [
      { step: '01', title: 'Choose Your Exam', desc: 'Select from JEE Mains, JEE Advanced, NEET UG, or OUAT preparation. Pick your target year and enrol in the right batch instantly.' },
      { step: '02', title: 'Attend Live Classes', desc: 'Participate in daily live sessions with top-ranked educators. All classes are recorded so you can revisit any lesson at your own pace.' },
      { step: '03', title: 'Practice & Assess', desc: 'Take chapter tests, weekly scholarship tests, and full mock exams. Each test gives instant feedback with detailed solution walkthroughs.' },
      { step: '04', title: 'Track & Improve', desc: 'Review your score reports, identify weak areas, and receive personalised guidance from faculty to maximise your rank on exam day.' },
    ],
    integrations: ['JEE Mains', 'JEE Advanced', 'NEET UG', 'OUAT', 'Live Classes', 'Scholarship Tests', 'Mock Tests', 'Video Lectures', 'Study Material', 'Previous Year Papers'],
    pricing: [
      {
        name: 'Free Trial',
        price: 'Free',
        period: '7 days',
        desc: 'Explore Acadedge before you commit.',
        features: ['5 live class recordings', '20 video lectures', '1 chapter mock test', 'Basic performance report', 'Email support'],
        highlighted: false,
        cta: 'Start Free',
      },
      {
        name: 'Annual Plan',
        price: '₹4,999',
        period: 'per year',
        desc: 'Everything you need to crack your exam.',
        features: ['All live classes (full year)', 'Complete 500+ video library', 'Unlimited mock tests', 'Weekly scholarship tests', 'Detailed score analytics', 'Faculty doubt sessions', 'Study material & notes', 'Priority support'],
        highlighted: true,
        cta: 'Enrol Now',
      },
      {
        name: 'Mentorship',
        price: '₹9,999',
        period: 'per year',
        desc: 'Personalised coaching for serious aspirants.',
        features: ['Everything in Annual Plan', 'One-on-one faculty mentorship', 'Custom study schedule', 'Personal doubt clearing', 'Topper strategy sessions', 'Parent progress reports', 'Scholarship test coaching', '24/7 support'],
        highlighted: false,
        cta: 'Contact Us',
      },
    ],
  },
]
