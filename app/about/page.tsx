import Link from 'next/link'

export const metadata = { title: 'About' }

export default function About() {
  return (
    <article className="section split story">
      <div>
        <h1>Why I Built Honeymoon</h1>
        <p>I’ve been a Lana Del Rey fan since I was 14. When I started thinking about what I wanted in my portfolio, I was genuinely excited to make something inspired by her. Honeymoon is that project. I built it to bring something I’ve loved for years into my work and imagine the kind of collector’s shop I’d want to browse as a fan.</p>
        <p>Honeymoon is an independent, unofficial fan project. All products and orders are fictional.</p>
        <Link href="/shop">Browse the collections →</Link>
      </div>
      <div className="portrait">Portrait placeholder · Photo pending</div>
    </article>
  )
}
