'use client';

import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpLeft, ExternalLink, Github, Search, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { projects, type ProjectCategory } from '@/lib/data';

const categories: ProjectCategory[] = ['All', 'Web', 'AI & Data', 'Automation', 'Systems', 'Game', 'Research'];
const categoryLabels: Record<ProjectCategory, string> = { All: 'همه', Web: 'توسعه وب', 'AI & Data': 'هوش مصنوعی و داده', Automation: 'اتوماسیون', Systems: 'سیستم‌ها', Game: 'گرافیک و بازی', Research: 'تحقیق و OSINT' };

function ProjectCard({ project, index }: { project: typeof projects[number]; index: number }) {
  const [expanded, setExpanded] = useState(false);
  return <motion.article className={`project-card project-card-${project.visual}`} layout initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: .97 }} transition={{ duration: .38, delay: index * .045 }}>
    <button className="project-image-link" aria-label={`نمایش جزئیات ${project.title}`} aria-expanded={expanded} onClick={() => setExpanded(!expanded)}><div className="project-art"><Image src={project.image} alt={`تصویر پروژه ${project.title}`} fill sizes="(max-width: 760px) 100vw, (max-width: 1050px) 50vw, 33vw" /></div><span className="project-open"><ArrowUpLeft size={20} /></span></button>
    <div className="project-meta"><span>{categoryLabels[project.category]}</span><span>{project.year}</span></div>
    <h3>{project.title}</h3><p>{project.description}</p>
    <div className="project-tags">{project.stack.map((tag) => <span key={tag}>{tag}</span>)}</div>
    {expanded && <div className="project-detail"><strong>درباره‌ی پروژه</strong><p>{project.detail}</p><div className="project-links">{project.repoUrl && <a href={project.repoUrl} target="_blank" rel="noreferrer"><Github size={15}/> مخزن GitHub <ExternalLink size={13}/></a>}{project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noreferrer"><ExternalLink size={15}/> مشاهده نسخه آنلاین</a>}</div></div>}
    <button className="project-detail-toggle" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>{expanded ? 'بستن جزئیات' : 'مشاهده جزئیات'} <ArrowUpLeft size={15}/></button>
  </motion.article>;
}

export function ProjectExplorer({ limit }: { limit?: number }) {
  const [category, setCategory] = useState<ProjectCategory>('All');
  const [query, setQuery] = useState('');
  const filtered = useMemo(() => projects.filter((project) => (category === 'All' || project.category === category) && `${project.title} ${project.description} ${project.stack.join(' ')}`.toLocaleLowerCase().includes(query.trim().toLocaleLowerCase())).slice(0, limit ?? projects.length), [category, limit, query]);
  return <div className="project-explorer">
    <div className="project-filters" role="group" aria-label="فیلتر نمونه‌کارها">{categories.map((item) => <button key={item} className={category === item ? 'selected' : ''} onClick={() => setCategory(item)}>{categoryLabels[item]}{category === item && <span className="filter-dot" />}</button>)}</div>
    <label className="project-search"><Search size={17}/><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="جست‌وجو در پروژه‌ها و فناوری‌ها..." aria-label="جست‌وجو در پروژه‌ها و فناوری‌ها"/>{query && <button type="button" onClick={() => setQuery('')} aria-label="پاک کردن جست‌وجو"><X size={16}/></button>}</label>
    <p className="project-results" aria-live="polite">نمایش {filtered.length.toLocaleString('fa-IR')} مورد</p><motion.div layout className="projects-grid"><AnimatePresence mode="popLayout">{filtered.map((project, index) => <ProjectCard key={project.id} project={project} index={index} />)}</AnimatePresence></motion.div>
    {filtered.length === 0 && <div className="empty-projects">در این دسته هنوز پروژه‌ای قرار نگرفته است.</div>}
  </div>;
}
