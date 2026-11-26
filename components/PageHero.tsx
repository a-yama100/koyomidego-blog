import { Container } from './Container'
interface PageHeroProps {
  title: string
  subtitle?: string
  // 本文の Container と同じ幅にそろえる（2026-11-26）
  size?: 'sm' | 'md' | 'lg' | 'full'
}
export function PageHero({ title, subtitle, size = 'lg' }: PageHeroProps) {
  return (
    <section className="bg-indigo-950 text-white py-5">
      <Container size={size}>
        <h1 className="text-xl md:text-2xl font-bold text-center">{title}</h1>
        {subtitle && (
          <p className="text-sm text-indigo-200 text-center mt-1">{subtitle}</p>
        )}
      </Container>
    </section>
  )
}
