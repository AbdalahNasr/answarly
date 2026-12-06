import { Skeleton } from "@/components/ui/skeleton"

function SkeletonStatus({
  label,
  children,
}: {
  label: string
  children: React.ReactNode
}) {
  return (
    <div role="status" aria-label={label} aria-busy="true">
      <span className="sr-only">{label}</span>
      <div aria-hidden="true">{children}</div>
    </div>
  )
}

export function QuizSkeleton({ label = "Loading questions..." }: { label?: string }) {
  return (
    <SkeletonStatus label={label}>
      <section className="container mx-auto max-w-5xl px-4 py-10 md:px-6 md:py-16">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div className="space-y-3">
            <Skeleton className="h-9 w-36" />
            <div className="flex gap-3">
              <Skeleton className="h-7 w-24 rounded-full" />
              <Skeleton className="h-7 w-28 rounded-full" />
            </div>
          </div>
          <div className="flex gap-2">
            <Skeleton className="h-10 w-32 rounded-full" />
            <Skeleton className="h-10 w-24 rounded-full" />
          </div>
        </div>
        <div className="mt-8 flex justify-between">
          <Skeleton className="h-5 w-32" />
          <Skeleton className="h-5 w-16" />
        </div>
        <div className="mt-4 rounded-2xl border border-white/60 bg-white/80 p-6 shadow-sm dark:border-white/10 dark:bg-white/5 md:p-8">
          <Skeleton className="mb-6 h-7 w-3/4" />
          <div className="space-y-3">
            {[0, 1, 2, 3].map((item) => (
              <Skeleton key={item} className="h-14 w-full rounded-xl" />
            ))}
          </div>
        </div>
        <div className="mt-4 flex justify-end">
          <Skeleton className="h-10 w-28 rounded-full" />
        </div>
      </section>
    </SkeletonStatus>
  )
}

export function QuestionCardSkeleton() {
  return (
    <div className="rounded-xl border border-white/60 bg-white/90 p-6 dark:border-white/10 dark:bg-white/5">
      <div className="mb-3 flex gap-2">
        <Skeleton className="h-6 w-16" />
        <Skeleton className="h-6 w-20" />
        <Skeleton className="h-6 w-24" />
      </div>
      <Skeleton className="mb-3 h-6 w-full" />
      <Skeleton className="mb-2 h-4 w-3/4" />
      <Skeleton className="h-4 w-1/2" />
    </div>
  )
}

export function QuestionListSkeleton() {
  return (
    <SkeletonStatus label="Loading your questions...">
      <main className="min-h-[70vh] bg-gradient-to-b from-indigo-50/30 via-white to-white p-6 dark:from-black dark:via-slate-900">
        <div className="mx-auto max-w-6xl">
          <div className="mb-6 space-y-2">
            <Skeleton className="h-8 w-48" />
            <Skeleton className="h-4 w-64" />
          </div>
          <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-4">
            {[0, 1, 2, 3].map((item) => (
              <div key={item} className="rounded-lg border border-white/60 bg-white/90 p-4 dark:border-white/10 dark:bg-white/5">
                <Skeleton className="mb-2 h-8 w-16" />
                <Skeleton className="h-4 w-24" />
              </div>
            ))}
          </div>
          <div className="mb-6 rounded-lg border border-white/60 bg-white/90 p-6 dark:border-white/10 dark:bg-white/5">
            <Skeleton className="mb-4 h-6 w-20" />
            <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
              {[0, 1, 2, 3].map((item) => <Skeleton key={item} className="h-10" />)}
            </div>
          </div>
          <div className="space-y-4">
            {[0, 1, 2].map((item) => <QuestionCardSkeleton key={item} />)}
          </div>
        </div>
      </main>
    </SkeletonStatus>
  )
}

export function QuizSetupSkeleton() {
  return (
    <SkeletonStatus label="Loading quiz setup...">
      <main className="min-h-screen bg-background">
        <header className="border-b border-white/5 bg-card/60 px-6 py-8">
          <div className="mx-auto flex max-w-5xl items-center justify-between">
            <div className="space-y-3">
              <Skeleton className="h-10 w-56" />
              <Skeleton className="h-3 w-64" />
            </div>
            <Skeleton className="h-16 w-40 rounded-2xl" />
          </div>
        </header>
        <div className="mx-auto max-w-5xl space-y-8 p-6 lg:p-12">
          <div className="rounded-3xl border border-white/5 bg-card/80 p-8">
            <Skeleton className="mb-6 h-7 w-52" />
            <div className="grid gap-8 md:grid-cols-2">
              <Skeleton className="h-52 rounded-2xl" />
              <Skeleton className="h-52 rounded-2xl" />
            </div>
          </div>
          <div className="rounded-3xl border border-white/5 bg-card/80 p-8">
            <Skeleton className="mb-6 h-7 w-48" />
            <div className="grid gap-4 md:grid-cols-2">
              {[0, 1, 2, 3].map((item) => <Skeleton key={item} className="h-12 rounded-xl" />)}
            </div>
          </div>
        </div>
      </main>
    </SkeletonStatus>
  )
}

export const DashboardSkeleton = QuizSetupSkeleton

export function AuthFormSkeleton() {
  return (
    <SkeletonStatus label="Loading account form...">
      <main className="flex min-h-[70vh] items-center justify-center px-4 py-12">
        <div className="w-full max-w-md rounded-2xl border border-white/60 bg-white/90 p-8 shadow-sm dark:border-white/10 dark:bg-white/5">
          <div className="mb-8 space-y-3">
            <Skeleton className="mx-auto h-9 w-48" />
            <Skeleton className="mx-auto h-4 w-64" />
          </div>
          <div className="space-y-5">
            {[0, 1, 2].map((item) => (
              <div key={item} className="space-y-2">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-11 w-full rounded-lg" />
              </div>
            ))}
            <Skeleton className="h-11 w-full rounded-lg" />
            <Skeleton className="mx-auto h-4 w-36" />
          </div>
        </div>
      </main>
    </SkeletonStatus>
  )
}

export function LeaderboardSkeleton() {
  return (
    <SkeletonStatus label="Loading leaderboard...">
      <main className="container mx-auto min-h-[50vh] px-4 py-16 md:px-6 md:py-20">
        <div className="mb-8 flex items-center justify-between">
          <Skeleton className="h-10 w-56" />
          <Skeleton className="h-10 w-28 rounded-full" />
        </div>
        <div className="overflow-hidden rounded-2xl border border-white/60 bg-white/90 dark:border-white/10 dark:bg-white/5">
          <div className="space-y-3 border-b p-6">
            <Skeleton className="h-7 w-48" />
            <Skeleton className="h-4 w-72" />
          </div>
          <div className="space-y-5 p-6">
            {[0, 1, 2, 3, 4].map((item) => (
              <div key={item} className="grid grid-cols-4 gap-4">
                {[0, 1, 2, 3].map((column) => <Skeleton key={column} className="h-5" />)}
              </div>
            ))}
          </div>
        </div>
      </main>
    </SkeletonStatus>
  )
}

export function ResultsSkeleton() {
  return (
    <SkeletonStatus label="Loading quiz results...">
      <main className="container mx-auto max-w-5xl px-4 py-16 md:px-6">
        <div className="mb-8 flex items-center justify-between">
          <div className="space-y-3">
            <Skeleton className="h-10 w-56" />
            <div className="flex gap-2">
              <Skeleton className="h-6 w-24 rounded-full" />
              <Skeleton className="h-6 w-24 rounded-full" />
            </div>
          </div>
          <Skeleton className="h-10 w-36 rounded-full" />
        </div>
        <div className="mb-8 rounded-2xl border border-white/60 bg-white/90 p-8 dark:border-white/10 dark:bg-white/5">
          <Skeleton className="mb-6 h-8 w-40" />
          <Skeleton className="h-14 w-32" />
        </div>
        <div className="space-y-4">
          {[0, 1, 2].map((item) => <QuestionCardSkeleton key={item} />)}
        </div>
      </main>
    </SkeletonStatus>
  )
}

export function QuestionEditorSkeleton() {
  return (
    <SkeletonStatus label="Loading question editor...">
      <main className="min-h-screen bg-[#0A0B1A] p-6 text-white">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex justify-between gap-6">
            <Skeleton className="h-10 w-64" />
            <Skeleton className="h-10 w-64" />
          </div>
          <div className="mx-auto max-w-4xl space-y-6">
            <Skeleton className="h-40 rounded-2xl" />
            <Skeleton className="h-56 rounded-2xl" />
            <Skeleton className="h-12 w-40 rounded-xl" />
          </div>
        </div>
      </main>
    </SkeletonStatus>
  )
}
