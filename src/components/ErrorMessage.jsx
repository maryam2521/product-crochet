// Red message shown when the API request fails
export default function ErrorMessage({ message }) {
  return (
    <div className="alert alert-danger text-center" role="alert">
      Something went wrong: {message}
    </div>
  )
}
