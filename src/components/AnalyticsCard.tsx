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
    <div className="grid gap-6 xl:grid-cols-[1fr_1fr]">
      <div className="rounded-[2rem] border border-white/10 bg-slate-950/90 p-6 shadow-2xl shadow-slate-950/15">
        <h3 className="mb-6 text-xl font-semibold text-white">Performance Highlights</h3>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-3xl bg-white/5 p-5">
            <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Overall Accuracy</p>
            <p className="mt-3 text-4xl font-semibold text-white">{analytics.accuracy}%</p>
          </div>
          <div className="rounded-3xl bg-white/5 p-5">
            <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Weak Topics</p>
            <p className="mt-3 text-base text-slate-200">{analytics.weakTopics.length ? analytics.weakTopics.join(", ") : "None yet"}</p>
          </div>
        </div>
      </div>
      <div className="rounded-[2rem] border border-white/10 bg-slate-950/90 p-6 shadow-2xl shadow-slate-950/15">
        <h3 className="mb-6 text-xl font-semibold text-white">Difficulty Progression</h3>
        <ResponsiveContainer width="100%" height={220}>
          <LineChart data={difficultyData} margin={{ top: 10, right: 0, left: -16, bottom: 0 }}>
            <CartesianGrid strokeDasharray="4 4" stroke="rgba(255,255,255,0.08)" />
            <XAxis dataKey="name" tick={{ fill: "#94a3b8" }} />
            <YAxis tick={{ fill: "#94a3b8" }} domain={[1, 3]} tickFormatter={(value) => (value === 1 ? "Easy" : value === 2 ? "Medium" : "Hard")} />
            <Tooltip contentStyle={{ background: "#0f172a", borderColor: "rgba(148,163,184,0.2)", color: "#fff" }} />
            <Legend wrapperStyle={{ color: "#94a3b8" }} />
            <Line type="monotone" dataKey="value" stroke="#22d3ee" strokeWidth={3} dot={{ r: 5 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <div className="rounded-[2rem] border border-white/10 bg-slate-950/90 p-6 shadow-2xl shadow-slate-950/15 xl:col-span-2">
        <h3 className="mb-6 text-xl font-semibold text-white">Recent Quiz History</h3>
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={subjectData} margin={{ top: 8, right: 0, left: -16, bottom: 0 }}>
            <CartesianGrid strokeDasharray="4 4" stroke="rgba(255,255,255,0.08)" />
            <XAxis dataKey="name" tick={{ fill: "#94a3b8" }} />
            <YAxis tick={{ fill: "#94a3b8" }} />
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
