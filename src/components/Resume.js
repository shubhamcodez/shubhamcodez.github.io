import React from 'react';
import { Link } from 'react-router-dom';

const workExperience = [
  {
    role: 'Post-Training & Evals',
    company: 'SpaceX',
    period: 'Nov 2025 – Present',
    current: true,
    bullets: [
      'Built evaluation pipelines for long-horizon financial reasoning, automated grading, failure analysis, model evaluation across complex quantitative finance workflows.',
      'Developed adversarial benchmarks and stress-testing frameworks to identify reasoning failures, distribution-shift weaknesses, and shallow pattern-matching behavior in post-trained models.',
      'Engineered automated evaluation and labeling infrastructure to improve dataset quality, standardize expert feedback, and reduce dataset creation time by 60%.',
    ],
  },
  {
    role: 'Software Engineer: Machine Learning',
    company: 'GoQuant',
    period: 'Sep 2024 – Sep 2025',
    bullets: [
      'Designed and deployed production ML systems for financial data, spanning data processing, model training, inference, evaluation, monitoring, and deployment across distributed compute infrastructure.',
      'Trained and scaled PyTorch deep-learning workloads across distributed GPU infrastructure, adding automated monitoring and drift detection that reduced pipeline failures and model-drift incidents by 50%.',
      'Built agentic ML workflows that orchestrated models, retrieval, tools, and structured execution to autonomously analyze structured and unstructured financial data.',
    ],
  },
  {
    role: 'AI Researcher',
    company: 'Artificial Intelligence Institute of South Carolina',
    period: 'Sep 2024 – Sep 2025',
    bullets: [
      <>
        Co-authored{' '}
        <Link to="/research/alignment-quality-index" className="resume-inline-link">
          Alignment Quality Index
        </Link>{' '}
        (EMNLP 2025), introducing latent-geometry diagnostics for detecting jailbreaks and
        behavioral drift beyond surface-level refusal metrics.
      </>,
      'Fine-tuned LLaMA and Qwen-2.5 using Supervised Fine-Tuning (SFT) and Direct Preference Optimization (DPO), implementing RLHF-style preference learning to improve alignment and response calibration.',
      'Designed and evaluated preference datasets to compare post-training behaviors, analyzing representation-space shifts using t-SNE/UMAP to detect alignment faking and latent divergence.',
    ],
  },
];

const projectExperience = [
  {
    name: 'Prometheus — Daily Assistant',
    href: 'https://drive.google.com/drive/folders/1avXwZVgUsZD8777Amsk32P3hQ08sXE4z?usp=sharing',
    bullets: [
      'Shipped a desktop agent that completes computer-use and coding tasks under a bounded context window by planning each request and executing it with desktop control, MCP plugins, and chunked long-term memory.',
      'Landed repository edits only after tests pass, for Python, JavaScript, Rust, and Go, by inspecting the repo, patching an isolated copy, and retrying when a critic rejects the change.',
      'Raised task success 20–35% across iterative runs by proposing a harness edit, rerunning the task, and keeping the edit only when that rerun improved the outcome.',
    ],
  },
  {
    name: 'Smol — Memory-Efficient Language Model',
    href: 'https://github.com/shubhamcodez/smol',
    bullets: [
      'Built a 204M parameter model with grouped-query attention, RoPE, RMSNorm, SwiGLU, KV caching, and Flash attention, designed for memory constrained consumer GPUs.',
      'Engineered gradient checkpointing, chunked vocabulary loss, tied embeddings, and memory-efficient attention to reduce training memory requirements and support context sequences of up to 4096 tokens.',
      'Developed an automated experimentation framework for architecture improvement, through a proposal to candidate promotion, and audit tooling for autonomous model research.',
    ],
  },
  {
    name: 'Finetuner — LLM Post-Training & Optimization Workbench',
    bullets: [
      'Designed a finetuning and inference workbench that runs 8 post-training methods, including SFT, DPO, GRPO, PPO, and reward models, on Hugging Face datasets by executing each method through TRL.',
      'Tracked metrics, checkpoints for every process in the finetuning, distillation, evaluation, analysis, and inference pipeline.',
    ],
  },
];

const educationList = [
  {
    school: 'New York University',
    degree: 'M.S. in Computer Engineering',
    coursework:
      'Machine Learning, Deep Learning, ML for Cybersecurity, Probability & Stochastic Processes, Quantitative Methods',
  },
  {
    school: 'Bharati Vidyapeeth University',
    degree: 'B.Tech in Computer Engineering',
  },
];

const skillGroups = [
  {
    category: 'Languages',
    items: 'Python, C++, SQL, Bash',
  },
  {
    category: 'ML / AI',
    items:
      'PyTorch, Transformers, Fine-Tuning (SFT, DPO, GRPO), RLHF, Knowledge Distillation, Model Evaluation',
  },
  {
    category: 'LLM / Agent Systems',
    items:
      'Agent Engineering, Tool Calling, MCP, Context Engineering, RAG, LangGraph, LangChain, Hugging Face, TRL, Evals',
  },
  {
    category: 'Infrastructure',
    items: 'FastAPI, AWS, Docker, Kubernetes, Vector Databases',
  },
];

const ContactLinks = () => (
  <div className="resume-contact-row">
    <span>Mountain View, CA</span>
    <span className="resume-sep" aria-hidden="true">·</span>
    <a href="mailto:shubham.singh@nyu.edu">shubham.singh@nyu.edu</a>
    <span className="resume-sep" aria-hidden="true">·</span>
    <a
      href="https://www.github.com/shubhamcodez"
      target="_blank"
      rel="noopener noreferrer"
    >
      GitHub ↗
    </a>
    <span className="resume-sep" aria-hidden="true">·</span>
    <a
      href="https://linkedin.com/in/therealshubham"
      target="_blank"
      rel="noopener noreferrer"
    >
      LinkedIn ↗
    </a>
    <span className="resume-sep" aria-hidden="true">·</span>
    <a
      href="https://scholar.google.com/citations?user=YTCnYh4AAAAJ&hl=en"
      target="_blank"
      rel="noopener noreferrer"
    >
      Google Scholar ↗
    </a>
  </div>
);

const Resume = () => {
  return (
    <div className="container resume-page">
      <header className="page-header resume-screen-header">
        <div className="resume-header-top">
          <div>
            <span className="page-kicker">Curriculum Vitae</span>
            <h1>Resume</h1>
          </div>
          <button
            type="button"
            onClick={() => window.print()}
            className="resume-print-btn"
          >
            Print / Save PDF
          </button>
        </div>
        <ContactLinks />
      </header>

      <article className="resume-sheet" aria-label="Shubham Singh Resume">
        <header className="resume-print-header">
          <h1 className="resume-name">Shubham Singh</h1>
          <ContactLinks />
        </header>

        {/* Work Experience */}
        <section className="resume-section" aria-labelledby="resume-work">
          <h2 id="resume-work" className="resume-section-title">
            <span className="resume-section-index">01</span>
            <span>Work Experience</span>
          </h2>

          <div className="resume-entries">
            {workExperience.map((job) => (
              <div key={`${job.company}-${job.role}`} className="resume-entry">
                <div className="resume-entry-head">
                  <h3 className="resume-entry-title">
                    <span className="resume-role">{job.role}</span>
                    <span className="resume-company-sep"> — </span>
                    <span className="resume-company">{job.company}</span>
                  </h3>
                  <span className={`resume-period${job.current ? ' is-current' : ''}`}>
                    {job.period}
                  </span>
                </div>
                <ul className="resume-bullets">
                  {job.bullets.map((bullet, idx) => (
                    <li key={idx}>{bullet}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Project Experience */}
        <section className="resume-section" aria-labelledby="resume-projects">
          <h2 id="resume-projects" className="resume-section-title">
            <span className="resume-section-index">02</span>
            <span>Project Experience</span>
          </h2>

          <div className="resume-entries">
            {projectExperience.map((proj) => (
              <div key={proj.name} className="resume-entry">
                <div className="resume-entry-head">
                  <h3 className="resume-entry-title">
                    {proj.href ? (
                      <a
                        href={proj.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="resume-project-link"
                      >
                        {proj.name} <span className="resume-ext-arrow" aria-hidden="true">↗</span>
                      </a>
                    ) : (
                      <span className="resume-role">{proj.name}</span>
                    )}
                  </h3>
                </div>
                <ul className="resume-bullets">
                  {proj.bullets.map((bullet, idx) => (
                    <li key={idx}>{bullet}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Education */}
        <section className="resume-section" aria-labelledby="resume-education">
          <h2 id="resume-education" className="resume-section-title">
            <span className="resume-section-index">03</span>
            <span>Education</span>
          </h2>

          <div className="resume-education-list">
            {educationList.map((edu) => (
              <div key={edu.school} className="resume-edu-item">
                <div className="resume-edu-line">
                  <span className="resume-school">{edu.school}</span>
                  <span className="resume-company-sep"> — </span>
                  <span className="resume-degree">{edu.degree}</span>
                </div>
                {edu.coursework && (
                  <p className="resume-coursework">
                    <span className="resume-coursework-label">Coursework:</span> {edu.coursework}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section className="resume-section" aria-labelledby="resume-skills">
          <h2 id="resume-skills" className="resume-section-title">
            <span className="resume-section-index">04</span>
            <span>Skills</span>
          </h2>

          <dl className="resume-skills-grid">
            {skillGroups.map((group) => (
              <div key={group.category} className="resume-skill-row">
                <dt className="resume-skill-cat">{group.category}</dt>
                <dd className="resume-skill-items">{group.items}</dd>
              </div>
            ))}
          </dl>
        </section>
      </article>
    </div>
  );
};

export default Resume;
