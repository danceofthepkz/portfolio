// All site copy lives here so components stay presentational.

export const profile = {
  name: 'Kangze Steven Peng',
  heading: "Hi, I'm Kangze (Steven) Peng.",
  subcopy:
    'I study Computer Science and Cognitive Science at Swarthmore College. Most of my projects are interactive simulations. I check whether they behave the way real people do, and I build tools that leave the decisions to the person using them.',
  // written by Kangze; [label](url) becomes a link
  advisors:
    'I work with [Prof. Sukrit Venkatagiri](https://www.sukritv.com/) and [Prof. Sauvik Das](https://sauvikdas.com/) on human-centered AI, security & privacy. My senior thesis, advised by [Prof. Joshua Goldwyn](https://www.swarthmore.edu/joshua-goldwyn), develops reinforcement-learning models of auditory decision-making using behavioral data from the [Geffen Lab](https://hosting.med.upenn.edu/hearing/) at the University of Pennsylvania.',
}

export const navLinks = [
  { label: 'Projects', href: '#projects' },
  { label: 'About', href: '#about' },
  { label: 'CV', href: 'Kangze_Steven_Peng_CV.pdf', external: true }, // file lives in public/
  { label: 'GitHub', href: 'https://github.com/danceofthepkz', external: true },
  {
    label: 'Google Scholar',
    href: 'https://scholar.google.com/citations?user=DLZumXEAAAAJ',
    external: true,
  },
]

export const ACCENTS = {
  sage: '#4C7C6B',
  terracotta: '#D96B43',
  softindigo: '#4A6FA5',
  ink: '#262320',
}

export const projects = [
  {
    id: 'thesis',
    title: 'How Mice Learn to Categorize Sounds',
    tags: ['Behavioral Modeling', 'Senior Thesis', 'Swarthmore & UPenn'],
    summary:
      'I fit 18 reinforcement-learning models to 19 mice to tell reward learning apart from choice habits, and show why the model with the best 1-step fit fails when it is simulated forward.',
  },
  {
    id: 'audit',
    title: 'An Audit of Surrogate Models in LLM Social Simulations',
    tags: ['AI Auditing', 'ICLR 2027 Blogposts (Under Review)', 'Independent'],
    summary:
      'An audit of surrogate models in LLM social simulations. They miss counterfactual wording effects and heterogeneity even when their average KL regret looks solid.',
  },
  {
    id: 'scampilot',
    title: 'ScamPilot: A Scam Simulation Where You Advise the Target',
    tags: ['Interactive Simulation', 'CHI 2026 (2nd Author)', 'Swarthmore'],
    summary:
      'An LLM scam simulation where people practice by advising the target. What they learn transfers to real chats without more false alarms.',
  },
  {
    id: 'promptsafe',
    title: 'PromptSafe: A Privacy & Misuse Audit for End-User Developers',
    tags: ['Multi-Agent Voice UI', 'Lead Author (In Prep)', 'Swarthmore & CMU'],
    summary:
      'Developers describe an app idea out loud, and a multi-agent system turns it into a live Data-Flow Map so they can weigh privacy and misuse risks before coding.',
  },
  {
    id: 'eviction',
    title: 'A Calculator to Understand How Much Eviction Costs',
    tags: ['Civic Tech & Policy Design', 'Princeton Eviction Lab'],
    summary:
      'With Dr. Carl Gershenson, I audited estimates of the public cost of eviction and built an annotated React calculator where you can see and edit every contested assumption.',
  },
]
