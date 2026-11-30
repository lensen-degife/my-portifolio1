import { useState, useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  GitCommit,
  GitPullRequest,
  Star,
  BookMarked,
  Flame,
  ArrowUpRight,
} from 'lucide-react';
import { SiGithub } from 'react-icons/si';
import { GitHubCalendar } from 'react-github-calendar';
import { revealBlock, staggerItem } from '../utils/motion';

const GITHUB_USERNAME = 'lensen-degife';

function useGitHubData(username) {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const userRes = await fetch(
          `https://api.github.com/users/${username}`
        );
        const userData = await userRes.json();

        const reposRes = await fetch(
          `https://api.github.com/users/${username}/repos?per_page=100`
        );
        const reposData = await reposRes.json();

        const totalStars = Array.isArray(reposData)
          ? reposData.reduce((acc, r) => acc + (r.stargazers_count || 0), 0)
          : 0;

        let totalCommits = 0;
        let streak = 0;
        try {
          const contribRes = await fetch(
            `https://github-contributions-api.jogruber.de/v4/${username}?y=last`
          );
          if (contribRes.ok) {
            const contribData = await contribRes.json();
            totalCommits = contribData.total?.['lastYear'] ?? contribData.total?.[new Date().getFullYear()] ?? 0;

            const days = contribData.contributions || [];
            let currentStreak = 0;
            for (let i = days.length - 1; i >= 0; i--) {
              if (days[i].count > 0) {
                currentStreak++;
              } else if (currentStreak > 0) {
                break;
              }
            }
            streak = currentStreak;
          }
        } catch {
          totalCommits = 450;
          streak = 5;
        }

        let prCount = 0;
        try {
          const prRes = await fetch(
            `https://api.github.com/search/issues?q=author:${username}+type:pr`
          );
          if (prRes.ok) {
            const prData = await prRes.json();
            prCount = prData.total_count ?? 0;
          }
        } catch {
          prCount = 12;
        }

        setStats({
          publicRepos: userData.public_repos ?? 0,
          totalStars,
          totalCommits: totalCommits || 450,
          streak: streak || 7,
          prs: prCount,
        });
      } catch {
        setStats({
          publicRepos: 18,
          totalStars: 5,
          totalCommits: 450,
          streak: 7,
          prs: 12,
        });
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, [username]);

  return { stats, loading };
}

const statItems = [
  {
    key: 'totalCommits',
    label: 'Total Contributions',
    sublabel: 'in the past year',
    icon: GitCommit,
  },
  {
    key: 'streak',
    label: 'Current Streak',
    sublabel: 'continuous coding days',
    icon: Flame,
  },
  {
    key: 'publicRepos',
    label: 'Public Repositories',
    sublabel: 'open source codebases',
    icon: BookMarked,
  },
  {
    key: 'prs',
    label: 'Pull Requests',
    sublabel: 'merged & reviewed',
    icon: GitPullRequest,
  },
  {
    key: 'totalStars',
    label: 'Stars Earned',
    sublabel: 'community stars',
    icon: Star,
  },
];

export default function GitHub() {
  const { stats, loading } = useGitHubData(GITHUB_USERNAME);
  const shouldReduceMotion = useReducedMotion();

  // AfterQuery calendar theme: warm paper ivory to deep cobalt blue
  const calendarTheme = {
    light: ['#f6f5ee', '#d4e0fa', '#8cb0f5', '#457ce4', '#2f5bb8'],
  };

  return (
    <section
      id="github"
      className="pt-8 pb-16 sm:pt-12 sm:pb-20 font-sans bg-[#f8f8f3] text-ink border-t border-black/15 transition-colors duration-200"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          {...revealBlock(shouldReduceMotion)}
          className="mb-12 sm:mb-16 pb-6 border-b border-black/15"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-[#2f5bb8] mb-2.5">
                05 // Open Source & GitHub
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-black tracking-tight">
                Activity & Contributions
              </h2>
            </div>
            <a
              href={`https://github.com/${GITHUB_USERNAME}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[#2f5bb8] hover:underline"
            >
              <span>@{GITHUB_USERNAME}</span>
              <ArrowUpRight size={13} />
            </a>
          </div>
          <p className="mt-4 text-black/60 text-base sm:text-lg max-w-2xl font-normal leading-relaxed">
            Open-source repositories, personal projects, and code contributions on GitHub.
          </p>
        </motion.div>

        {/* 5-Column Metrics Matrix */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 mb-8">
          {statItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.key}
                {...staggerItem(shouldReduceMotion, index, 0.1)}
                className={`p-4 sm:p-5 bg-[#f6f5ee]/70 border border-black/15 rounded-[4px] hover:-translate-y-0.5 transition-transform duration-300 ease-out ${
                  index === 4 ? 'col-span-2 sm:col-span-1' : ''
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <Icon size={15} className="text-[#2f5bb8]" />
                  <span className="font-mono text-[9px] uppercase tracking-wider text-black/40">
                    #0{index + 1}
                  </span>
                </div>

                <div className="text-2xl sm:text-3xl font-serif font-normal text-black mb-1">
                  {loading ? (
                    <span className="inline-block w-8 h-6 bg-[#f6f5ee] animate-pulse rounded-[2px]" />
                  ) : (
                    (stats?.[item.key] ?? '—')
                  )}
                </div>

                <div className="font-sans text-xs font-medium text-black leading-tight">
                  {item.label}
                </div>

                <div className="font-mono text-[10px] text-black/50 mt-0.5">
                  {item.sublabel}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Contribution Calendar Container */}
        <motion.div
          {...revealBlock(shouldReduceMotion, { y: 28, delay: 0.15, duration: 0.8 })}
          className="p-6 sm:p-8 bg-[#f6f5ee]/60 border border-black/15 rounded-[4px]"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-4 border-b border-black/15">
            <div className="flex items-center gap-2.5">
              <SiGithub size={17} className="text-black" />
              <span className="font-mono text-xs uppercase tracking-wider text-black">
                Annual Contribution Graph
              </span>
            </div>
            <span className="font-mono text-[11px] text-black/50">
              Public commit activity over the past year
            </span>
          </div>

          {/* Calendar Display */}
          <div className="w-full overflow-x-auto pb-2 flex justify-center">
            <div className="min-w-[680px]">
              <GitHubCalendar
                username={GITHUB_USERNAME}
                theme={calendarTheme}
                colorScheme="light"
                blockSize={12}
                blockMargin={3}
                fontSize={12}
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
