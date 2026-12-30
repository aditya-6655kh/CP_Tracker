import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/auth-context";
import { useProfile } from "../context/profile-context";
import { useStats } from "../context/stats-context";
import { getRankColor } from "../utilities/codeforces";
import { ArrowRight, TrendingUp, ListChecks, Flame, Sparkles, Clock, RefreshCw } from "lucide-react";
import CombinedActivityStrip from "../components/dashboard/CombinedActivityStrip";
import { formatRelativeTime } from "../utilities/time";
import { combinedCurrentStreak } from "../utilities/streak";
import RefreshError from "../components/dashboard/RefreshError";
import GoalsSection from "../components/dashboard/GoalsSection";

function getGreetings(): string {
  const hour = new Date().getHours();
  if (hour < 12) return "Good Morning";
  if (hour < 18) return "Good Afternoon";
  return "Good Evening";
}

const DashboardPage: React.FC = () => {
  const { user } = useAuth();
  const { profile, loading: profileLoading } = useProfile();

  const {
    cfStats: cfStatsData,
    lcStats: lcStatsData,
    cfLoading,
    lcLoading,
    cfError,
    lcError,
    refreshAll,
  } = useStats();

  const isRefreshing = cfLoading || lcLoading;

  if (profileLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="font-mono text-sm text-slate-400 animate-pulse">
          Loading...
        </p>
      </div>
    );
  }

  const rankColor = getRankColor(cfStatsData?.userInfo.rank ?? null);

  const totalSolved =
    (cfStatsData?.solvedCount ?? 0) + (lcStatsData?.solved.total ?? 0);

  const cfStreak = cfStatsData?.streak.current ?? 0;
  const combinedStreak = combinedCurrentStreak([
    cfStatsData?.codeforcesActivity ?? [],
    lcStatsData?.activity ?? [],
  ]);

  const anyData = cfStatsData || lcStatsData;

  const mostRecentLcSubmission = lcStatsData?.recentSubmissions?.[0];

  const bestPlatform = (cfStatsData?.solvedCount ?? 0) >= (lcStatsData?.solved.total ?? 0) ? "Codeforces" : "LeetCode";

  return (
    <div className="p-8 max-w-6xl">
      {/* Hero */}
      <div className="mb-9">
        <div className="flex items-center justify-between mb-3">
          <h1 className="font-mono text-2xl font-semibold text-white">
            {getGreetings()}, {user?.name}
            <span className="cursor-blink text-indigo-400">█</span>
          </h1>
          {anyData && (
            <button
              onClick={refreshAll}
              disabled={isRefreshing}
              className="flex items-center gap-2 font-mono text-xs text-slate-400 hover:text-white bg-[#15151F] hover:bg-[#1E1E2E] border border-[#2D2D3F] hover:border-indigo-500/50 rounded-lg px-3 py-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? "animate-spin" : ""}`} />
              {isRefreshing ? "Refreshing..." : "Refresh"}
            </button>
          )}
        </div>

        {anyData ? (
          <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2">
            <span className="font-mono text-5xl font-bold text-white tracking-tight">
              {totalSolved.toLocaleString()}
            </span>
            <span className="font-mono text-sm text-slate-400">
              problems solved across platforms
            </span>
            {combinedStreak > 0 && (
              <span className="font-mono text-sm text-orange-400 flex items-center gap-1.5 bg-orange-500/10 border border-orange-500/20 rounded-full px-3 py-1">
                <Flame className="w-3.5 h-3.5" />
                {combinedStreak} day streak
              </span>
            )}
          </div>
        ) : (
          <p className="font-mono text-sm text-slate-400">
            Link a platform handle in Profile to see your stats here.
          </p>
        )}
      </div>

      {cfError && cfStatsData && <RefreshError message={`Codeforces: ${cfError}`} />}
      {lcError && lcStatsData && <RefreshError message={`LeetCode: ${lcError}`} />}

      {/* Platform cards + quick facts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-6">
        <Link
          to="/codeforces"
          className="bg-gradient-to-b from-[#15151F] to-[#0F0F16] border border-[#2D2D3F] hover:border-indigo-500/50 rounded-xl p-6 transition-colors group"
        >
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-mono text-sm font-semibold text-slate-300">
              Codeforces
            </h2>
            <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-indigo-400 transition-colors" />
          </div>

          {!profile?.cfHandle ? (
            <p className="font-mono text-sm text-slate-400">
              Not linked — click to add your handle.
            </p>
          ) : cfLoading && !cfStatsData ? (
            <p className="font-mono text-sm text-slate-400 animate-pulse">
              Loading...
            </p>
          ) : cfError && !cfStatsData ? (
            <p className="font-mono text-sm text-red-400">{cfError}</p>
          ) : (
            <div className="space-y-4">
              <div>
                <div className="flex items-center gap-2 mb-1.5">
                  <TrendingUp
                    className="w-3.5 h-3.5"
                    style={{ color: rankColor }}
                  />
                  <span className="font-mono text-xs text-slate-400">
                    Rating
                  </span>
                </div>
                <p
                  className="font-mono text-3xl font-bold"
                  style={{ color: rankColor }}
                >
                  {cfStatsData?.userInfo.rating ?? "—"}
                </p>
              </div>
              <div className="flex items-center gap-6">
                <div>
                  <span className="font-mono text-xs text-slate-400 block mb-1">
                    Solved
                  </span>
                  <p className="font-mono text-lg font-semibold text-white">
                    {cfStatsData?.solvedCount ?? 0}
                  </p>
                </div>
                <div>
                  <span className="font-mono text-xs text-slate-400 block mb-1">
                    Streak
                  </span>
                  {cfStreak > 0 ? (
                    <p className="font-mono text-lg font-semibold text-orange-400">
                      {cfStreak}d
                    </p>
                  ) : (
                    <p className="font-mono text-lg font-semibold text-slate-400">
                      —
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}
        </Link>

        <Link
          to="/leetcode"
          className="bg-gradient-to-b from-[#15151F] to-[#0F0F16] border border-[#2D2D3F] hover:border-indigo-500/50 rounded-xl p-6 transition-colors group"
        >
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-mono text-sm font-semibold text-slate-300">
              LeetCode
            </h2>
            <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-indigo-400 transition-colors" />
          </div>

          {!profile?.leetcodeHandle ? (
            <p className="font-mono text-sm text-slate-400">
              Not linked — click to add your handle.
            </p>
          ) : lcLoading && !lcStatsData ? (
            <p className="font-mono text-sm text-slate-400 animate-pulse">
              Loading...
            </p>
          ) : lcError && !lcStatsData ? (
            <p className="font-mono text-sm text-red-400">{lcError}</p>
          ) : (
            <div className="space-y-4">
              <div>
                <div className="flex items-center gap-2 mb-1.5">
                  <ListChecks className="w-3.5 h-3.5 text-indigo-400" />
                  <span className="font-mono text-xs text-slate-400">
                    Solved
                  </span>
                </div>
                <p className="font-mono text-3xl font-bold text-indigo-400">
                  {lcStatsData?.solved.total ?? 0}
                </p>
              </div>
              <div className="flex items-center gap-6">
                <div>
                  <span className="font-mono text-xs text-slate-400 block mb-1">
                    Rank
                  </span>
                  <p className="font-mono text-lg font-semibold text-white">
                    {lcStatsData?.ranking.globalRanking
                      ? `#${lcStatsData.ranking.globalRanking.toLocaleString()}`
                      : "—"}
                  </p>
                </div>
                <div>
                  <span className="font-mono text-xs text-slate-400 block mb-1">
                    Contest
                  </span>
                  <p className="font-mono text-lg font-semibold text-white">
                    {lcStatsData?.contest?.rating ?? "—"}
                  </p>
                </div>
              </div>
            </div>
          )}
        </Link>

        <div className="bg-gradient-to-b from-[#15151F] to-[#0F0F16] border border-[#2D2D3F] rounded-xl p-6">
          <div className="flex items-center gap-2 mb-5">
            <Sparkles className="w-4 h-4 text-slate-400" />
            <h2 className="font-mono text-sm font-semibold text-slate-300">
              Quick Facts
            </h2>
          </div>

          {!anyData ? (
            <p className="font-mono text-sm text-slate-400">
              Link a handle to start seeing insights here.
            </p>
          ) : (
            <div className="space-y-4">
              {mostRecentLcSubmission && (
                <div className="flex items-start gap-2.5">
                  <Clock className="w-3.5 h-3.5 text-slate-400 mt-0.5 flex-shrink-0" />
                  <p className="font-mono text-xs text-slate-400 leading-relaxed">
                    Last solved{" "}
                    <span className="text-white">
                      {mostRecentLcSubmission.title}
                    </span>{" "}
                    {formatRelativeTime(mostRecentLcSubmission.timestamp)}
                  </p>
                </div>
              )}

              {cfStatsData && lcStatsData && (
                <div className="flex items-start gap-2.5">
                  <TrendingUp className="w-3.5 h-3.5 text-slate-400 mt-0.5 flex-shrink-0" />
                  <p className="font-mono text-xs text-slate-400 leading-relaxed">
                    Ahead on <span className="text-white">{bestPlatform}</span>{" "}
                    right now
                  </p>
                </div>
              )}

              {!mostRecentLcSubmission && !(cfStatsData && lcStatsData) && (
                <p className="font-mono text-sm text-slate-400">
                  Keep solving — insights will show up here soon.
                </p>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Combined activity strip */}
      <GoalsSection />
      {anyData && (
        <CombinedActivityStrip
          cfActivity={cfStatsData?.codeforcesActivity ?? []}
          lcActivity={lcStatsData?.activity ?? []}
        />
      )}
    </div>
  );

};

export default DashboardPage;
