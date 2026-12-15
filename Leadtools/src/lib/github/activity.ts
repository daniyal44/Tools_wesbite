/**
 * Real repository commit activity for the public GitHub repository.
 *
 * Data source: the GitHub REST commits endpoint. No numbers are invented: when
 * the API cannot be read, the caller renders an explicit unavailable state.
 *
 * Authentication is optional and server-only. Set `GITHUB_TOKEN` on the host to
 * raise the rate limit (5,000 requests/hour instead of 60) and to read a private
 * repository. The token is never sent to the browser and never appears in the
 * response — only the aggregated counts do.
 */

export const REPOSITORY = {
  owner: 'daniyal44',
  name: 'Tools_wesbite',
  url: 'https://github.com/daniyal44/Tools_wesbite',
} as const;

const API_ROOT = 'https://api.github.com';
const MAX_PAGES = 40;
const PER_PAGE = 100;

export interface DailyActivity {
  /** UTC date, YYYY-MM-DD. */
  date: string;
  count: number;
}

export interface CommitActivity {
  available: boolean;
  /** Why the data is unavailable, shown to the reader. */
  reason?: string;
  totalCommits: number;
  activeDays: number;
  firstCommitDate: string | null;
  lastCommitDate: string | null;
  /** True when pagination stopped before the repository history ended. */
  truncated: boolean;
  days: DailyActivity[];
  /** Most recent commits for the activity list. */
  recent: { sha: string; message: string; date: string; author: string }[];
}

interface GitHubCommit {
  sha: string;
  commit: {
    message: string;
    author: {
      name?: string;
      date?: string;
    } | null;
  };
}

function utcDate(iso: string): string {
  return new Date(iso).toISOString().slice(0, 10);
}

export function emptyActivity(reason?: string): CommitActivity {
  return {
    available: false,
    reason,
    totalCommits: 0,
    activeDays: 0,
    firstCommitDate: null,
    lastCommitDate: null,
    truncated: false,
    days: [],
    recent: [],
  };
}

export async function fetchCommitActivity(): Promise<CommitActivity> {
  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28',
    'User-Agent': 'leadtools-activity-graph',
  };

  const token = process.env.GITHUB_TOKEN;
  if (token) headers.Authorization = `Bearer ${token}`;

  const commits: GitHubCommit[] = [];
  let page = 1;
  let truncated = false;

  try {
    while (page <= MAX_PAGES) {
      const response = await fetch(
        `${API_ROOT}/repos/${REPOSITORY.owner}/${REPOSITORY.name}/commits?per_page=${PER_PAGE}&page=${page}`,
        {
          headers,
          next: { revalidate: 3600 },
        }
      );

      if (response.status === 409) {
        return emptyActivity('The repository is empty.');
      }
      if (response.status === 403 || response.status === 429) {
        return emptyActivity(
          'The GitHub API rate limit was reached. Set a GITHUB_TOKEN on the host to raise the limit.'
        );
      }
      if (!response.ok) {
        return emptyActivity(`GitHub returned status ${response.status}.`);
      }

      const batch = (await response.json()) as GitHubCommit[];
      if (!Array.isArray(batch)) {
        return emptyActivity('The GitHub response was not a commit list.');
      }
      commits.push(...batch);

      if (batch.length < PER_PAGE) break;
      page += 1;
      if (page > MAX_PAGES) truncated = true;
    }
  } catch {
    return emptyActivity('The GitHub API could not be reached.');
  }

  if (commits.length === 0) {
    return emptyActivity('The repository has no commits yet.');
  }

  const counts = new Map<string, number>();
  for (const commit of commits) {
    const iso = commit.commit.author?.date;
    if (!iso) continue;
    const day = utcDate(iso);
    counts.set(day, (counts.get(day) ?? 0) + 1);
  }

  const days = Array.from(counts.entries())
    .map(([date, count]) => ({ date, count }))
    .sort((a, b) => a.date.localeCompare(b.date));

  const recent = commits.slice(0, 8).map((commit) => ({
    sha: commit.sha.slice(0, 7),
    message: commit.commit.message.split('\n')[0].slice(0, 120),
    date: commit.commit.author?.date ? utcDate(commit.commit.author.date) : '',
    author: commit.commit.author?.name ?? 'Unknown',
  }));

  return {
    available: true,
    totalCommits: commits.length,
    activeDays: days.length,
    firstCommitDate: days[0]?.date ?? null,
    lastCommitDate: days[days.length - 1]?.date ?? null,
    truncated,
    days,
    recent,
  };
}
