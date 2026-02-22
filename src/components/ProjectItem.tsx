import AccentUnderline from "./AccentUnderline";

export type ProjectItemData = {
  title: string;
  period: string;
  summary?: string;
  highlights: string[];
  techStack?: string;
};

type ProjectItemProps = {
  project: ProjectItemData;
};

const ProjectItem = ({ project }: ProjectItemProps) => {
  return (
    <article className="space-y-2.5">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
        <h4 className="text-base font-bold text-slate-900 sm:text-lg">
          <AccentUnderline color="cyan">{project.title}</AccentUnderline>
        </h4>
        <p className="text-sm font-semibold text-brand-cyan">
          {project.period}
        </p>
      </div>

      {project.summary && (
        <p className="text-[15px] leading-6 text-slate-700 sm:text-base sm:leading-7">
          {project.summary}
        </p>
      )}

      {project.techStack && (
        <p className="text-sm leading-6 text-slate-500 sm:text-[15px]">
          <span className="font-semibold text-slate-700">Tech.</span>{" "}
          {project.techStack}
        </p>
      )}

      <ul className="space-y-0.5 text-[15px] leading-6 text-slate-700 sm:text-base sm:leading-7">
        {project.highlights.map((item) => (
          <li key={item} className="pl-4 -indent-4">
            - {item}
          </li>
        ))}
      </ul>
    </article>
  );
};

export default ProjectItem;
