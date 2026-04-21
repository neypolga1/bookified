import BookCard from '@/components/BookCard'
import HeroSection from '@/components/HeroSection'
import { sampleBooks } from '@/lib/constatns'

export default function Page() {
  return (
    <main className='wrapper page-container'>
      <HeroSection />
      <div className='library-books-grid'>
        {sampleBooks.map((book) => (
          <BookCard key={book.slug} title={book.title} author={book.author} coverURL={book.coverURL} slug={book.slug} />
        ))
        }
      </div>
    </main>
  )
}