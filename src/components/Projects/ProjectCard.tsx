import type { Project } from '../../data/projects'

interface ProjectCardProps {
  project: Project
}

function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-[transform,translate,box-shadow,border-color] duration-200 ease-out hover:border-cyan-500/60 hover:shadow-lg motion-safe:hover:-translate-y-1 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-cyan-400/60">
      <img
        src={project.image}
        alt={`${project.name} 截图`}
        loading="lazy"
        width={800}
        height={450}
        className="aspect-video w-full object-cover"
      />
      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="text-base font-semibold break-words text-slate-900 dark:text-slate-100">
          {project.name}
        </h3>
        <p className="flex-1 text-sm leading-relaxed break-words text-slate-700 dark:text-slate-300">
          {project.description}
        </p>
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`在 GitHub 查看 ${project.name}`}
          className="inline-flex items-center gap-1 self-start text-sm font-medium text-cyan-700 hover:text-cyan-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-500 dark:text-cyan-300 dark:hover:text-cyan-200"
        >
          在 GitHub 查看
          <span aria-hidden="true">↗</span>
        </a>
      </div>
    </article>
  )
}

export default ProjectCard
