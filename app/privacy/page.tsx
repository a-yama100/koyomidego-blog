import { Container } from '@/components/Container'
import { PageHero } from '@/components/PageHero'

export const metadata = { title: 'プライバシーポリシー' }

const items: { title: string; content: string; link?: { href: string; label: string } }[] = [
  { title: '個人情報の取り扱い', content: '当サイト（暦でゴー！）は、ユーザーのプライバシーを尊重し、個人情報の保護に努めます。' },
  { title: '収集する情報', content: '当サイトは、アクセス解析に Google アナリティクスを使っています。そのため、アクセスした日時・IPアドレス・ブラウザの情報・参照元のURLなどを自動で取得することがあります。これらはサイトの改善だけに使い、運営者から第三者に提供することはありません。' },
  { title: '免責事項', content: '当サイトの情報は参考情報であり、その正確性を保証するものではありません。当サイトの利用により生じた損害について、一切の責任を負いません。' },
  { title: 'お問い合わせ', content: 'プライバシーに関するご質問は、運営元の PH AI Works のお問い合わせページからご連絡ください。', link: { href: 'https://www.phaiworks.com/contact', label: 'PH AI Works のお問い合わせページ' } },
]

export default function PrivacyPage() {
  return (
    <>
      <PageHero title={'プライバシーポリシー'} size="md" />
      <Container size="md" className="py-12">
        <div className="space-y-6">
          {items.map((item, i) => (
            <div key={i} className="p-6 bg-white rounded-xl border border-gray-200 shadow-sm">
              <h2 className="text-lg font-bold text-gray-900 mb-3">{item.title}</h2>
              <p className="text-gray-600 leading-relaxed">{item.content}</p>
              {item.link && (
                <p className="mt-2">
                  <a href={item.link.href} target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:text-indigo-800 underline">{item.link.label}</a>
                </p>
              )}
            </div>
          ))}
        </div>
      </Container>
    </>
  )
}
