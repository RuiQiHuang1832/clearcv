'use client'

import { type ContentTitle } from '@/app/editor/ContentList'
import { useResume } from '@/app/editor/resume-store'
import { type EntryOf, type TemplateId } from '@/app/editor/types'
import { Paper } from '@/app/preview/Paper'
import { Stack } from '@/components/ui/stack'
import lazy from 'next/dynamic'
import {
  startTransition,
  Suspense,
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react'
const Placeholder = () => (
  <div className="p-4 text-center text-muted-foreground">Template coming soon...</div>
)

const templateComponents = {
  Modern: lazy(() => import('@/app/(editor)/templates').then((m) => ({ default: m.Modern }))),
  Basic: lazy(() => import('@/app/(editor)/templates').then((m) => ({ default: m.Basic }))),
  Classic: lazy(() => import('@/app/(editor)/templates').then((m) => ({ default: m.Classic }))),
  // 👇 Stub out missing ones
  Professional: lazy(() => Promise.resolve({ default: Placeholder })),
  Minimalist: lazy(() => Promise.resolve({ default: Placeholder })),
  Creative: lazy(() => Promise.resolve({ default: Placeholder })),
}

export default function Preview() {
  const { state } = useResume()
  const main = state.resumes[state.selectedResumeId].entriesById['main']
    ?.data as EntryOf<'Main'>['data']

  // --- Derive ordered blocks & their data in display order ---
  const blocks = useMemo<ContentTitle[]>(
    () =>
      state.resumes[state.selectedResumeId].blockOrder
        .filter((id) => state.resumes[state.selectedResumeId].blocksById[id].title !== 'Main')
        .map((id) => state.resumes[state.selectedResumeId].blocksById[id].title as ContentTitle),
    [
      state.resumes, state.selectedResumeId,
    ]
  )
  console.log('IN PREVIEW')
  const data = useMemo(() => {
    const entriesKeyed = state.resumes[state.selectedResumeId].blockOrder
      .filter((id) => state.resumes[state.selectedResumeId].blocksById[id].title !== 'Main')
      .map((id) => ({ [id]: state.resumes[state.selectedResumeId].blocksById[id].entryIds }))

    return entriesKeyed.map((entry) => {
      const key = Object.keys(entry)[0]
      return entry[key].map((eid) => state.resumes[state.selectedResumeId].entriesById[eid]?.data)
    })
  }, [
    state.resumes, state.selectedResumeId,
  ])

  // --- Layout constants ---
  const PAGE_BOUNDARY = 935 // px of page content area (not including Paper’s outer chrome)
  const SHRINK_HYSTERESIS = 20 // px slack/height change before we reflow to avoid thrash

  // --- Pagination state ---
  // "splits" are frozen page counts; "candidate" is how many items we're currently trying to fit on the last (measuring) page.
  const [splits, setSplits] = useState<number[]>([])
  const [candidate, setCandidate] = useState<number>(blocks.length) // start optimistic

  // How many are frozen, how many remain to place, and effective candidate for this pass.
  const used = splits.reduce((a, b) => a + b, 0)
  const remaining = Math.max(0, blocks.length - used)
  const effectiveCandidate = Math.max(1, Math.min(candidate, remaining))
  const isFitting = remaining > 0

  // Build counts to render: all frozen pages + the measuring page (when fitting).
  const countsForRender = useMemo(
    () => (isFitting ? [...splits, effectiveCandidate] : splits),
    [isFitting, splits, effectiveCandidate]
  )

  // Turn counts into page slices.
  const pages = useMemo(() => {
    let start = 0
    return countsForRender.map((count) => {
      const end = start + count
      const page = {
        blocks: blocks.slice(start, end),
        data: data.slice(start, end),
      }
      start = end
      return page
    })
  }, [countsForRender, blocks, data])

  // --- Refs & cleanup ---
  const pageRefs = useRef<HTMLDivElement[]>([])
  const measureRef = useRef<HTMLDivElement | null>(null)
  const resetRaf = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (resetRaf.current != null) cancelAnimationFrame(resetRaf.current)
    }
  }, [])

  // --- Maps tracking last known overflow/height per page to decide when to reflow ---
  const lastOverflowMap = useRef<Map<number, boolean | null>>(new Map())
  const lastHeightMap = useRef<Map<number, number>>(new Map())
  const resettingRef = useRef(false)

  // When a fitting cycle completes, clear baselines so the next cycle re-inits cleanly.
  useEffect(() => {
    if (!isFitting) {
      lastOverflowMap.current.clear()
      lastHeightMap.current.clear()
    }
  }, [isFitting, pages.length])

  // If a new fitting cycle starts, allow resets again.
  useEffect(() => {
    if (isFitting) resettingRef.current = false
  }, [isFitting])
  const lastBlocksKey = useRef<string>('')

  useEffect(() => {
    // Key that changes if titles or order change;
    const key = blocks.join('|') // or state.blockOrder.join('|')

    if (key !== lastBlocksKey.current) {
      lastBlocksKey.current = key
      // Full restart so earlier pages can backfill space
      startTransition(() => {
        setSplits([])
        setCandidate(blocks.length) // optimistic first pass again
      })
    }
  }, [blocks])

  // --- Measurement loop (runs only while fitting) ---
  useLayoutEffect(() => {
    if (!isFitting) return
    const box = measureRef.current
    if (!box) return

    // Measure the same element that visually clips to one page
    const fits = box.scrollHeight <= PAGE_BOUNDARY

    // If it doesn't fit and we can reduce the candidate, do that.
    if (!fits && effectiveCandidate > 1) {
      setCandidate((n) => Math.max(1, n - 1))
      return
    }

    // If it fits, freeze this page and move on.
    setSplits((prev) => [...prev, effectiveCandidate])
    const nextRemaining = remaining - effectiveCandidate
    if (nextRemaining > 0) {
      setCandidate(nextRemaining) // try to fit all of the rest next
    }
  }, [isFitting, effectiveCandidate, remaining, PAGE_BOUNDARY])

  // --- Observe all rendered pages when not fitting, to decide when to reflow/backfill ---
  useEffect(() => {
    if (isFitting) return // don’t observe while we’re actively fitting

    const maybeReset = () => {
      if (resettingRef.current) return
      resettingRef.current = true
      if (resetRaf.current != null) cancelAnimationFrame(resetRaf.current)
      resetRaf.current = requestAnimationFrame(() => {
        lastOverflowMap.current.clear()
        lastHeightMap.current.clear()
        startTransition(() => {
          setSplits([])
          setCandidate(blocks.length)
        })
      })
    }

    const observers: ResizeObserver[] = []
    const els = pageRefs.current.slice(0, pages.length)

    els.forEach((el, idx) => {
      if (!el) return
      const ro = new ResizeObserver(() => {
        const h = el.scrollHeight
        const overflow = h > PAGE_BOUNDARY

        const prevOverflow = lastOverflowMap.current.get(idx) ?? null
        const prevH = lastHeightMap.current.get(idx)

        // Initialize baselines
        if (prevOverflow === null || prevH === undefined) {
          lastOverflowMap.current.set(idx, overflow)
          lastHeightMap.current.set(idx, h)
          return
        }

        // 1) If any page crosses into overflow -> must reflow.
        const crossedToOverflow = !prevOverflow && overflow

        // 2) If a page was overflowing and now fits with enough slack -> reflow.
        const slack = PAGE_BOUNDARY - h
        const overflowClearedWithSlack = prevOverflow && !overflow && slack >= SHRINK_HYSTERESIS

        // 3) **NEW**: If a page’s height decreased significantly (created slack)
        // even though it was already fitting, we should reflow to backfill.
        const heightDrop = prevH - h
        const significantShrinkWhileFitting =
          !prevOverflow && !overflow && heightDrop >= SHRINK_HYSTERESIS

        if (crossedToOverflow || overflowClearedWithSlack || significantShrinkWhileFitting) {
          maybeReset()
        }

        lastOverflowMap.current.set(idx, overflow)
        lastHeightMap.current.set(idx, h)
      })
      ro.observe(el)
      observers.push(ro)
    })

    return () => {
      observers.forEach((o) => o.disconnect())
    }
  }, [isFitting, pages.length, PAGE_BOUNDARY, SHRINK_HYSTERESIS, blocks.length])

  const TemplateWrapper = ({
    children,
    onLoad,
  }: {
    children: React.ReactNode
    onLoad: () => void
  }) => {
    useEffect(() => {
      onLoad()
    }, [onLoad])

    return <>{children}</>
  }
  const handleTemplateLoad = useCallback(() => {
    // toast.success(`${state.templateId} loaded successfully!`)
  }, [state.resumes[state.selectedResumeId].templateId])

  const Template = state.resumes[state.selectedResumeId].templateId
    ? templateComponents[state.resumes[state.selectedResumeId].templateId as TemplateId]
    : null
  if (!Template) {
    return (
      <div className="p-4 text-center text-red-500">
        Something went wrong. No template exists for this format.
      </div>
    )
  }

  // --- Render ---
  return (
    <Stack direction="col" align="center" className="w-full" gap={6}>
      {pages.map((_, i) => {
        const isLast = i === pages.length - 1
        const isMeasuringLast = isFitting && isLast

        return (
          <Paper key={i}>
            <div
              ref={(node) => {
                // keep array clean
                if (!node) {
                  pageRefs.current.splice(i, 1)
                  if (isMeasuringLast) measureRef.current = null
                  return
                }
                pageRefs.current[i] = node
                if (isMeasuringLast) measureRef.current = node
              }}
              className="h-full "
            >
              <Suspense
                fallback={
                  <div className="p-4 text-center text-muted-foreground">Loading template...</div>
                }
              >
                <TemplateWrapper onLoad={handleTemplateLoad}>
                  <Template
                    firstPage={i === 0}
                    additionalFields={state.resumes[state.selectedResumeId]?.additionalFields}
                    name={main?.name}
                    title={main?.title}
                    email={main?.email}
                    phone={main?.phone}
                    location={main?.location}
                    website={main?.website}
                    linkedin={main?.linkedin}
                    visaStatus={main?.visaStatus}
                    maritalStatus={main?.maritalStatus}
                    portfolio={main?.portfolio}
                    twitter={main?.twitter}
                    blog={main?.blog}
                    github={main?.github}
                    blocks={pages[i]?.blocks}
                    data={pages[i]?.data}
                  />
                </TemplateWrapper>
              </Suspense>
            </div>
          </Paper>
        )
      })}
    </Stack>
  )
}
