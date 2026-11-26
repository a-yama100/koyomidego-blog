import { Container } from '@/components/Container'
import { PageHero } from '@/components/PageHero'
import Link from 'next/link'

export const metadata = {
  title: '暦について',
  description: '六曜・吉日・ボイドタイムなど、暦の基本情報を解説します。',
}

const sections = [
  {
    id: 'rokuyo',
    title: '六曜とは',
    color: 'border-indigo-400 bg-indigo-50',
    titleColor: 'text-indigo-800',
    content: '六曜（ろくよう）は、暦に書かれる、その日の吉凶の目安です。「大安」「友引」「先勝」「先負」「仏滅」「赤口」の6種類があり、旧暦の日付から決まります。結婚式やお祝いごとには「大安」が好まれます。',
  },
  {
    id: 'ichiryuu',
    title: '一粒万倍日',
    color: 'border-amber-400 bg-amber-50',
    titleColor: 'text-amber-800',
    content: '一粒の籾（もみ）が万倍に実るという意味の吉日です。新しいことを始めるのに向いていて、開業・開店・買い物などによい日とされます。ただし、借金や人の悪口は、苦労まで万倍になるといわれるので避けましょう。',
  },
  {
    id: 'tensha',
    title: '天赦日',
    color: 'border-yellow-400 bg-yellow-50',
    titleColor: 'text-yellow-800',
    content: '天がすべての罪を赦（ゆる）す日とされ、暦の上でいちばんの吉日です。年に5～6回しかない貴重な日で、この日に始めたことはうまくいくといわれます。開業・結婚・引越しなど、大きなことを始めるのに向いています。',
  },
  {
    id: 'tora',
    title: '寅の日',
    color: 'border-orange-400 bg-orange-50',
    titleColor: 'text-orange-800',
    content: '虎は遠くまで出かけても必ず戻ってくるといわれ、旅立ちや金運によい日です。使ったお金も戻ってくるとされます。毘沙門天をまつる寺社にお参りするのもおすすめです。',
  },
  {
    id: 'mi',
    title: '巳の日・己巳の日',
    color: 'border-emerald-400 bg-emerald-50',
    titleColor: 'text-emerald-800',
    content: '弁財天と縁のある日で、金運や財運によい縁起のいい日です。弁財天の使いとされる白蛇にお願いごとをすると、弁財天に届けてくれるといわれます。60日に1回めぐる「己巳（つちのとみ）の日」は、巳の日の中でも特に金運によい日とされます。',
  },
  {
    id: 'kinoe',
    title: '甲子の日',
    color: 'border-blue-400 bg-blue-50',
    titleColor: 'text-blue-800',
    content: '大黒天と縁のある日で、財運・金運・商売繁盛によい吉日です。この日に始めたことは長続きするといわれ、縁結びにもよい日です。大黒天をまつる寺社にお参りするのもおすすめです。',
  },
  {
    id: 'tatsu',
    title: '辰の日',
    color: 'border-cyan-400 bg-cyan-50',
    titleColor: 'text-cyan-800',
    content: '龍神さまと縁のある日で、金運・商売繁盛・仕事運によい日とされます。龍神さまをまつる神社にお参りして、お願いごとをするのによい日です。',
  },
  {
    id: 'void',
    title: 'ボイドタイムとは',
    color: 'border-red-400 bg-red-50',
    titleColor: 'text-red-800',
    content: 'ボイドタイム（Void of Course Moon）は、西洋占星術の考え方です。月が今いる星座で、ほかの惑星と最後に主な角度（アスペクト）を作ってから、次の星座に入るまでの時間を指します。この時間は、新しいことを始めるのに向かないとされます。当サイトでは、天文計算のライブラリ（Skyfield）で時刻を計算しています。',
  },
  {
    id: 'fuseijoubi',
    title: '不成就日とは',
    color: 'border-gray-400 bg-gray-50',
    titleColor: 'text-gray-800',
    content: '何ごともうまくいかないとされる凶日です。吉日と重なると、吉日のよさが半分になるといわれます。当サイトでは、不成就日と重なる吉日のスコアを自動で下げています。',
  },
  {
    id: 'score',
    title: 'スコアについて',
    color: 'border-indigo-400 bg-indigo-50',
    titleColor: 'text-indigo-800',
    content: '当サイトのスコアは、吉日の種類・六曜・不成就日・月の満ち欠けなどをまとめて点数にした、独自の目安です。起業・金運・引越し・結婚・旅行の行動ごとに、重視する項目を変えて計算しています。参考の情報としてお楽しみください。',
  },
]

export default function AboutPage() {
  return (
    <>
      <PageHero title={'暦について'} subtitle={'吉日・六曜・ボイドタイムの基本を解説'} size="md" />
      <Container size="md" className="py-12">
        <div className="space-y-6">
          {sections.map(s => (
            <div key={s.id} id={s.id} className={'p-6 rounded-xl border-l-4 shadow-sm scroll-mt-24 ' + s.color}>
              <h2 className={'text-xl font-bold mb-3 ' + s.titleColor}>{s.title}</h2>
              <p className="text-gray-700 leading-relaxed">{s.content}</p>
            </div>
          ))}
        </div>
      </Container>
    </>
  )
}
