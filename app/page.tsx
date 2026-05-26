import HomeClient from './HomeClient'
import { getPhraseOfDay } from '@/lib/phraseOfDay'
import survivalKitData from '@/data/survival-kit.json'
import familyData from '@/data/modules/01-family.json'
import collegeData from '@/data/modules/02-college.json'
import sportsData from '@/data/modules/03-sports.json'
import spiritualityData from '@/data/modules/04-spirituality.json'
import foodData from '@/data/modules/05-food.json'
import emotionsData from '@/data/modules/06-emotions.json'
import type { Module, Phrase } from '@/types'

const modules = [
  familyData,
  collegeData,
  sportsData,
  spiritualityData,
  foodData,
  emotionsData,
] as unknown as Module[]

const phrases = survivalKitData.phrases as Phrase[]
const phraseOfDay = getPhraseOfDay(phrases)

export default function HomePage() {
  return <HomeClient modules={modules} phrases={phrases} phraseOfDay={phraseOfDay} />
}
