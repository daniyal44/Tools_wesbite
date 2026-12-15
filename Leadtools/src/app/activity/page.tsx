import type { Metadata } from 'next';
import Link from 'next/link';
import { Activity, GitCommitHorizontal, CalendarDays, Flame, ExternalLink, Info } from 'lucide-react';
import { fetchCommitActivity, REPOSITORY, type CommitActivity } from '@/lib/github/activity';
import { SITE_NAME, absoluteUrl } from '@/lib/site';
import { clampDescription } from '@/lib/seo/meta';

export const metadata: Metadata = {
  title: `Repository Activity — Real Commit History | ${SITE_NAME}`,
  description: clampDescription(
    `A contribution graph built from the real commit history of ${REPOSITORY.owner}/${REPOSITORY.name}. Repository activity only — this is not website traffic.`
  ),
  alternates: { canonical: '/activity' },
  robots: { index: true, follow: true },
};

interface PageProps {
  searchParams: Promise<{ year?: string }>;
}

const WEEKDAY_LABELS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

function levelClass(count: number): string {
  if (count === 0) return 'bg-gray-100 dark:bg-gray-800';
  if (count === 1) return 'bg-emerald-200 dark:bg-emerald-900';
  if (count <= 3) return 'bg-emerald-300 dark:bg-emerald-700';
  if (count <= 6) return 'bg-emerald-500 dark:bg-emerald-500';
  return 'bg-emerald-700 dark:bg-emerald-300';
}

interface YearGrid {
  weeks: { date: string | null; count: number }[][];
  months: { label: string; weekIndex: number }[];
}

function buildYearGrid(year: number, counts: Map<string, number>): YearGrid {
  const first = new Date(Date.UTC(year, 0, 1));
  const last = new Date(Date.UTC(year, 11, 31));
  const leading = first.getUTCDay();

  const cells: { date: string | null; count: number }[] = [];
  for (let i = 0; i < leading; i += 1) cells.push({ date: null, count: 0 });

  for (let cursor = new Date(first); cursor <= last; cursor.setUTCDate(cursor.getUTCDate() + 1)) {
    const date = cursor.toISOString().slice(0, 10);
    cells.push({ date, count: counts.get(date) ?? 0 });
  }
  while (cells.length % 7 !== 0) cells.push({ date: null, count: 0 });

  const weeks: { date: string | null; count: number }[][] = [];
  for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7));

  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const months = monthNames.map((label, month) => {
    const firstOfMonth = new Date(Date.UTC(year, month, 1));
    const offset = firstOfMonth.getUTCDay();
    const dayIndex = Math.floor((firstOfMonth.getTime() - first.getTime()) / 86400000) + leading;
    const weekIndex = Math.floor((dayIndex - offset + offset) / 7);
    return { label, weekIndex };
  });

  return { weeks, months };
}

function summarizeYear(days: { date: string; count: number }[], year: string) {
  const inYear = days.filter((day) => day.date.startsWith(`${year}-`));
  const total = inYear.reduce((sum, day) => sum + day.count, 0);
  const busiest = inYear.reduce<{ date: string; count: number } | null>(
    (best, day) => (!best || day.count > best.count ? day : best),
    null
  );
  const months = new Map<string, number>();
  for (const day of inYear) {
    const month = day.date.slice(5, 7);
    months.set(month, (months.get(month) ?? 0) + day.count);
  }
  const peakMonth = Math.max(1, ...Array.from(months.values()));
  return { total, activeDays: inYear.length, busiest, months, peakMonth };
}

function Unavailable({ activity }: { activity: CommitActivity }) {
  return (
    <div className="rounded-2xl border border-amber-200 bg-amber-50 p-6 text-sm leading-relaxed text-amber-900 dark:border-amber-900 dark:bg-amber-950/30 dark:text-amber-200">
      <div className="flex items-start gap-2">
        <Info className="mt-0.5 h-5 w-5 shrink-0" />
        <div className="space-y-2">
          <p className="font-semibold">Commit activity is not available right now.</p>
          <p>{activity.reason ?? 'The repository could not be read.'}</p>
          <p>
            The graph is generated from the GitHub REST API. No stand-in or estimated numbers are
            shown. You can always view the real history at{' '}
            <a
              href={`${REPOSITORY.url}/commits`}
              className="font-semibold underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              {REPOSITORY.owner}/{REPOSITORY.name}
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  );
}

export default async function ActivityPage({ searchParams }: PageProps) {
  const { year: yearParam } = await searchParams;
  const activity = await fetchCommitActivity();

  const currentYear = new Date().getUTCFullYear();
  const firstYear = activity.firstCommitDate
    ? Number(activity.firstCommitDate.slice(0, 4))
    : currentYear;
  const requested = Number(yearParam);
  const year =
    Number.isInteger(requested) && requested >= firstYear && requested <= currentYear
      ? requested
      : currentYear;

  const counts = new Map(activity.days.map((day) => [day.date, day.count]));
  const grid = buildYearGrid(year, counts);
  const summary = summarizeYear(activity.days, String(year));
  const years: number[] = [];
  for (let y = currentYear; y >= firstYear; y -= 1) years.push(y);

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Dataset',
    name: `${SITE_NAME} repository commit activity`,
    description: `Daily commit counts from the GitHub repository ${REPOSITORY.owner}/${REPOSITORY.name}.`,
    url: absoluteUrl('/activity'),
    isAccessibleForFree: true,
    creator: {
      '@type': 'Organization',
      name: SITE_NAME,
      url: absoluteUrl('/'),
    },
  };

  return (
    <div className="container mx-auto max-w-5xl space-y-8 px-4 py-10 sm:py-14">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <header className="space-y-3">
        <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300">
          <Activity className="h-3.5 w-3.5" />
          Repository activity
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 dark:text-gray-100 sm:text-4xl">
          Real Commit History
        </h1>
        <p className="max-w-2xl text-base leading-relaxed text-gray-600 dark:text-gray-300">
          Daily commit counts read from the GitHub API for{' '}
          <a
            href={REPOSITORY.url}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-blue-600 underline dark:text-blue-400"
          >
            {REPOSITORY.owner}/{REPOSITORY.name}
          </a>
          . This is repository commit activity — not website traffic, visitors or engagement.
        </p>
      </header>

      {!activity.available ? (
        <Unavailable activity={activity} />
      ) : (
        <>
          <section className="grid gap-3 sm:grid-cols-4">
            {[
              { label: 'Total commits read', value: activity.totalCommits.toLocaleString(), icon: GitCommitHorizontal },
              { label: 'Active days', value: activity.activeDays.toLocaleString(), icon: CalendarDays },
              { label: `Commits in ${year}`, value: summary.total.toLocaleString(), icon: Activity },
              { label: 'Busiest day', value: summary.busiest ? `${summary.busiest.count} on ${summary.busiest.date}` : '—', icon: Flame },
            ].map((card) => (
              <div
                key={card.label}
                className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-900"
              >
                <card.icon className="h-4 w-4 text-emerald-500" />
                <div className="mt-2 text-[11px] font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                  {card.label}
                </div>
                <div className="mt-1 font-mono text-lg font-bold text-gray-900 dark:text-gray-100">{card.value}</div>
              </div>
            ))}
          </section>

          <section className="space-y-4 rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100">
                {year} contribution graph
              </h2>
              <nav aria-label="Select year" className="flex flex-wrap gap-1.5">
                {years.map((option) => (
                  <Link
                    key={option}
                    href={option === currentYear ? '/activity' : `/activity?year=${option}`}
                    aria-current={option === year ? 'page' : undefined}
                    className={`rounded-lg px-2.5 py-1 text-xs font-semibold ${
                      option === year
                        ? 'bg-emerald-600 text-white'
                        : 'border border-gray-200 text-gray-600 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800'
                    }`}
                  >
                    {option}
                  </Link>
                ))}
              </nav>
            </div>

            <div className="overflow-x-auto pb-2">
              <div className="min-w-[680px]">
                <div className="mb-1 grid grid-cols-[2.5rem_1fr] gap-1">
                  <span />
                  <div className="relative grid" style={{ gridTemplateColumns: `repeat(${grid.weeks.length}, minmax(0, 1fr))` }}>
                    {grid.months.map((month) => (
                      <span
                        key={month.label}
                        className="absolute top-0 text-[10px] font-medium text-gray-400 dark:text-gray-500"
                        style={{ left: `${(month.weekIndex / grid.weeks.length) * 100}%` }}
                      >
                        {month.label}
                      </span>
                    ))}
                    <span />
                  </div>
                </div>

                <div className="grid grid-cols-[2.5rem_1fr] gap-1">
                  <div className="grid grid-rows-7 gap-1 text-[9px] text-gray-400 dark:text-gray-500">
                    {WEEKDAY_LABELS.map((day, index) => (
                      <span key={day} className="flex h-3 items-center">
                        {index % 2 === 1 ? day.slice(0, 1) : ''}
                      </span>
                    ))}
                  </div>
                  <div
                    className="grid gap-1"
                    style={{ gridTemplateColumns: `repeat(${grid.weeks.length}, minmax(0, 1fr))` }}
                  >
                    {grid.weeks.map((week, weekIndex) => (
                      <div key={weekIndex} className="grid grid-rows-7 gap-1">
                        {week.map((cell, dayIndex) => (
                          <div
                            key={`${weekIndex}-${dayIndex}`}
                            title={
                              cell.date
                                ? `${cell.date}: ${cell.count} commit${cell.count === 1 ? '' : 's'}`
                                : undefined
                            }
                            className={`h-3 w-full rounded-[2px] ${
                              cell.date ? levelClass(cell.count) : 'bg-transparent'
                            }`}
                          />
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-gray-500 dark:text-gray-400">
              <span>Each square is one UTC day; hover for the exact count.</span>
              <span className="flex items-center gap-1">
                Less
                {[0, 1, 2, 4, 8].map((count) => (
                  <span key={count} className={`h-3 w-3 rounded-[2px] ${levelClass(count)}`} />
                ))}
                More
              </span>
            </div>
          </section>

          <section className="space-y-4 rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
            <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100">{year} monthly totals</h2>
            <div className="space-y-2">
              {['01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '11', '12'].map((month, index) => {
                const count = summary.months.get(month) ?? 0;
                return (
                  <div key={month} className="flex items-center gap-3 text-xs">
                    <span className="w-8 shrink-0 font-semibold text-gray-500 dark:text-gray-400">
                      {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][index]}
                    </span>
                    <div className="h-2 flex-1 overflow-hidden rounded-full bg-gray-100 dark:bg-gray-800">
                      <div
                        className="h-full rounded-full bg-emerald-500"
                        style={{ width: `${(count / summary.peakMonth) * 100}%` }}
                      />
                    </div>
                    <span className="w-10 shrink-0 text-end font-mono text-gray-600 dark:text-gray-300">{count}</span>
                  </div>
                );
              })}
            </div>
          </section>

          <section className="space-y-3 rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
            <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100">Recent commits</h2>
            <ul className="divide-y divide-gray-100 dark:divide-gray-800">
              {activity.recent.map((commit) => (
                <li key={commit.sha} className="flex flex-wrap items-baseline gap-x-3 gap-y-1 py-2 text-xs">
                  <a
                    href={`${REPOSITORY.url}/commit/${commit.sha}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono font-semibold text-blue-600 hover:underline dark:text-blue-400"
                  >
                    {commit.sha}
                  </a>
                  <span className="min-w-0 flex-1 truncate text-gray-700 dark:text-gray-300">{commit.message}</span>
                  <span className="text-gray-400 dark:text-gray-500">{commit.date}</span>
                </li>
              ))}
            </ul>
            {activity.truncated && (
              <p className="text-xs text-amber-600 dark:text-amber-300">
                Pagination stopped at {activity.totalCommits.toLocaleString()} commits, so totals may be
                lower than the repository&apos;s full history.
              </p>
            )}
            {activity.firstCommitDate && (
              <p className="text-[11px] text-gray-500 dark:text-gray-400">
                First commit read: {activity.firstCommitDate}. Latest: {activity.lastCommitDate}.
              </p>
            )}
            <a
              href={`${REPOSITORY.url}/commits`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:underline dark:text-blue-400"
            >
              View the full history on GitHub
              <ExternalLink className="h-3 w-3" />
            </a>
          </section>
        </>
      )}
    </div>
  );
}
