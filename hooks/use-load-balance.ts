"use client"

import { useCallback, useMemo, useRef, useState } from "react"

export type LoadStage = "idle" | "fetching" | "processing" | "rendering" | "complete"

export interface LoadBalanceState {
  isLoading: boolean
  progress: number
  stage: LoadStage
  substages: Record<string, { loaded: boolean; progress: number }>
}

interface LoadTask {
  id: number
  progress: number
  stage: Exclude<LoadStage, "idle" | "complete">
}

interface LoadTasks {
  active: Record<string, LoadTask>
  completed: Record<string, { loaded: true; progress: 100 }>
}

const stageOrder: Record<Exclude<LoadStage, "idle" | "complete">, number> = {
  fetching: 0,
  processing: 1,
  rendering: 2,
}

export function useLoadBalance() {
  const [tasks, setTasks] = useState<LoadTasks>({ active: {}, completed: {} })
  const taskSequence = useRef(0)

  const startTask = useCallback((key: string, stage: LoadTask["stage"] = "fetching") => {
    const taskId = ++taskSequence.current
    setTasks((current) => {
      const completed = { ...current.completed }
      delete completed[key]
      return {
        active: { ...current.active, [key]: { id: taskId, progress: 0, stage } },
        completed,
      }
    })

    return {
      update(progress: number, nextStage?: LoadTask["stage"]) {
        setTasks((current) => {
          const task = current.active[key]
          if (!task || task.id !== taskId) return current
          return {
            ...current,
            active: {
              ...current.active,
              [key]: {
                ...task,
                progress: Math.max(0, Math.min(100, progress)),
                stage: nextStage || task.stage,
              },
            },
          }
        })
      },
      complete() {
        setTasks((current) => {
          const task = current.active[key]
          if (!task || task.id !== taskId) return current
          const active = { ...current.active }
          delete active[key]
          return {
            ...current,
            active,
            completed: {
              ...current.completed,
              [key]: { loaded: true, progress: 100 },
            },
          }
        })
      },
    }
  }, [])

  const state = useMemo<LoadBalanceState>(() => {
    const activeTasks = Object.values(tasks.active)
    const completedTasks = Object.keys(tasks.completed).length
    const totalTasks = activeTasks.length + completedTasks
    const substages = Object.fromEntries(
      [
        ...Object.entries(tasks.completed),
        ...Object.entries(tasks.active).map(([key, task]) => [
          key,
          { loaded: false, progress: task.progress },
        ]),
      ],
    )

    if (activeTasks.length === 0) {
      return {
        isLoading: false,
        progress: completedTasks > 0 ? 100 : 0,
        stage: completedTasks > 0 ? "complete" : "idle",
        substages,
      }
    }

    const stage = activeTasks.reduce((earliest, task) => (
      stageOrder[task.stage] < stageOrder[earliest] ? task.stage : earliest
    ), activeTasks[0].stage)

    return {
      isLoading: true,
      progress: Math.round(
        (activeTasks.reduce((sum, task) => sum + task.progress, 0) + completedTasks * 100) / totalTasks,
      ),
      stage,
      substages,
    }
  }, [tasks])

  return { state, startTask }
}
