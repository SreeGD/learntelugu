import { notFound } from 'next/navigation'
import ModuleOverviewClient from './ModuleOverviewClient'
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
  return Object.keys(moduleMap).map((slug) => ({ slug }))
}

interface PageProps {
  params: Promise<{ slug: string }>
}

export default async function ModulePage({ params }: PageProps) {
  const { slug } = await params
  const data = moduleMap[slug]
  if (!data) notFound()
  return <ModuleOverviewClient module={data as unknown as Module} />
}
