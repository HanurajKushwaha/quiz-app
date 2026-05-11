'use client';

import { Bar, Line, ResponsiveContainer, BarChart, LineChart, XAxis, YAxis, Tooltip, CartesianGrid, Legend, Cell } from "recharts";
import type { QuizAnalytics } from "@/store/quizStore";

interface AnalyticsCardProps {
  analytics: QuizAnalytics;
}

export function AnalyticsCard({ analytics }: AnalyticsCardProps) {
  const subjectData = analytics.history.map((item) => ({ name: item.subject, score: item.score }));
  const difficultyData = analytics.difficultyProgress.map((level, index) => ({
    name: `Round ${index + 1}`,
    level,
    value: level === "easy" ? 1 : level === "medium" ? 2 : 3,
  }));
  const accuracyMeter = [{ name: "Accuracy", value: analytics.accuracy }, { name: "Remaining", value: 100 - analytics.accuracy }];

  return (
    <div className="grid gap-4 sm:gap-5 lg:gap-6 lg:grid-cols-2">
      <div className="rounded-xl sm:rounded-2xl lg:rounded-[2rem] border border-white/10 bg-slate-950/90 p-4 sm:p-5 lg:p-6 shadow-2xl shadow-slate-950/15">
        <h3 className="mb-4 sm:mb-5 lg:mb-6 text-lg sm:text-xl font-semibold text-white">Performance Highlights</h3>
        <div className="grid gap-3 sm:gap-4 grid-cols-2 sm:grid-cols-2">
          <div className="rounded-2xl sm:rounded-3xl bg-white/5 p-3 sm:p-4 lg:p-5">
            <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Overall Accuracy</p>
            <p className="mt-2 sm:mt-3 text-2xl sm:text-3xl lg:text-4xl font-semibold text-white">{analytics.accuracy}%</p>
          </div>
          <div className="rounded-2xl sm:rounded-3xl bg-white/5 p-3 sm:p-4 lg:p-5">
            <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Weak Topics</p>
            <p className="mt-2 sm:mt-3 text-xs sm:text-sm lg:text-base text-slate-200">{analytics.weakTopics.length ? analytics.weakTopics.join(", ") : "None yet"}</p>
          </div>
        </div>
      </div>
      <div className="rounded-xl sm:rounded-2xl lg:rounded-[2rem] border border-white/10 bg-slate-950/90 p-4 sm:p-5 lg:p-6 shadow-2xl shadow-slate-950/15">
        <h3 className="mb-4 sm:mb-5 lg:mb-6 text-lg sm:text-xl font-semibold text-white">Difficulty Progression</h3>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={difficultyData} margin={{ top: 8, right: 0, left: -16, bottom: 0 }}>
            <CartesianGrid strokeDasharray="4 4" stroke="rgba(255,255,255,0.08)" />
            <XAxis dataKey="name" tick={{ fill: "#94a3b8", fontSize: 12 }} />
            <YAxis tick={{ fill: "#94a3b8", fontSize: 12 }} domain={[1, 3]} tickFormatter={(value) => (value === 1 ? "Easy" : value === 2 ? "Medium" : "Hard")} />
            <Tooltip contentStyle={{ background: "#0f172a", borderColor: "rgba(148,163,184,0.2)", color: "#fff" }} />
            <Legend wrapperStyle={{ color: "#94a3b8" }} />
            <Line type="monotone" dataKey="value" stroke="#22d3ee" strokeWidth={3} dot={{ r: 5 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <div className="rounded-xl sm:rounded-2xl lg:rounded-[2rem] border border-white/10 bg-slate-950/90 p-4 sm:p-5 lg:p-6 shadow-2xl shadow-slate-950/15 lg:col-span-2">
        <h3 className="mb-4 sm:mb-5 lg:mb-6 text-lg sm:text-xl font-semibold text-white">Recent Quiz History</h3>
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={subjectData} margin={{ top: 8, right: 0, left: -16, bottom: 0 }}>
            <CartesianGrid strokeDasharray="4 4" stroke="rgba(255,255,255,0.08)" />
            <XAxis dataKey="name" tick={{ fill: "#94a3b8", fontSize: 12 }} />
            <YAxis tick={{ fill: "#94a3b8", fontSize: 12 }} />
            <Tooltip contentStyle={{ background: "#0f172a", borderColor: "rgba(148,163,184,0.2)", color: "#fff" }} />
            <Bar dataKey="score" fill="#f472b6">
              {subjectData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={index % 2 === 0 ? "#38bdf8" : "#a78bfa"} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
