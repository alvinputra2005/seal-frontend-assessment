import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'

import {
  ChevronLeft,
  ChevronRight,
} from 'lucide-react'

import SectionHeading from './SectionHeading'

import avatarUser from '../../assets/avatar-user.png'

interface Comment {
  id: string
  name: string
  avatar: string
  message: string
  date: string
  replies: Comment[]
}

interface ReplyTarget {
  rootId: string
  targetId: string
  name: string
}

const MAX_LENGTH = 50

// The API provides news only. Comments belong to this browser session.
function readComments(articleId: string): Comment[] {
  try {
    const saved: unknown = JSON.parse(sessionStorage.getItem('berita-kini:comments:' + articleId) ?? '[]')
    return Array.isArray(saved) ? saved : []
  } catch {
    return []
  }
}

function formatDate() {
  return new Intl.DateTimeFormat('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(new Date())
}

function createComment(message: string): Comment {
  return {
    id: globalThis.crypto?.randomUUID?.() ?? Date.now().toString(36) + Math.random().toString(36).slice(2),

    name: 'Anda',

    avatar: avatarUser,

    message: message.trim(),

    date: formatDate(),

    replies: [],
  }
}

export default function CommentSection({ articleId }: { articleId: string }) {
  const [comments, setComments] =
    useState<Comment[]>(() => readComments(articleId))

  useEffect(() => {
    try {
      sessionStorage.setItem('berita-kini:comments:' + articleId, JSON.stringify(comments))
    } catch {
      // Disabled storage or full quota should not block local commenting.
    }
  }, [articleId, comments])

  const [message, setMessage] = useState('')

  const [replyMessage, setReplyMessage] =
    useState('')

  const [replyTarget, setReplyTarget] =
    useState<ReplyTarget | null>(null)

  const [itemsPerPage, setItemsPerPage] =
    useState(5)

  const [page, setPage] = useState(1)

  const totalPages = Math.max(
    1,
    Math.ceil(comments.length / itemsPerPage),
  )

  const visibleComments = comments.slice(
    (page - 1) * itemsPerPage,
    page * itemsPerPage,
  )

  const pageNumbers = Array.from(
    { length: totalPages },
    (_, index) => index + 1,
  ).filter(
    (number) => Math.abs(number - page) <= 1,
  )

  function handleSubmit(event: FormEvent) {
    event.preventDefault()

    if (
      !message.trim() ||
      message.length > MAX_LENGTH
    ) {
      return
    }

    const newComment = createComment(message)

    setComments((previous) => [
      newComment,
      ...previous,
    ])

    setMessage('')
    setPage(1)
  }

  function openReply(
    rootId: string,
    targetId: string,
    name: string,
  ) {
    if (replyTarget?.targetId === targetId) {
      setReplyTarget(null)
      setReplyMessage('')
      return
    }

    setReplyTarget({
      rootId,
      targetId,
      name,
    })

    setReplyMessage('')
  }

  function handleReplySubmit(event: FormEvent) {
    event.preventDefault()

    if (
      !replyTarget ||
      !replyMessage.trim() ||
      replyMessage.length > MAX_LENGTH
    ) {
      return
    }

    const newReply = createComment(replyMessage)

    setComments((previous) =>
      previous.map((comment) =>
        comment.id === replyTarget.rootId
          ? {
              ...comment,
              replies: [
                ...comment.replies,
                newReply,
              ],
            }
          : comment,
      ),
    )

    setReplyMessage('')
    setReplyTarget(null)
  }

  function cancelReply() {
    setReplyTarget(null)
    setReplyMessage('')
  }

  function renderReplyForm(targetId: string) {
    if (
      !replyTarget ||
      replyTarget.targetId !== targetId
    ) {
      return null
    }

    return (
      <form
        onSubmit={handleReplySubmit}
        className="nd-reply-form"
      >
        <label
          htmlFor="reply-message"
          className="nd-reply-label"
        >
          Membalas {replyTarget.name}
        </label>

        <textarea
          id="reply-message"
          placeholder="Tulis balasan..."
          maxLength={MAX_LENGTH}
          value={replyMessage}
          onChange={(event) =>
            setReplyMessage(event.target.value)
          }
          autoFocus
        />

        <span className="nd-counter">
          {replyMessage.length}/{MAX_LENGTH}
        </span>

        <div className="nd-reply-actions">
          <button
            type="button"
            className="nd-link-button"
            onClick={cancelReply}
          >
            Batal
          </button>

          <button
            type="submit"
            className="nd-primary-button"
            disabled={!replyMessage.trim()}
          >
            Kirim
          </button>
        </div>
      </form>
    )
  }

  function renderComment(
    comment: Comment,
    rootId: string,
  ) {
    return (
      <div className="nd-comment-row">
        {/* User avatar */}
        <img
          src={comment.avatar}
          alt=""
          className="nd-avatar"
        />

        {/* Comment content */}
        <div className="nd-comment-body">
          {/* User name and date */}
          <div className="nd-comment-meta">
            <span className="nd-comment-name">
              {comment.name}
            </span>

            <span
              className="nd-comment-dot"
              aria-hidden="true"
            />

            <span className="nd-comment-date">
              {comment.date}
            </span>
          </div>

          {/* Comment message */}
          <p className="nd-comment-message">
            {comment.message}
          </p>

          {/* Reply button */}
          <button
            type="button"
            className="nd-link-button"
            aria-expanded={
              replyTarget?.targetId === comment.id
            }
            onClick={() =>
              openReply(
                rootId,
                comment.id,
                comment.name,
              )
            }
          >
            Balas
          </button>

          {/* Reply form */}
          {renderReplyForm(comment.id)}
        </div>
      </div>
    )
  }

  return (
    <section
      id="komentar"
      className="nd-comments"
    >
      {/* Section heading */}
      <SectionHeading title="Komentar" />
      <p className="text-sm text-[#526071]">
        Komentar tersimpan hanya dalam sesi browser ini dan belum dikirim ke server.
      </p>

      <div className="nd-comments-content">
        {/* Main comment form */}
        <form
          onSubmit={handleSubmit}
          className="nd-comment-form"
        >
          <img
            src={avatarUser}
            alt=""
            className="nd-avatar"
          />

          <div className="nd-comment-input">
            <textarea
              aria-label="Tulis komentar"
              placeholder="Apa yang ingin anda tanyakan?"
              maxLength={MAX_LENGTH}
              value={message}
              onChange={(event) =>
                setMessage(event.target.value)
              }
            />

            {/* Character counter */}
            <span className="nd-counter">
              {message.length}/{MAX_LENGTH}
            </span>

            {/* Submit button */}
            <button
              type="submit"
              className="nd-primary-button"
              disabled={!message.trim()}
            >
              Kirim
            </button>
          </div>
        </form>

        {/* Comment list */}
        <div className="nd-comment-list">
          {visibleComments.length === 0 && (
            <p className="py-5 text-sm text-[#526071]">Belum ada komentar pada sesi ini.</p>
          )}
          {visibleComments.map((comment) => (
            <div
              key={comment.id}
              className="nd-comment-group"
            >
              {/* Parent comment */}
              {renderComment(
                comment,
                comment.id,
              )}

              {/* Nested replies */}
              {comment.replies.length > 0 && (
                <div className="nd-nested-replies">
                  {comment.replies.map((reply) => (
                    <div key={reply.id}>
                      {renderComment(
                        reply,
                        comment.id,
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Comment pagination */}
        <div className="nd-pagination">
          {/* Items per page */}
          <div className="nd-pagination-info">
            <label htmlFor="comment-page-size">
              Item per page
            </label>

            <select
              id="comment-page-size"
              value={itemsPerPage}
              onChange={(event) => {
                setItemsPerPage(
                  Number(event.target.value),
                )

                setPage(1)
              }}
            >
              <option value={5}>5</option>
              <option value={10}>10</option>
              <option value={20}>20</option>
            </select>

            <span>
              of {comments.length}
            </span>
          </div>

          {/* Navigation controls */}
          <nav
            className="nd-pagination-controls"
            aria-label="Pagination komentar"
          >
            <button
              type="button"
              aria-label="Halaman sebelumnya"
              disabled={page === 1}
              onClick={() =>
                setPage((previous) =>
                  Math.max(1, previous - 1),
                )
              }
            >
              <ChevronLeft size={16} />
            </button>

            {pageNumbers.map((number) => (
              <button
                key={number}
                type="button"
                className={
                  page === number ? 'active' : ''
                }
                aria-current={
                  page === number
                    ? 'page'
                    : undefined
                }
                onClick={() => setPage(number)}
              >
                {number}
              </button>
            ))}

            <button
              type="button"
              aria-label="Halaman berikutnya"
              disabled={page === totalPages}
              onClick={() =>
                setPage((previous) =>
                  Math.min(
                    totalPages,
                    previous + 1,
                  ),
                )
              }
            >
              <ChevronRight size={16} />
            </button>
          </nav>
        </div>
      </div>
    </section>
  )
}