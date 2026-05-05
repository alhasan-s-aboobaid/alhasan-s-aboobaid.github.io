export interface Skill {
  name: string
  level?: number
}

export interface SkillCategory {
  id: string
  title: string
  icon: string
  description: string
  skills: Skill[]
}

export interface Project {
  id: string
  title: string
  description: string
  tags: string[]
  link: string
  linkLabel: string
  stars?: number
  type: 'professional' | 'opensource'
}

export interface Article {
  id: string
  title: string
  publisher: string
  date: string
  abstract: string
  link: string
}

export interface SocialLink {
  id: string
  label: string
  href: string
  icon: string
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'mobile',
    title: 'Mobile Development',
    icon: '📱',
    description: 'Native & cross-platform mobile apps for Android and iOS.',
    skills: [
      { name: 'Flutter' },
      { name: 'Dart' },
      { name: 'Android (Java)' },
      { name: 'Native SDK Integration' },
      { name: 'Localization' },
      { name: 'Push Notifications' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend & APIs',
    icon: '⚙️',
    description: 'Scalable backend services, REST APIs, and CI/CD pipelines.',
    skills: [
      { name: 'REST API' },
      { name: 'CI/CD' },
      { name: 'Docker' },
      { name: 'Event-Driven Automation' },
      { name: 'Graph-based Workflows' },
      { name: 'CMS Management' },
    ],
  },
  {
    id: 'ai',
    title: 'AI & Cloud',
    icon: '🤖',
    description: 'Intelligent search pipelines and cloud AI integrations.',
    skills: [
      { name: 'LangChain' },
      { name: 'Pinecone (Vector DB)' },
      { name: 'Semantic Search' },
      { name: 'Cloud AI Services' },
      { name: 'Jira REST API' },
      { name: 'Data Aggregation' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Practices',
    icon: '🛠️',
    description: 'Engineering practices, project management, and developer tooling.',
    skills: [
      { name: 'Jira' },
      { name: 'Git / GitHub' },
      { name: 'Event Tracking' },
      { name: 'Error Reporting' },
      { name: 'Remote Work' },
      { name: 'Agile Practices' },
    ],
  },
]

export const projects: Project[] = [
  {
    id: 'yaya',
    title: 'Yaya App',
    description:
      'A full-featured app by Maids.cc serving thousands of clients globally. Handles bookings, real-time updates, and multi-language support.',
    tags: ['Flutter', 'Dart', 'REST API', 'CMS'],
    link: 'https://play.google.com/store/apps/details?id=cc.maids.yaya_app',
    linkLabel: 'Play Store',
    type: 'professional',
  },
  {
    id: 'maids',
    title: 'Maids.cc Client App',
    description:
      'The main company app for Maids.cc — used by thousands of clients. Features dynamic CMS content, error reporting, event tracking, and CI/CD deployment.',
    tags: ['Flutter', 'Dart', 'CI/CD', 'Event Tracking'],
    link: 'https://play.google.com/store/apps/details?id=cc.maids.app',
    linkLabel: 'Play Store',
    type: 'professional',
  },
  {
    id: 'ababeel',
    title: 'Ababeel News',
    description:
      'Independent Iraqi news agency app delivering varied news content. Built with native Android for a seamless reading experience.',
    tags: ['Android', 'Java', 'News Feed'],
    link: 'https://play.google.com/store/apps/details?id=com.alhasanapps.abbabelnews',
    linkLabel: 'Play Store',
    type: 'professional',
  },
  {
    id: 'shamra',
    title: 'Shamra Search Engine',
    description:
      'Mobile application for the Shamra Arabic search engine — one of the first Arabic-focused search platforms. Developed during my early career at Shamra.',
    tags: ['Android', 'Java', 'Search'],
    link: '#',
    linkLabel: 'View Project',
    type: 'professional',
  },
  {
    id: 'flutter-zendesk',
    title: 'flutter_zendesk_example',
    description:
      'Demonstrates how to integrate the native Java Zendesk SDK into a Flutter application using platform channels.',
    tags: ['Flutter', 'Java', 'Zendesk SDK'],
    link: 'https://github.com/alhasan-s-aboobaid/flutter_zendesk_example',
    linkLabel: 'GitHub',
    stars: 1,
    type: 'opensource',
  },
  {
    id: 'animated-switcher',
    title: 'animated_switcher',
    description:
      'A Flutter widget demonstrating smooth animated transitions using the AnimatedSwitcher component with custom animation curves.',
    tags: ['Flutter', 'Dart', 'Animations'],
    link: 'https://github.com/alhasan-s-aboobaid/animated_switcher',
    linkLabel: 'GitHub',
    stars: 1,
    type: 'opensource',
  },
  {
    id: 'animated-bulb',
    title: 'animated_bulb',
    description:
      'Uses Draggable and AnimatedPositioned components to achieve a visually engaging animated light bulb effect.',
    tags: ['C++', 'Draggable', 'Animations'],
    link: 'https://github.com/alhasan-s-aboobaid/animated_bulb',
    linkLabel: 'GitHub',
    type: 'opensource',
  },
  {
    id: 'flutter-docker',
    title: 'flutter_docker',
    description:
      'Docker configuration for setting up a reproducible Flutter development environment, enabling consistent CI/CD builds.',
    tags: ['Docker', 'Flutter', 'CI/CD'],
    link: 'https://github.com/alhasan-s-aboobaid/flutter_docker',
    linkLabel: 'GitHub',
    type: 'opensource',
  },
  {
    id: 'agora-test',
    title: 'agora_test',
    description:
      'A proof-of-concept Flutter application testing real-time audio/video capabilities using the Agora SDK.',
    tags: ['Flutter', 'Dart', 'Agora SDK', 'Real-time'],
    link: 'https://github.com/alhasan-s-aboobaid/agora_test',
    linkLabel: 'GitHub',
    type: 'opensource',
  },
]

export const articles: Article[] = [
  {
    id: 'sdn-controllers',
    title: 'Performance Evaluation of Controllers in Software-Defined Networks',
    publisher: 'Tishreen University Journal of Engineering Sciences',
    date: 'October 2018',
    abstract:
      'Studied the performance of four SDN controllers — Floodlight, Beacon, Nox, and RYU — in terms of throughput, RTT, connection establishment time, and flow table entry latency. Results showed Beacon excelled when switch count matched core count, NOX achieved lowest RTT and flow entry time, and Floodlight was fastest for switch connection.',
    link: 'https://journal.tishreen.edu.sy/index.php/engscnc/article/view/9994/9549',
  },
  {
    id: 'data-compression',
    title: 'Data Compression Techniques',
    publisher: 'Shamra Academia',
    date: 'June 2014',
    abstract:
      'An academic overview of classical and modern data compression techniques, covering both lossless and lossy methods. Published during undergraduate studies at Tishreen University.',
    link: 'https://www.shamra.sy/academia/show/57aafcc213c07',
  },
]

export const socialLinks: SocialLink[] = [
  {
    id: 'github',
    label: 'GitHub',
    href: 'https://github.com/alhasan-s-aboobaid',
    icon: 'github',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: 'https://linkedin.com/in/alhasan-abo-obaid-602501124',
    icon: 'linkedin',
  },
  {
    id: 'cv',
    label: 'Download CV',
    href: 'https://docs.google.com/document/d/1pjxjvLrtUdBckzBMPtV_8n7b_c73cpBE69G_Luqxj8Y/edit?tab=t.0#heading=h.cxxkes25b26',
    icon: 'cv',
  },
]

export const navTabs = [
  { id: 'home', label: 'Home' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'articles', label: 'Articles' },
  { id: 'contact', label: 'Contact Me' },
]
