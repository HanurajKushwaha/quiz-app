'use client';

import { subjects } from "@/data/subjects";
import { SubjectCard } from "@/components/SubjectCard";

export function SubjectGrid() {
  return (
    <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {subjects.map((subject) => (
        <SubjectCard key={subject.slug} subject={subject} />
      ))}
    </section>
  );
}
