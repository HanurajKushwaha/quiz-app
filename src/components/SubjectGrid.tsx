'use client';

import { subjects } from "@/data/subjects";
import { SubjectCard } from "@/components/SubjectCard";

export function SubjectGrid() {
  return (
    <section className="grid gap-4 sm:gap-5 md:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
      {subjects.map((subject) => (
        <SubjectCard key={subject.slug} subject={subject} />
      ))}
    </section>
  );
}
