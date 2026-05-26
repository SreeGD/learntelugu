import { notFound } from 'next/navigation'
import LessonPlayer from '@/components/lesson/LessonPlayer'
import familyData from '@/data/modules/01-family.json'
import collegeData from '@/data/modules/02-college.json'
import sportsData from '@/data/modules/03-sports.json'
import spiritualityData from '@/data/modules/04-spirituality.json'
import foodData from '@/data/modules/05-food.json'
import emotionsData from '@/data/modules/06-emotions.json'
import type { Module } from '@/types'

const moduleMap: Record<string, unknown> = {
  '01-family': familyData,
  '02-college': collegeData,
  '03-sports': sportsData,
  '04-spirituality': spiritualityData,
  '05-food': foodData,
  '06-emotions': emotionsData,
}

export function generateStaticParams() {
  return Object.entries(moduleMap).flatMap(([slug, data]) =>
    (data as unknown as Module).lessons.map((lesson) => ({
      slug,
      lessonId: lesson.id,
    })),
  )
}

interface PageProps {
  params: Promise<{ slug: string; lessonId: string }>
}

export default async function LessonPage({ params }: PageProps) {
  const { slug, lessonId } = await params
  const data = moduleMap[slug]
  if (!data) notFound()

  const module = data as unknown as Module
  const lesson = module.lessons.find((l) => l.id === lessonId)
  if (!lesson) notFound()

  return <LessonPlayer lesson={lesson} moduleSlug={slug} />
}
