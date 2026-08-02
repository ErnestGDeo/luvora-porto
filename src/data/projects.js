// Add a new project by pushing another object here — Projects.vue and
// ProjectDetail.vue both read from this array, so nothing else needs to change.
//
// image: path under /public or a full URL (placeholder gradients are used until real images are added)
// size: 'lg' | 'md' | 'sm' — controls the grid footprint in the Projects section
// linkLabel / linkUrl: set linkUrl to null to hide the button on the detail page

export const projects = [
  {
    slug: 'ascend-web-platform',
    title: 'Ascend Web Platform',
    category: 'Digitalization & Technology',
    size: 'lg',
    featured: true,
    image: null,
    excerpt: 'A full digital rebuild for a fintech client — website, application, and AI layer in one system.',
    objective:
      'Ascend needed to replace a legacy site that no longer reflected their growth or their client base. The goal was a platform that could scale with the business and reduce manual support work.',
    services: ['Website Development', 'Web Application Development', 'AI Integration'],
    result:
      'Launched a unified platform that cut onboarding time by half and introduced an AI assistant that now handles a majority of first-line client questions.',
    linkLabel: 'View Live Website',
    linkUrl: null,
  },
  {
    slug: 'meridian-residence',
    title: 'Meridian Residence',
    category: 'Spatial & Visual Design',
    size: 'md',
    featured: false,
    image: null,
    excerpt: 'Interior concept and 3D visualization for a private residence in the hills.',
    objective:
      'Translate the owners\' brief — warm minimalism, natural materials, quiet luxury — into a full interior concept before a single wall was built.',
    services: ['Interior Design', '3D Visualization'],
    result:
      'Photoreal renders gave the client full confidence to proceed to construction with zero major design revisions.',
    linkLabel: 'View Case Study',
    linkUrl: null,
  },
  {
    slug: 'nocturne-ai-suite',
    title: 'Nocturne AI Suite',
    category: 'Digitalization & Technology',
    size: 'sm',
    featured: false,
    image: null,
    excerpt: 'AI configuration and internal tooling for a creative operations team.',
    objective:
      'Reduce the hours a small ops team spent on repetitive content tagging and reporting each week.',
    services: ['AI Configuration & Integration', 'Digital Solutions'],
    result: 'Freed up roughly 12 hours per week across the team within the first month of launch.',
    linkLabel: 'View Prototype',
    linkUrl: null,
  },
  {
    slug: 'aurelia-pavilion',
    title: 'Aurelia Pavilion',
    category: 'Spatial & Visual Design',
    size: 'lg',
    featured: true,
    image: null,
    excerpt: '3D architectural visualization for a boutique hospitality pavilion.',
    objective:
      'Produce investor-ready visuals for a hospitality concept still in the design phase, ahead of any physical build.',
    services: ['3D Design', 'Spatial Visualization'],
    result: 'Visuals were used directly in the funding round that greenlit the project.',
    linkLabel: 'View Project',
    linkUrl: null,
  },
  {
    slug: 'wilder-social-campaign',
    title: 'Wilder Social Campaign',
    category: 'Social Media & Content',
    size: 'md',
    featured: false,
    image: null,
    excerpt: 'A content strategy and production run across Instagram and TikTok.',
    objective:
      'Build a consistent, recognizable presence for a lifestyle brand entering a crowded category.',
    services: ['Content Strategy', 'Instagram Content', 'TikTok Content'],
    result: 'Grew combined following past 40K within the campaign\'s first quarter.',
    linkLabel: 'View Project',
    linkUrl: null,
  },
  {
    slug: 'halcyon-brand-app',
    title: 'Halcyon Brand App',
    category: 'Digitalization & Technology',
    size: 'sm',
    featured: false,
    image: null,
    excerpt: 'A mobile-first web app for a luxury retail brand\'s loyalty program.',
    objective: 'Give a retail brand a mobile experience worthy of its in-store presence.',
    services: ['Web Application Development'],
    result: 'Loyalty sign-ups exceeded target by 3x in the first two months.',
    linkLabel: 'View Live Website',
    linkUrl: null,
  },
]

export function getProjectBySlug(slug) {
  return projects.find((p) => p.slug === slug)
}
