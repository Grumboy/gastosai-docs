import React from 'react'
import { DocsThemeConfig } from 'nextra-theme-docs'
import { useRouter } from 'next/router'

const config: DocsThemeConfig = {
  logo: (
    <div className="flex items-center gap-2">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
        <path d="M9 11H7v8h2v-8zm4-4h-2v12h2V7zm4-4h-2v16h2V3z" />
      </svg>
      <span className="font-bold">GastosAI</span>
      <span className="text-gray-600">Docs</span>
    </div>
  ),
  project: {
    link: 'https://github.com/Grumboy/gastosai',
  },
  docsRepositoryBase: 'https://github.com/Grumboy/gastosai-docs/tree/main',
  footer: {
    text: (
      <div className="flex w-full flex-col items-center sm:items-start">
        <div>
          <a
            className="flex items-center gap-1 text-current"
            target="_blank"
            rel="noopener noreferrer"
            title="gastosai.com"
            href="https://gastosai.com"
          >
            <span>© {new Date().getFullYear()} GastosAI. Todos los derechos reservados.</span>
          </a>
        </div>
      </div>
    )
  },
  head: function useHead() {
    const { route } = useRouter()
    const socialCard = route === '/' || !route
      ? 'https://gastosai.com/og.jpg'
      : `https://gastosai.com/og${route}.jpg`

    return (
      <>
        <meta name="msapplication-TileColor" content="#fff" />
        <meta name="theme-color" content="#fff" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta httpEquiv="Content-Language" content="es" />
        <meta
          name="description"
          content="Documentación técnica de GastosAI - Gestión inteligente de gastos empresariales para España"
        />
        <meta
          name="og:description"
          content="Documentación técnica de GastosAI - Gestión inteligente de gastos empresariales para España"
        />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:image" content={socialCard} />
        <meta name="twitter:site:domain" content="docs.gastosai.com" />
        <meta name="twitter:url" content="https://docs.gastosai.com" />
        <meta name="og:title" content="GastosAI Docs - Documentación Técnica" />
        <meta name="og:image" content={socialCard} />
        <meta name="apple-mobile-web-app-title" content="GastosAI Docs" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="icon" href="/favicon.png" type="image/png" />
        <link
          rel="icon"
          href="/favicon-dark.svg"
          type="image/svg+xml"
          media="(prefers-color-scheme: dark)"
        />
        <link
          rel="icon"
          href="/favicon-dark.png"
          type="image/png"
          media="(prefers-color-scheme: dark)"
        />
      </>
    )
  },
  useNextSeoProps() {
    const { asPath } = useRouter()
    if (asPath !== '/') {
      return {
        titleTemplate: '%s – GastosAI Docs'
      }
    }
    return {
      title: 'GastosAI Docs - Documentación Técnica'
    }
  },
  search: {
    placeholder: 'Buscar documentación...'
  },
  editLink: {
    text: 'Editar esta página en GitHub →'
  },
  feedback: {
    content: '¿Pregunta? Danos tu opinión →',
    labels: 'feedback'
  },
  sidebar: {
    titleComponent({ title, type }) {
      if (type === 'separator') {
        return <span className="cursor-default">{title}</span>
      }
      return <>{title}</>
    },
    defaultMenuCollapseLevel: 1,
    toggleButton: true
  },
  toc: {
    backToTop: true
  },
  gitTimestamp: ({ timestamp }) => (
    <div className="text-xs text-gray-500 mt-6">
      Última actualización: {timestamp.toLocaleDateString('es-ES')}
    </div>
  )
}

export default config