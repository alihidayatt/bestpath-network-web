import Link from "next/link";
import { ArrowUpRightIcon, UserIcon } from "@heroicons/react/24/outline";
import { ebook_data } from "./ebook_data";

export default function EbookPage() {
  return (
    <div className="wrap">
      <header className="page-intro" data-enter>
        <p className="eyebrow">Learning resources</p>
        <h1>Ebooks for network engineers</h1>
        <p className="lead">Browse {ebook_data.length} handbooks, workbooks, and career guides. Choose a title to read its synopsis and find the download or purchase options.</p>
      </header>
      <div className="card-grid">
        {ebook_data.map((book) => (
          <article key={book.id} className="card course-card ebook-card">
            <p className="eyebrow course-card__vendor">Ebook</p>
            <div className="book-cover">{book.frontImg}</div>
            <h2>{book.title}</h2>
            <div className="course-card__meta">
              <span>
                <UserIcon aria-hidden="true" />
                {book.author}
              </span>
            </div>
            <div className="course-card__investment">
              <p className="course-card__price">
                {book.bayar ? (
                  <>
                    Rp
                    <span>
                      {Number(book.harga.replace(/\D/g, "")).toLocaleString("id-ID")}
                    </span>
                  </>
                ) : (
                  <span>{book.harga}</span>
                )}
              </p>
            </div>
            <Link
              className="course-card__link"
              href={`/ebook/${book.id}`}
              aria-label={`Read ebook details: ${book.title}`}
            >
              Read ebook details
              <ArrowUpRightIcon aria-hidden="true" />
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
