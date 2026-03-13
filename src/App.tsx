export default function HafizMattiPortfolio() {
  const skills = [
    "Network Security",
    "Cloud Networking",
    "AWS",
    "Palo Alto Networks",
    "Prisma Access",
    "GlobalProtect",
    "BGP / OSPF / TCP/IP",
    "Python Automation",
    "Ansible / Terraform",
    "Incident Response",
    "AI Infrastructure Networking",
    "Technical Leadership",
  ];

  const certifications = [
    "Cisco Certified Network Professional (CCNP – ENCOR)",
    "Cisco Certified Network Associate (CCNA – Routing & Switching)",
    "AWS Certified Solutions Architect – Associate",
    "AWS Certified Advanced Networking – Specialty",
    "Palo Alto Networks Certified Network Security Engineer (PCNSE – EDU210 & EDU330)",
    "Fortinet Network Security Expert (NSE 1–3)",
  ];

  const experience = [
    {
      role: "Senior Network Designated Engineer – Focused Services",
      company: "Palo Alto Networks",
      period: "Aug 2021 – Jan 2026",
      points: [
        "Architected and deployed multi-vendor routing and switching solutions leveraging BGP, OSPF, MPLS, and VXLAN to ensure resilient connectivity.",
        "Led troubleshooting efforts across network hardware, routing protocols, and physical connectivity layers, resolving complex performance and reliability issues.",
        "Engineered and optimized high-availability enterprise network infrastructure spanning data centers, hybrid cloud, and corporate environments.",
      ],
    },
    {
      role: "Technology Specialist – Network Engineering",
      company: "PNC Financial Services",
      period: "Feb 2021 – Jun 2021",
      points: [
        "Designed and supported highly available enterprise network infrastructure across financial services environments.",
        "Implemented network automation initiatives using infrastructure tools to improve operational efficiency.",
        "Supported AWS cloud networking services including VPC, routing, and network security controls.",
      ],
    },
    {
      role: "Network Engineering Intern",
      company: "Dell EMC",
      period: "May 2019 – Aug 2019",
      points: [
        "Participated in enterprise data center network design and troubleshooting initiatives.",
        "Supported routing, redundancy, and infrastructure optimization projects for large-scale environments.",
        "Contributed to network reliability improvements and operational process optimization.",
      ],
    },
    {
      role: "Network Engineer",
      company: "Backbone Connectivity Network Nigeria Limited",
      period: "Apr 2016 – Jul 2018",
      points: [
        "Managed backbone network infrastructure supporting ISP and enterprise connectivity.",
        "Configured and optimized BGP routing to ensure stable internet connectivity and efficient traffic routing.",
        "Improved network uptime through redundancy planning, monitoring, and proactive fault isolation.",
      ],
    },
    {
      role: "Network Engineer",
      company: "Newgate Medical Services Limited",
      period: "Apr 2014 – Apr 2016",
      points: [
        "Designed and maintained enterprise LAN/WAN infrastructure supporting hospital operations.",
        "Implemented secure network connectivity across multiple clinical locations and medical systems.",
        "Improved system reliability through network monitoring, troubleshooting, and infrastructure upgrades.",
      ],
    },
  ];

  const achievements = [
  "Secured enterprise environments for global organizations across North America",
  "Published research in AI & Cybersecurity with 122 citations",
  "Recognized with O-1A and EB-1A immigration categories for extraordinary ability",
  "Judge and advisor for Technovation Girls global innovation program",
];

const publications = [
  {
    title: "Adversarial Sampling for Fairness Testing in Deep Neural Network",
    venue: "International Journal of Advanced Computer Science and Applications (IJACSA)",
    year: "2023",
  },
  {
    title: "Towards an in-depth evaluation of the performance, suitability and plausibility of few-shot meta transfer learning on an unknown out-of-distribution cyber-attack detection",
    venue: "International Symposium on Networks, Computers and Communications (ISNCC)",
    year: "2024",
  },
  {
    title: "An in-depth investigation into the performance of state-of-the-art zero-shot, single-shot, and few-shot learning approaches on an out-of-distribution zero-day malware attack Detection",
    venue: "International Symposium on Networks, Computers and Communications (ISNCC)",
    year: "2024",
  },
];

const memberships = ["IEEE", "NSPE", "TSPE", "ISSA"];

const projects = [
    {
      title: "Secure Access & GlobalProtect Optimization",
      description:
        "Improved user connectivity, stability, and troubleshooting outcomes across remote access environments for multinational customers.",
    },
    {
      title: "Cloud & Network Automation",
      description:
        "Applied Python, Ansible, and Terraform concepts to automate network tasks and build more scalable operational workflows.",
    },
    {
      title: "AI Networking & Infrastructure Direction",
      description:
        "Exploring the intersection of cloud networking, security, automation, and AI infrastructure to build future-ready systems.",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <section className="border-b border-white/10 bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div>
              <p className="mb-4 inline-block rounded-full border border-blue-400/30 bg-blue-500/10 px-4 py-1 text-sm text-blue-200">
                Network Security Engineer • Cloud Networking • Automation
              </p>
              <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">Hafiz Matti</h1>
              <p className="mt-3 text-xl font-semibold text-blue-300">Designing Secure, Intelligent, and Scalable Network Infrastructure for the AI Era</p>
              <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-300">
                I design, secure, and optimize modern network infrastructures across enterprise,
                cloud, and remote access environments. My work sits at the intersection of
                network security, cloud architecture, automation, and AI-driven infrastructure.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="/resume.pdf"
                  className="rounded-2xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-900/40 transition hover:scale-[1.02]"
                >
                  Download Resume
                </a>
                <a
                  href="https://www.linkedin.com/in/hafizmatti/"
                  target="_blank"
                  className="rounded-2xl border border-white/15 px-6 py-3 text-sm font-semibold text-slate-200 transition hover:bg-white/5"
                >
                  LinkedIn
                </a>
                <a
                  href="mailto:abdulhafizmatti2001@gmail.com"
                  className="rounded-2xl border border-blue-400/40 px-6 py-3 text-sm font-semibold text-blue-200 transition hover:bg-blue-500/10"
                >
                  Email Me
                </a>
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-8 shadow-2xl backdrop-blur">
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="rounded-2xl bg-slate-900/80 p-5">
                  <p className="text-sm text-slate-400">Current Focus</p>
                  <p className="mt-2 text-lg font-semibold">Network Development • Cloud Networking • AI Networking</p>
                </div>
                <div className="rounded-2xl bg-slate-900/80 p-5">
                  <p className="text-sm text-slate-400">Core Technologies</p>
                  <p className="mt-2 text-lg font-semibold">BGP • OSPF • VXLAN • MPLS • AWS • Python • Terraform • Ansible</p>
                </div>
                <div className="rounded-2xl bg-slate-900/80 p-5">
                  <p className="text-sm text-slate-400">Industries</p>
                  <p className="mt-2 text-lg font-semibold">Enterprise, Financial Services, Cybersecurity</p>
                </div>
                <div className="rounded-2xl bg-slate-900/80 p-5">
                  <p className="text-sm text-slate-400">Brand Promise</p>
                  <p className="mt-2 text-lg font-semibold">Secure. Automate. Scale.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-300">About Me</p>
            <h2 className="mt-3 text-3xl font-bold">Building resilient, secure, and future-ready infrastructure</h2>
            <div className="mt-5 space-y-4 text-base leading-8 text-slate-300">
              <p>
                I am a Senior Network Security Engineer and cloud networking professional with over a decade of experience designing, securing, and optimizing large-scale network infrastructures across enterprise, cloud, and cybersecurity environments. I currently work with global organizations across North America helping secure critical infrastructure using technologies such as Palo Alto Networks Strata NGFW, Prisma Access, GlobalProtect, and advanced routing architectures.
              </p>
              <p>
                I am also an <strong>EB-1A Extraordinary Ability recipient and O-1A visa recipient</strong>, recognized for my professional contributions to the fields of <strong>cybersecurity, network engineering, and AI-driven infrastructure</strong>. My work spans enterprise network security, cloud networking, automation, and the emerging intersection of artificial intelligence and network architecture.
              </p>
              <p>
                Beyond industry engineering work, I actively contribute to the broader technology community through <strong>research publications in Artificial Intelligence and Cybersecurity</strong>, with my work receiving <strong>122 academic citations</strong>. My research interests focus on how machine learning and AI can be applied to improve threat detection, network resilience, and intelligent infrastructure operations.
              </p>
              <p>
                I am passionate about building resilient and secure digital systems, mentoring the next generation of engineers, and advancing the future of <strong>AI-powered networking, cloud security, and intelligent infrastructure automation</strong>.
              </p>
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-300">Core Strengths</p>
            <div className="mt-6 flex flex-wrap gap-3">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-blue-400/20 bg-blue-500/10 px-4 py-2 text-sm text-blue-100"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="experience" className="bg-white/[0.03] py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-300">Experience</p>
          <h2 className="mt-3 text-3xl font-bold">Professional Journey</h2>
          <div className="mt-10 space-y-6">
            {experience.map((item) => (
              <div key={item.role} className="rounded-3xl border border-white/10 bg-slate-900/70 p-8">
                <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                  <div>
                    <h3 className="text-xl font-semibold">{item.role}</h3>
                    <p className="text-slate-300">{item.company}</p>
                  </div>
                  <p className="text-sm text-slate-400">{item.period}</p>
                </div>
                <ul className="mt-5 space-y-3 text-slate-300">
                  {item.points.map((point) => (
                    <li key={point} className="flex gap-3">
                      <span className="mt-2 h-2 w-2 rounded-full bg-blue-400" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="projects" className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-300">Highlighted Work</p>
        <h2 className="mt-3 text-3xl font-bold">Projects & Focus Areas</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {projects.map((project) => (
            <div key={project.title} className="rounded-3xl border border-white/10 bg-white/5 p-7">
              <h3 className="text-xl font-semibold">{project.title}</h3>
              <p className="mt-4 leading-7 text-slate-300">{project.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-300">Key Achievements</p>
        <h2 className="mt-3 text-3xl font-bold">Impact Highlights</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {achievements.map((item) => (
            <div key={item} className="rounded-2xl border border-white/10 bg-white/5 p-5 text-slate-300">
              {item}
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white/[0.03] py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-300">Selected Publications</p>
          <h2 className="mt-3 text-3xl font-bold">Research Contributions</h2>
          <div className="mt-10 space-y-6">
            {publications.map((pub) => (
              <div key={pub.title} className="rounded-3xl border border-white/10 bg-slate-900/70 p-7">
                <h3 className="text-lg font-semibold">{pub.title}</h3>
                <p className="mt-2 text-slate-300">{pub.venue} • {pub.year}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-300">Professional Memberships</p>
        <h2 className="mt-3 text-3xl font-bold">Professional Affiliations</h2>
        <div className="mt-8 flex flex-wrap gap-4">
          {memberships.map((m) => (
            <span key={m} className="rounded-full border border-white/10 bg-white/5 px-5 py-2 text-slate-200">
              {m}
            </span>
          ))}
        </div>
      </section>

      <section id="credentials" className="bg-white/[0.03] py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-8">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-300">Education</p>
              <div className="mt-6 space-y-5">
                <div>
                  <h3 className="text-lg font-semibold">M.S. Computer Science</h3>
                  <p className="text-slate-300">Austin Peay State University</p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold">B.Sc. Electronics & Computer Engineering</h3>
                  <p className="text-slate-300">Lagos State University</p>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-8">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-300">Certifications</p>
              <div className="mt-6 flex flex-wrap gap-3">
                {certifications.map((cert) => (
                  <span key={cert} className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200">
                    {cert}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="rounded-[2rem] border border-blue-400/20 bg-gradient-to-r from-blue-950/80 to-slate-900 p-10">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-300">Contact</p>
          <h2 className="mt-3 text-3xl font-bold">Let’s connect</h2>
          <p className="mt-4 max-w-2xl leading-8 text-slate-300">
            I’m open to conversations around senior network engineering, cloud networking,
            network security, technical leadership, and infrastructure roles.
          </p>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <div className="rounded-2xl bg-white/5 p-5">
              <p className="text-sm text-slate-400">Email</p>
              <p className="mt-2 font-medium">abdulhafizmatti2001@gmail.com</p>
            </div>
            <div className="rounded-2xl bg-white/5 p-5">
              <p className="text-sm text-slate-400">LinkedIn</p>
              <p className="mt-2 font-medium">linkedin.com/in/hafizmatti</p>
            </div>
            <div className="rounded-2xl bg-white/5 p-5">
              <p className="text-sm text-slate-400">Location</p>
              <p className="mt-2 font-medium">Dallas, Texas, USA</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
