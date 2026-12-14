// Spinner shown while data is loading
export default function Loader() {
  return (
    <div className="text-center py-5">
      <div className="spinner-border text-primary" role="status" />
      <p className="mt-2 text-muted">Loading...</p>
    </div>
  )
}
