import type { Project } from "@/lib/content";

export function Projects({ items }: { items: Project[] }) {
  return items.map((item) => (
    <article key={item.name} data-shape={item.shape}>
      <h3>{item.name}</h3>
      <p className="quiet">{item.role}</p>
      <canvas aria-hidden="true" />
      <p className="body">{item.body}</p>
      <p className="quiet stack">{item.stack}</p>
      {item.sites && <p className="sites">{item.sites.map((site) => <a key={site} href={`https://${site}`}>{site}</a>)}</p>}
    </article>
  ));
}

export function Jobs({ heading, items }: { heading: string; items: { when: string; where: string; role: string }[] }) {
  return (
    <div>
      <h2>{heading}</h2>
      <ol>
        {items.map((job) => (
          <li key={job.where}>
            <h3>{job.where}</h3>
            <time>{job.when}</time>
            <p className="quiet">{job.role}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function Terms({ heading, items }: { heading: string; items: string[][] }) {
  return (
    <div>
      <h2>{heading}</h2>
      <dl>{items.map(([name, body]) => <div key={name}><dt>{name}</dt><dd>{body}</dd></div>)}</dl>
    </div>
  );
}
