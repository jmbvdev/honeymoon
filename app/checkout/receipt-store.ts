import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { receiptNumber, type Receipt } from './receipt'

const directory = process.env.HONEYMOON_RECEIPTS_DIR ?? join(process.cwd(), '.honeymoon-receipts')

function isMissing(error: unknown) {
  return typeof error === 'object' && error !== null && 'code' in error && error.code === 'ENOENT'
}

export async function findReceipt(number: string) {
  if (!receiptNumber.test(number)) return null
  try {
    return JSON.parse(await readFile(join(directory, number + '.json'), 'utf8')) as Receipt
  } catch (error) {
    if (isMissing(error)) return null
    throw error
  }
}

export async function saveReceipt(receipt: Receipt) {
  if (!receiptNumber.test(receipt.number)) throw new Error('Invalid receipt reference')
  await mkdir(directory, { recursive: true })
  await writeFile(join(directory, receipt.number + '.json'), JSON.stringify(receipt), { flag: 'wx' })
}
