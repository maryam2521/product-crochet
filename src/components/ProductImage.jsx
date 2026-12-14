import { useState } from 'react'

// Shows the product photo from its web link.
// If the link does not load (no internet, link expired...), it automatically
// shows the backup photo that is saved inside the project (public/images).
export default function ProductImage({ src, fallback, alt, ...rest }) {
  const [failed, setFailed] = useState(false)

  return (
    <img
      src={failed && fallback ? fallback : src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      {...rest}
    />
  )
}
