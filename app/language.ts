import { cookies, headers } from 'next/headers'

export async function isSpanish() {
  const preferred = (await cookies()).get('honeymoon-language')?.value
  if (preferred === 'en' || preferred === 'es') return preferred === 'es'
  const languages = (await headers()).get('accept-language') ?? ''
  return languages.match(/(?:^|,\s*)(es|en)\b/i)?.[1].toLowerCase() === 'es'
}

export async function changeLanguage() {
  'use server'
  const next = await isSpanish() ? 'en' : 'es'
  const jar = await cookies()
  jar.set('honeymoon-language', next, { path: '/', sameSite: 'lax', maxAge: 31536000 })
}
