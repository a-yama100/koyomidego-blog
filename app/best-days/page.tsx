import { BestDaysView } from '@/components/BestDaysView'
import { Container } from '@/components/Container'

export const metadata = {
  title: '吉日一覧 - 目的別のおすすめ日',
  description: '起業や引越し、口座開設、結婚など、目的ごとに向いている吉日を探せます。',
}

export default function BestDaysPage() {
  return (
    <>
      <section className="pt-6">
        <Container>
          {/* 背景の帯も本文の幅に収める（2026-11-27） */}
          <div className="bg-indigo-950 text-white rounded-2xl px-6 py-10">
            <h1 className="text-2xl md:text-3xl font-bold text-center">
              {'吉日一覧'}
            </h1>
            <p className="text-indigo-200 text-center mt-2">
              {'目的ごとに向いている日を探せます'}
            </p>
          </div>
        </Container>
      </section>
      <Container className="py-8">
        <BestDaysView />
      </Container>
    </>
  )
}
