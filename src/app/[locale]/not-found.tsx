import { ArrowLeft } from 'lucide-react'
import { getTranslations } from 'next-intl/server'
import { Link } from '@/i18n/routing'

export default async function NotFound() {
  const t = await getTranslations('notFound')
  return (
    <main
      id="main"
      className="min-h-screen flex flex-col items-center justify-center px-6 text-center"
    >
      <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-gold mb-4">
        {t('eyebrow')}
      </span>
      <h1 className="font-title title-accent text-7xl sm:text-9xl mb-4">
        {t('title')}
      </h1>
      <p className="text-muted-foreground max-w-md mb-10">{t('description')}</p>
      <Link
        href="/"
        className="font-mono inline-flex items-center gap-3 px-6 py-3 border border-gold/30 hover:bg-gold hover:text-background text-gold text-[11px] uppercase tracking-[0.18em] font-medium transition-all duration-300"
      >
        <ArrowLeft size={14} className="rtl:rotate-180" />
        {t('back')}
      </Link>
    </main>
  )
}
