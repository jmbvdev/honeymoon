import { cookies, headers } from 'next/headers'

export async function isSpanish() {
  const preferred = (await cookies()).get('honeymoon-language')?.value
  if (preferred === 'en' || preferred === 'es') return preferred === 'es'
  const languages = (await headers()).get('accept-language') ?? ''
  return languages.match(/(?:^|,\s*)(es|en)\b/i)?.[1].toLowerCase() === 'es'
}

export async function changeLanguage(form: FormData) {
  'use server'
  const next = form.get('language')
  if (next !== 'en' && next !== 'es') return
  const jar = await cookies()
  jar.set('honeymoon-language', next, { path: '/', sameSite: 'lax', maxAge: 31536000 })
}

export async function preferredCurrency() {
  const es = await isSpanish()
  const value = (await cookies()).get(es ? 'honeymoon-currency-es' : 'honeymoon-currency-en')?.value
  if (value === 'EUR' || value === 'USD') return value
  return es ? 'EUR' : 'USD'
}

export async function changeCurrency(form: FormData) {
  'use server'
  const value = form.get('currency')
  if (value !== 'EUR' && value !== 'USD') return
  const jar = await cookies()
  jar.set(await isSpanish() ? 'honeymoon-currency-es' : 'honeymoon-currency-en', value, { path: '/', sameSite: 'lax', maxAge: 31536000 })
}
