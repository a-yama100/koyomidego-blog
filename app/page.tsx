import { Metadata } from 'next'

export const dynamic = 'force-dynamic'

// 2026-11-26: 日本語のサイトなのに、トップだけ英語の title・description になっていたので日本語にした
export const metadata: Metadata = {
  title: { absolute: '暦でゴー！ - 吉日・ボイドタイムカレンダー' },
  description: '六曜・一粒万倍日・天赦日・寅の日・巳の日・ボイドタイムなど、縁起のいい日をカレンダーで確認できます。起業や引越し、口座開設などに向く日もわかります。',
  alternates: { canonical: '/' },
  openGraph: {
    title: '暦でゴー！ - 吉日・ボイドタイムカレンダー',
    description: '六曜・吉日・ボイドタイムをカレンダーで確認できる無料ツールです。',
    url: 'https://koyomi.phaiworks.com',
    type: 'website',
  },
}

import Link from 'next/link'
import Image from 'next/image'
import { Container } from '@/components/Container'
import { YearMonthPicker } from '@/components/YearMonthPicker'
import { MiniCalendar } from '@/components/MiniCalendar'
import { CurrentMonthLink } from '@/components/CurrentMonthLink'

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="pt-6 pb-6">
        <Container>
          {/* 背景の帯も本文の幅に収める（2026-11-27） */}
          <div className="text-center bg-indigo-950 text-white rounded-2xl px-4 sm:px-8 py-8 pb-10">
            <h1 className="text-3xl md:text-4xl font-bold mb-3">
              {'暦でゴー！'}
            </h1>
            <Image
              src="/media/hero.webp"
              alt="三日月と鳥居の夜空の下、吉日に印を付けたカレンダーと梅の花・お茶・引越しの箱を置いた机のイラスト"
              width={1600}
              height={679}
              priority
              sizes="(min-width: 1152px) 1104px, 100vw"
              className="w-full h-auto rounded-xl mb-5"
            />
            <p className="text-base text-indigo-200 mb-6 max-w-2xl mx-auto">
              {'吉日・六曜・ボイドタイムをカレンダーで確認できます。'}
              <br />
              {'起業や引越し、口座開設などに向く日を探してみてください。'}
            </p>
            {/* Year/Month Picker */}
            <YearMonthPicker />
          </div>
        </Container>
      </section>

      {/* Mini Calendar */}
      <section className="py-10 bg-gray-50">
        <Container>
          <MiniCalendar />
        </Container>
      </section>

      {/* Quick links */}
      <section className="py-6 bg-white border-b border-gray-100">
        <Container>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <CurrentMonthLink
              className="inline-flex items-center justify-center px-8 py-3 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition-colors"
            >
              {'今月の詳細カレンダー'}
            </CurrentMonthLink>
            <Link
              href="/best-days"
              className="inline-flex items-center justify-center px-8 py-3 border-2 border-indigo-600 text-indigo-600 font-semibold rounded-lg hover:bg-indigo-50 transition-colors"
            >
              {'吉日ランキング'}
            </Link>
          </div>
        </Container>
      </section>

      {/* Features */}
      <section className="py-16">
        <Container>
          <h2 className="text-2xl font-bold text-center mb-12">{'暦でゴー！の特徴'}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <CurrentMonthLink className="text-center p-6 bg-indigo-50 rounded-xl hover:bg-indigo-100 hover:shadow-md transition-all group">
              <div className="text-4xl mb-4">📅</div>
              <h3 className="text-lg font-bold mb-2 group-hover:text-indigo-700">{'吉日カレンダー'}</h3>
              <p className="text-gray-600 text-sm">
                {'一粒万倍日・天赦日・寅の日・巳の日・甲子の日・辰の日など、縁起のいい日を一目で確認できます。'}
              </p>
            </CurrentMonthLink>
            <Link href="/about#void" className="text-center p-6 bg-purple-50 rounded-xl hover:bg-purple-100 hover:shadow-md transition-all group">
              <div className="text-4xl mb-4">🌙</div>
              <h3 className="text-lg font-bold mb-2 group-hover:text-purple-700">{'ボイドタイム表示'}</h3>
              <p className="text-gray-600 text-sm">
                {'月のボイドタイム（空白の時間）を表示します。新しいことを始めるのに向かない時間帯がわかります。'}
              </p>
            </Link>
            <Link href="/best-days" className="text-center p-6 bg-amber-50 rounded-xl hover:bg-amber-100 hover:shadow-md transition-all group">
              <div className="text-4xl mb-4">🏆</div>
              <h3 className="text-lg font-bold mb-2 group-hover:text-amber-700">{'目的別のおすすめ日'}</h3>
              <p className="text-gray-600 text-sm">
                {'起業や引越し、口座開設、結婚など、目的ごとに向いている日をランキングで紹介します。'}
              </p>
            </Link>
          </div>
        </Container>
      </section>
    </>
  )
}
