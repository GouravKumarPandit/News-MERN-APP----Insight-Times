import { formatDate } from '../../utils/helpers'

export default function CommentList({ comments = [] }) {
  if (!comments.length) {
    return <p className="text-sm text-slate-500">No comments yet. Be the first to comment!</p>
  }
  return (
    <div className="space-y-4">
      {comments.map((comment) => (
        <div key={comment._id} className="rounded-lg border border-slate-200 bg-white p-4">
          <div className="flex items-center justify-between">
            <span className="font-medium text-slate-900">{comment.name}</span>
            <span className="text-xs text-slate-500">{formatDate(comment.createdAt)}</span>
          </div>
          <p className="mt-2 text-sm text-slate-700">{comment.content}</p>
        </div>
      ))}
    </div>
  )
}
