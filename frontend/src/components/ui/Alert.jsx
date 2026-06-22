export default function Alert({ type = 'error', message, onClose }) {
  if (!message) return null
  const styles = {
    error: 'bg-red-50 text-red-800 border-red-200',
    success: 'bg-green-50 text-green-800 border-green-200',
    info: 'bg-blue-50 text-blue-800 border-blue-200',
  }
  return (
    <div className={`mb-4 rounded-lg border px-4 py-3 text-sm ${styles[type]} flex justify-between items-center`}>
      <span>{message}</span>
      {onClose && (
        <button onClick={onClose} className="ml-4 font-medium hover:opacity-70">×</button>
      )}
    </div>
  )
}
