import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
} from 'lucide-react';
import {
  COMPANY_INFO,
  PortfolioProject,
  ProjectCategory,
  SHREE_BHAWANI_PROJECTS,
} from '../data/shreeBhawaniData';
import { FloorPlanPlate } from './FloorPlanPlates';
import { ResilientArchImage } from './ResilientArchImage';

interface ProjectsSectionProps {
  onNavigateToContact?: () => void;
  sectionId?: string;
  resetSignal?: number;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  onNavigateToContact,
  sectionId = 'section-projects',
  resetSignal = 0,
}) => {
  const projects = SHREE_BHAWANI_PROJECTS;

  const [categoryFilter, setCategoryFilter] = useState<'All' | ProjectCategory>('All');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [activeMediaIdx, setActiveMediaIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    if (resetSignal > 0) {
      setSelectedProjectId(null);
      setLightboxOpen(false);
    }
  }, [resetSignal]);

  const scrollToProjectsTop = () => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const selectedIndex = selectedProjectId
    ? projects.findIndex((p) => p.id === selectedProjectId)
    : -1;
  const selectedProject: PortfolioProject | null =
    selectedIndex >= 0 ? projects[selectedIndex] : null;

  const activeMedia = selectedProject
    ? selectedProject.media[activeMediaIdx] ?? selectedProject.media[0]
    : null;

  const openProject = (projectId: string) => {
    setSelectedProjectId(projectId);
    setActiveMediaIdx(0);
    setLightboxOpen(false);
    scrollToProjectsTop();
  };

  const handlePrevImage = () => {
    if (!selectedProject) return;
    setActiveMediaIdx((prev) => (prev === 0 ? selectedProject.media.length - 1 : prev - 1));
  };

  const handleNextImage = () => {
    if (!selectedProject) return;
    setActiveMediaIdx((prev) => (prev === selectedProject.media.length - 1 ? 0 : prev + 1));
  };

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && lightboxOpen) {
        setLightboxOpen(false);
      } else if (e.key === 'ArrowLeft') {
        setActiveMediaIdx((prev) => (prev === 0 ? selectedProject.media.length - 1 : prev - 1));
      } else if (e.key === 'ArrowRight') {
        setActiveMediaIdx((prev) => (prev === selectedProject.media.length - 1 ? 0 : prev + 1));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject, lightboxOpen]);

  // INDIVIDUAL FULL-PAGE PROJECT DETAIL VIEW (Two-Column Architectural Layout)
  if (selectedProject && activeMedia) {
    const prevProject = projects[(selectedIndex - 1 + projects.length) % projects.length];
    const nextProject = projects[(selectedIndex + 1) % projects.length];

    const detailRows: { label: string; value?: string }[] = [
      { label: 'Project Name', value: selectedProject.projectName },
      { label: 'Project Category', value: selectedProject.category },
      { label: 'Client / Owner Name', value: selectedProject.clientName },
      { label: 'Project Location', value: selectedProject.location },
      { label: 'Site Address / Area', value: selectedProject.siteAddress },
      { label: 'Plot Dimensions', value: selectedProject.plotDimensions },
      { label: 'Total Plot Area', value: selectedProject.totalPlotArea },
      { label: 'Built-up Area', value: selectedProject.builtUpArea },
      { label: 'Site Orientation', value: selectedProject.orientation },
      { label: 'Road Access', value: selectedProject.roadAccess },
      { label: 'Number of Floors', value: selectedProject.numberOfFloors },
      { label: 'Project Type', value: selectedProject.projectType },
      { label: 'Services Provided', value: selectedProject.servicesProvided },
    ].filter((row) => Boolean(row.value && row.value.trim().length > 0));

    return (
      <div className="py-20 md:py-28 bg-[#F3F0EA] text-[#1E1D1A]">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
          {/* Top Breadcrumb & Project Switcher Bar */}
          <div className="pb-6 border-b border-[#1E1D1A]/12 flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => {
                setSelectedProjectId(null);
                scrollToProjectsTop();
              }}
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium transition-colors cursor-pointer text-[#5A5349] hover:text-[#1E1D1A]"
            >
              <ArrowLeft className="w-4 h-4" /> Back to All 5 Projects
            </button>

            <div className="flex items-center gap-4">
              <span className="text-xs font-sb-mono text-[#5A5349] tabular-nums">
                Project {selectedProject.number} of 0{projects.length}
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => openProject(prevProject.id)}
                  className="px-3 py-1.5 text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap border-[#1E1D1A]/12 bg-[#FAF7F2] text-[#1E1D1A] hover:border-current"
                >
                  Prev Project
                </button>
                <button
                  type="button"
                  onClick={() => openProject(nextProject.id)}
                  className="px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap bg-[#9A5B2F] text-[#FAF6EE] hover:bg-[#1E1D1A] hover:text-white"
                >
                  Next Project
                </button>
              </div>
            </div>
          </div>

          {/* Project Title Lead */}
          <div className="mt-8 mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-sb-mono text-[#9A5B2F]">
                <span>Project {selectedProject.number}</span>
                <span aria-hidden="true">·</span>
                <span>{selectedProject.category}</span>
                <span aria-hidden="true">·</span>
                <span>{selectedProject.plotDimensions}</span>
                <span aria-hidden="true">·</span>
                <span>{selectedProject.location}</span>
              </div>
              <h2 className="mt-2 font-sb-display text-3xl sm:text-5xl font-bold tracking-tight text-[#1E1D1A]">
                {selectedProject.projectName}
              </h2>
            </div>
            {onNavigateToContact && (
              <button
                type="button"
                onClick={onNavigateToContact}
                className="self-start md:self-auto px-5 py-2.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap bg-[#9A5B2F] text-[#FAF6EE] hover:bg-[#1E1D1A] hover:text-white"
              >
                Enquire About Similar Project
              </button>
            )}
          </div>

          {/* TWO-COLUMN ARCHITECTURAL DETAIL LAYOUT */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* LEFT SIDE — PROJECT IMAGE VIEWER */}
            <div className="lg:col-span-7 lg:sticky lg:top-24 space-y-4">
              <div className="border border-[#1E1D1A]/12 bg-[#FAF7F2] p-3 sm:p-4">
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-neutral-950/5 group">
                  {activeMedia.mediaType === 'photo' && activeMedia.imageSrc ? (
                    <button
                      type="button"
                      onClick={() => setLightboxOpen(true)}
                      className="w-full h-full block cursor-zoom-in text-left"
                      aria-label={`Zoom ${activeMedia.label}`}
                    >
                      <ResilientArchImage
                        src={activeMedia.imageSrc}
                        alt={activeMedia.imageAlt ?? activeMedia.label}
                        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                        fallbackTitle={activeMedia.label}
                      />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setLightboxOpen(true)}
                      className="w-full h-full block cursor-zoom-in text-left"
                      aria-label={`Zoom ${activeMedia.label}`}
                    >
                      <FloorPlanPlate
                        planType={activeMedia.planType ?? 'p1-ground'}
                        title={activeMedia.label}
                        subtitle={activeMedia.planSubtitle ?? selectedProject.plotDimensions}
                        orientation={selectedProject.orientation}
                        darkMode={false}
                        accentHex={COMPANY_INFO.accentHex}
                      />
                    </button>
                  )}

                  <button
                    type="button"
                    aria-label="Previous project image"
                    onClick={handlePrevImage}
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/65 hover:bg-black/85 text-white flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next project image"
                    onClick={handleNextImage}
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/65 hover:bg-black/85 text-white flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>

                  <button
                    type="button"
                    aria-label="Open full screen image viewer"
                    onClick={() => setLightboxOpen(true)}
                    className="absolute top-3 right-3 px-3 py-1.5 bg-black/65 hover:bg-black/85 text-white text-[11px] font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Maximize2 className="w-3.5 h-3.5" /> Zoom
                  </button>
                </div>

                {/* Viewer Metadata & Counter Bar */}
                <div className="mt-3 pt-3 border-t border-[#1E1D1A]/12 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-[11px] font-sb-mono text-[#9A5B2F]">
                      {activeMedia.categoryLabel}
                    </p>
                    <p className="text-sm font-semibold text-[#1E1D1A]">{activeMedia.label}</p>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="text-xs font-sb-mono text-[#5A5349] tabular-nums">
                      {activeMediaIdx + 1} / {selectedProject.media.length}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={handlePrevImage}
                        className="px-3 py-1.5 text-xs font-medium border transition-colors cursor-pointer border-[#1E1D1A]/12 text-[#1E1D1A] hover:border-current"
                      >
                        Previous
                      </button>
                      <button
                        type="button"
                        onClick={handleNextImage}
                        className="px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer bg-[#9A5B2F] text-[#FAF6EE] hover:bg-[#1E1D1A] hover:text-white"
                      >
                        Next
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Thumbnail Navigation Strip */}
              <div className="grid grid-cols-4 sm:grid-cols-5 gap-2">
                {selectedProject.media.map((item, idx) => {
                  const active = idx === activeMediaIdx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveMediaIdx(idx)}
                      title={`${item.categoryLabel}: ${item.label}`}
                      className={`relative aspect-[4/3] overflow-hidden border-2 transition-all cursor-pointer text-left ${
                        active
                          ? 'border-current opacity-100 scale-[1.02]'
                          : 'border-[#1E1D1A]/12 opacity-65 hover:opacity-100'
                      }`}
                    >
                      {item.mediaType === 'photo' && item.imageSrc ? (
                        <ResilientArchImage
                          src={item.imageSrc}
                          alt={item.label}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center p-1 text-center bg-[#E6E0D5]">
                          <span className="text-[9px] font-bold leading-tight font-sb-mono text-[#9A5B2F]">
                            {item.categoryLabel.includes('Ground')
                              ? 'GF PLAN'
                              : item.categoryLabel.includes('First')
                                ? '1F PLAN'
                                : item.categoryLabel.includes('Second')
                                  ? '2F PLAN'
                                  : item.categoryLabel.includes('Upper')
                                    ? 'UPPER'
                                    : '3D VIEW'}
                          </span>
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* RIGHT SIDE — DETAILED PROJECT INFORMATION */}
            <div className="lg:col-span-5 border border-[#1E1D1A]/12 bg-[#FAF7F2] p-6 sm:p-8 space-y-6">
              <div className="pb-4 border-b border-[#1E1D1A]/12">
                <p className="text-xs font-sb-mono text-[#9A5B2F]">
                  Architectural Project Specifications
                </p>
                <h2 className="mt-1 font-sb-display text-2xl font-semibold text-[#1E1D1A]">
                  {selectedProject.projectName}
                </h2>
              </div>

              <dl className="divide-y divide-[#1E1D1A]/12 text-sm">
                {detailRows.map((row) => (
                  <div key={row.label} className="py-3 grid grid-cols-12 gap-3">
                    <dt className="col-span-5 text-xs font-sb-mono text-[#5A5349]">{row.label}</dt>
                    <dd className="col-span-7 font-medium tabular-nums text-[#1E1D1A]">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>

              {selectedProject.designAndPlanningDetails && (
                <div className="pt-4 border-t border-[#1E1D1A]/12">
                  <p className="text-xs font-sb-mono text-[#9A5B2F] mb-2">
                    Design &amp; Planning Details
                  </p>
                  <p className="text-sm leading-relaxed text-[#5A5349]">
                    {selectedProject.designAndPlanningDetails}
                  </p>
                </div>
              )}

              {selectedProject.description && (
                <div className="pt-4 border-t border-[#1E1D1A]/12">
                  <p className="text-xs font-sb-mono text-[#9A5B2F] mb-2">Project Description</p>
                  <p className="text-sm leading-relaxed text-[#5A5349]">
                    {selectedProject.description}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* CONTINUOUS PORTFOLIO PROGRESSION */}
          <div className="mt-16 pt-12 border-t border-[#1E1D1A]/12">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-xs font-sb-mono text-[#9A5B2F]">Continue Exploring Portfolio</p>
                <h2 className="mt-1.5 font-sb-display text-2xl sm:text-3xl font-bold text-[#1E1D1A]">
                  Next Projects in Our Archive
                </h2>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => openProject(prevProject.id)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold border cursor-pointer border-[#1E1D1A]/12 bg-[#FAF7F2] text-[#1E1D1A] hover:border-current"
                >
                  <ArrowLeft className="w-3.5 h-3.5" /> {prevProject.number}.{' '}
                  {prevProject.projectName}
                </button>
                <button
                  type="button"
                  onClick={() => openProject(nextProject.id)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold cursor-pointer bg-[#9A5B2F] text-[#FAF6EE] hover:bg-[#1E1D1A] hover:text-white"
                >
                  {nextProject.number}. {nextProject.projectName}{' '}
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {projects
                .filter((p) => p.id !== selectedProject.id)
                .map((proj) => (
                  <button
                    key={proj.id}
                    type="button"
                    onClick={() => openProject(proj.id)}
                    className="group text-left border transition-colors cursor-pointer flex flex-col bg-[#FAF7F2] border-[#1E1D1A]/12 hover:border-current"
                  >
                    <div className="aspect-[16/10] w-full overflow-hidden bg-neutral-900">
                      <ResilientArchImage
                        src={proj.coverImage}
                        alt={proj.coverAlt}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                    </div>
                    <div className="p-4 flex-1 flex flex-col justify-between gap-2">
                      <div>
                        <p className="text-[11px] font-sb-mono text-[#5A5349]">
                          {proj.number} · {proj.category} · {proj.plotDimensions}
                        </p>
                        <h3 className="mt-1 font-sb-display text-lg font-semibold text-[#1E1D1A]">
                          {proj.projectName}
                        </h3>
                      </div>
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-[#9A5B2F]">
                        View Project <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </button>
                ))}
            </div>
          </div>
        </div>

        {/* FULL-SCREEN LIGHTBOX FOR PROJECT IMAGES & FLOOR PLANS */}
        {lightboxOpen && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={activeMedia.label}
            className="fixed inset-0 z-[80] bg-black/92 backdrop-blur-md flex flex-col justify-between p-4 sm:p-8"
            onClick={() => setLightboxOpen(false)}
          >
            <div
              className="flex items-center justify-between text-white max-w-6xl w-full mx-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div>
                <p className="text-xs font-sb-mono text-white/70">
                  {selectedProject.projectName} · {activeMedia.categoryLabel} · {activeMediaIdx + 1}{' '}
                  / {selectedProject.media.length}
                </p>
                <p className="text-base sm:text-lg font-semibold">{activeMedia.label}</p>
              </div>
              <button
                type="button"
                aria-label="Close full screen viewer"
                onClick={() => setLightboxOpen(false)}
                className="p-2.5 text-white/80 hover:text-white cursor-pointer"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div
              className="relative flex-1 flex items-center justify-center my-4 max-w-6xl w-full mx-auto min-h-0"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                aria-label="Previous image"
                onClick={handlePrevImage}
                className="absolute left-0 sm:left-2 z-10 w-11 h-11 bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              <div className="w-full h-full max-h-[76vh] flex items-center justify-center px-12 sm:px-16">
                {activeMedia.mediaType === 'photo' && activeMedia.imageSrc ? (
                  <img
                    src={activeMedia.imageSrc}
                    alt={activeMedia.imageAlt ?? activeMedia.label}
                    referrerPolicy="no-referrer"
                    className="max-w-full max-h-[75vh] object-contain shadow-2xl"
                  />
                ) : (
                  <div className="w-full max-w-4xl aspect-[16/10] shadow-2xl overflow-hidden">
                    <FloorPlanPlate
                      planType={activeMedia.planType ?? 'p1-ground'}
                      title={activeMedia.label}
                      subtitle={activeMedia.planSubtitle ?? selectedProject.plotDimensions}
                      orientation={selectedProject.orientation}
                      darkMode={false}
                      accentHex={COMPANY_INFO.accentHex}
                    />
                  </div>
                )}
              </div>

              <button
                type="button"
                aria-label="Next image"
                onClick={handleNextImage}
                className="absolute right-0 sm:right-2 z-10 w-11 h-11 bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            <div className="text-center text-xs text-white/60 font-mono">
              Use Left / Right arrows to browse · Press Esc to close
            </div>
          </div>
        )}
      </div>
    );
  }

  // PROJECTS OVERVIEW LISTING (All 5 Sample Projects: 3 Residential + 2 Commercial)
  const filteredProjects =
    categoryFilter === 'All'
      ? projects
      : projects.filter((p) => p.category === categoryFilter);

  return (
    <div className="py-20 md:py-28 bg-[#F3F0EA] text-[#1E1D1A]">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
        <div className="pb-8 border-b border-[#1E1D1A]/12 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-sb-mono text-[#9A5B2F]">
              Selected Architectural Portfolio · 3 Residential · 2 Commercial
            </p>
            <h2 className="mt-3 font-sb-display text-4xl sm:text-5xl font-bold tracking-tight text-[#1E1D1A]">
              Projects
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#5A5349]">
              Explore our residential houses, duplex villas, and commercial buildings. Select any
              project to inspect its full elevation photography, floor plans, 3D massing views, and
              technical specifications.
            </p>
          </div>

          <div className="flex items-center gap-1 p-1 bg-[#E6E0D5] border border-[#1E1D1A]/12 self-start lg:self-auto">
            {(
              [
                { id: 'All', label: 'All Projects (5)' },
                { id: 'Residential', label: 'Residential (3)' },
                { id: 'Commercial', label: 'Commercial (2)' },
              ] as const
            ).map((tab) => {
              const active = categoryFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setCategoryFilter(tab.id)}
                  className={`px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#9A5B2F] text-[#FAF6EE]'
                      : 'text-[#5A5349] hover:text-[#1E1D1A]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 space-y-8">
          {filteredProjects.map((project, idx) => {
            const isReversed = idx % 2 === 1;
            return (
              <article
                key={project.id}
                className="group border border-[#1E1D1A]/12 bg-[#FAF7F2] hover:border-current transition-colors grid grid-cols-1 lg:grid-cols-12 items-stretch overflow-hidden"
              >
                <div
                  onClick={() => openProject(project.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      openProject(project.id);
                    }
                  }}
                  className={`lg:col-span-7 relative aspect-[16/10] lg:aspect-auto lg:min-h-[360px] overflow-hidden bg-neutral-900 cursor-pointer ${
                    isReversed ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <ResilientArchImage
                    src={project.coverImage}
                    alt={project.coverAlt}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    fallbackTitle={project.projectName}
                  />
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-white drop-shadow">
                    <span className="px-2.5 py-1 bg-black/65 font-sb-mono">
                      Project {project.number} · {project.media.length} Views &amp; Floor Plans
                    </span>
                  </div>
                </div>

                <div
                  className={`lg:col-span-5 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6 ${
                    isReversed ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-sb-mono text-[#9A5B2F]">
                      <span>{project.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.location}</span>
                    </div>

                    <h2
                      onClick={() => openProject(project.id)}
                      className="font-sb-display text-2xl sm:text-3xl font-bold leading-tight cursor-pointer text-[#1E1D1A] group-hover:text-[#9A5B2F] transition-colors"
                    >
                      {project.projectName}
                    </h2>

                    <p className="text-sm leading-relaxed text-[#5A5349]">
                      {project.shortDescription}
                    </p>

                    <div className="pt-4 border-t border-[#1E1D1A]/12 grid grid-cols-2 gap-4 text-xs">
                      <div>
                        <span className="font-sb-mono text-[#5A5349] block">Plot Size</span>
                        <span className="font-semibold mt-0.5 block tabular-nums text-[#1E1D1A]">
                          {project.plotDimensions} ({project.totalPlotArea})
                        </span>
                      </div>
                      <div>
                        <span className="font-sb-mono text-[#5A5349] block">Built-up Area</span>
                        <span className="font-semibold mt-0.5 block tabular-nums text-[#1E1D1A]">
                          {project.builtUpArea} · {project.numberOfFloors.split('(')[0].trim()}
                        </span>
                      </div>
                      <div>
                        <span className="font-sb-mono text-[#5A5349] block">Orientation</span>
                        <span className="font-semibold mt-0.5 block text-[#1E1D1A]">
                          {project.orientation}
                        </span>
                      </div>
                      <div>
                        <span className="font-sb-mono text-[#5A5349] block">Road Access</span>
                        <span className="font-semibold mt-0.5 block text-[#1E1D1A]">
                          {project.roadAccess.split('(')[0].trim()}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => openProject(project.id)}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap bg-[#9A5B2F] text-[#FAF6EE] hover:bg-[#1E1D1A] hover:text-white"
                    >
                      View Project <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
};
