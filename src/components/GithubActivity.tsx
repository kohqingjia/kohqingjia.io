import { useGithubActivity } from '../lib/github';
import { site } from '../data/site';
/** A year of commits, one small card per day, brighter when busier. */
export default function GithubActivity() {
  const data = useGithubActivity();
  const total = data?.total;
  return (
    <figure className="github-activity">
      <figcaption>
        <p>
          {total != null ? (
            <>
              <strong>{total}</strong> GitHub contributions in the last year
            </>
          ) : (
            'GitHub contributions'
          )}
        </p>
        <a className="text-link" href={site.links.github}>
          @{data?.user || site.links.githubHandle}
        </a>
      </figcaption>
      {data && (
        <div
          className="activity"
          tabIndex={0}
          role="img"
          aria-label={`GitHub contributions over the last year${total != null ? `: ${total}` : ''}`}
        >
          <div className="activity__days">
            {data.days.map((d) => (
              <span key={d.date} data-level={d.level} title={`${d.date}: activity level ${d.level} of 4`} />
            ))}
          </div>
        </div>
      )}
    </figure>
  );
}
