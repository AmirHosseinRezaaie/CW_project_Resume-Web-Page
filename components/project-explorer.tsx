'use client';

import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpLeft } from 'lucide-react';
import { useMemo, useState } from 'react';
import { projects, type ProjectCategory } from '@/lib/data';

const categories: ProjectCategory[] = ['All', 'Web', 'AI & Data', 'Automation', 'Research'];
const categoryLabels: Record<ProjectCategory, string> = { All: 'همه', Web: 'توسعه وب', 'AI & Data': 'هوش مصنوعی و داده', Automation: 'اتوماسیون', Research: 'تحقیق و OSINT' };

function ProjectArtwork({ visual, accent }: { visual: string; accent: string }) {
  return <div className={`project-art art-${visual}`} style={{ '--art-accent': accent } as React.CSSProperties} aria-hidden="true"><div className="art-grid" /><div className="art-orb" /><div className="art-window"><span /><span /><span /><div className="art-lines"><i /><i /><i /><i /></div><div className="art-chart"><b /><b /><b /><b /><b /><b /></div></div><div className="art-float">{visual === 'signal' ? '01 / INSIGHT' : visual === 'building' ? 'SYSTEM / 02' : 'LAB / 03'}</div></div>;
}

function ProjectCard({ project, index }: { project: typeof projects[number]; index: number }) {
  return <motion.article className="project-card" layout initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: .97 }} transition={{ duration: .38, delay: index * .045 }} whileHover={{ y: -7, rotateX: 1.5 }}>
    <Link href="/projects/" className="project-image-link" aria-label={`جزئیات ${project.title}`}><ProjectArtwork visual={project.visual} accent={project.accent} /><span className="project-open"><ArrowUpLeft size={20} /></span></Link>
    <div className="project-meta"><span>{categoryLabels[project.category]}</span><span>{project.year}</span></div>
    <h3>{project.title}</h3><p>{project.description}</p>
    <div className="project-tags">{project.stack.map((tag) => <span key={tag}>{tag}</span>)}</div>
  </motion.article>;
}

export function ProjectExplorer({ limit }: { limit?: number }) {
  const [category, setCategory] = useState<ProjectCategory>('All');
  const filtered = useMemo(() => projects.filter((project) => category === 'All' || project.category === category).slice(0, limit ?? projects.length), [category, limit]);
  return <div className="project-explorer">
    <div className="project-filters" role="group" aria-label="فیلتر نمونه‌کارها">{categories.map((item) => <button key={item} className={category === item ? 'selected' : ''} onClick={() => setCategory(item)}>{categoryLabels[item]}{category === item && <span className="filter-dot" />}</button>)}</div>
    <motion.div layout className="projects-grid"><AnimatePresence mode="popLayout">{filtered.map((project, index) => <ProjectCard key={project.id} project={project} index={index} />)}</AnimatePresence></motion.div>
    {filtered.length === 0 && <div className="empty-projects">در این دسته هنوز پروژه‌ای قرار نگرفته است.</div>}
  </div>;
}

