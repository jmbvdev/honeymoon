import { expect, test } from '@playwright/test'

test('browse, select a size and place a demo order by keyboard', async ({ page }) => {
  const link = (name: string) => page.getByRole('link', { name })
  const button = (name: string) => page.getByRole('button', { name, exact: true })
  await page.goto('/')
  await link('Shop the collection').press('Enter')
  await expect(page.locator('.grid a')).toHaveCount(2)
  await link('Pacific Drive Tee').press('Enter')
  await expect(button('XL')).toBeDisabled()
  await expect(button('Add to cart')).toBeDisabled()
  await button('M').press('Space')
  await button('Add to cart').press('Enter')
  await button('Increase quantity').press('Enter')
  await expect(page.getByText('$76').first()).toBeVisible()
  await page.reload()
  await expect(page.getByText('M · $38 each')).toBeVisible()
  await expect(link('Cart (2)')).toBeVisible()
  await button('Decrease quantity').press('Space')
  await link('Keep shopping').press('Enter')
  await link('Poolside Postcards').press('Enter')
  await button('Add to cart').press('Enter')
  await expect(page.getByText('$52')).toBeVisible()
  await page.getByRole('group', { name: /Postcards/ }).getByText('Remove').press('Enter')
  await link('Demo checkout').press('Enter')
  await expect(page.getByText('Quantity 1')).toBeVisible()
  await button('Place sample order').press('Space')
  await expect(page.getByText('Sample order complete')).toBeVisible()
  await page.reload()
  await expect(page.getByText('Your cart is empty')).toBeVisible()
})

test('navigate to the fan story and browse both collections', async ({ page }) => {
  await page.goto('/')
  await page.keyboard.press('Tab')
  await expect(page.getByText('Skip to content')).toBeFocused()
  await page.keyboard.press('Tab')
  await page.keyboard.press('Tab')
  await expect(page.getByRole('link', { name: 'About' })).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page.getByRole('heading', { name: 'Why I Built Honeymoon' })).toBeVisible()
  await page.getByText('Browse the collections').click()
  await expect(page.locator('.grid a')).toHaveCount(4)
  await page.getByRole('link', { name: 'Poolside', exact: true }).click()
  await expect(page.locator('.grid a')).toHaveCount(2)
  await page.getByText('Honeymoon Crewneck').click()
  await expect(page.getByRole('button', { name: 'XS', exact: true })).toBeDisabled()
  await page.getByRole('button', { name: 'L', exact: true }).click()
  await page.getByText('Add to cart').click()
  await expect(page.getByText('L · $68 each')).toBeVisible()
  await page.getByText('Remove').click()
  await expect(page.getByText('Your cart is empty')).toBeVisible()
})

test('all pages fit a narrow viewport and serve their images', async ({ page }, info) => {
  if (info.project.name === 'mobile') await page.setViewportSize({ width: 320, height: 640 })
  for (const path of ['/', '/about', '/shop', '/shop/pacific', '/products/palms', '/cart', '/checkout']) {
    await page.goto(path)
    await page.evaluate(async () => {
      await document.fonts.ready
      await Promise.all([...document.images].map(img => {
        img.loading = 'eager'
        return img.decode()
      }))
    })
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), path).toBe(true)
    if (path === '/') await page.screenshot({ path: info.outputPath('home.jpg'), fullPage: true, scale: 'css' })
  }
})
