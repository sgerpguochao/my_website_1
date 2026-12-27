import { projects } from '../../data/projects'
import ProjectCard from './ProjectCard'

function ProjectSection() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="relative bg-slate-50 py-20 sm:py-24 dark:bg-slate-950"
    >
      <div className="mx-auto max-w-6xl px-6">
        <h2
          id="projects-title"
          className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-100"
        >
          我的项目
        </h2>
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default ProjectSection
