import { solutionGuides } from "../../../lib/blog-catalog";
import type { SolutionId } from "../../../lib/solutions";
import styles from "./guides.module.css";

export function SolutionGuides({ solution }: { solution: SolutionId }) {
  const guides = solutionGuides(solution);
  if (!guides.length) return null;

  return (
    <section className={styles.guides} id="related-guides" aria-labelledby="guides-heading">
      <div className={styles.heading}>
        <h2 id="guides-heading">From the blog</h2>
        <a href="/blog/">All articles <span aria-hidden="true">→</span></a>
      </div>
      <ul className={styles.list}>
        {guides.map(guide => (
          <li key={guide.step}>
            <a href={guide.path} data-umami-event={`solutions_${solution}_guide_${guide.step}`}>
              <img src={guide.image} loading="lazy" width="1200" height="630" alt="" />
              <div>
                <span className={styles.meta}><span>{guide.topic} · </span>{guide.minutes} min read</span>
                <h3>{guide.title}</h3>
              </div>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
