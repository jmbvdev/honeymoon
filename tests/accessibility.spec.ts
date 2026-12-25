import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

const tags = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']

test('welcome dialog passes automated accessibility checks', async ({ page }) => {
  await page.goto('/')
  const invitation = page.getByRole('dialog', { name: 'Want to try the demo?' })
  await expect(invitation).toBeVisible()
  expect((await new AxeBuilder({ page }).withTags(tags).analyze()).violations).toEqual([])
  await invitation.getByRole('button', { name: 'Close' }).click()
  await expect(invitation).toBeHidden()
})

test('catalog passes automated accessibility checks', async ({ page }) => {
  await page.goto('/shop')
  await expect(page.getByRole('heading', { name: 'Shop' })).toBeVisible()
  expect((await new AxeBuilder({ page }).withTags(tags).analyze()).violations).toEqual([])
})

test('checkout and payment review pass automated accessibility checks', async ({ page }) => {
  await page.goto('/products/hearts')
  await page.getByRole('button', { name: 'Add to cart' }).click()
  await page.getByRole('dialog', { name: 'Your cart' }).getByRole('link', { name: 'Checkout' }).click()
  await expect(page.getByLabel('Card number')).toBeVisible()
  expect((await new AxeBuilder({ page }).withTags(tags).analyze()).violations).toEqual([])

  await page.getByRole('radio', { name: 'PayPal' }).check()
  await page.getByRole('button', { name: /Review payment/ }).click()
  await expect(page.getByRole('dialog', { name: 'Approve with PayPal' })).toBeVisible()
  expect((await new AxeBuilder({ page }).withTags(tags).analyze()).violations).toEqual([])
})
