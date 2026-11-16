import { useState } from 'react'

/**
 * Gambar dengan fallback placeholder.
 * Kalau file di `src` belum ada / gagal dimuat, tampil kotak bergaris
 * yang menyebutkan path file yang diharapkan.
 */
export default function Img({ src, alt = '', ratio = '4/5', label = 'Image', className = '' }) {
  const [failed, setFailed] = useState(!src)

  return (
    <div className={`img-frame ${className}`} style={{ aspectRatio: ratio }}>
      {!failed ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover"
        />
      ) : (
        <div className="img-ph">
          <span className="label text-ink">[{label}]</span>
          <span className="label break-all">{src || 'add image path in data.js'}</span>
        </div>
      )}
    </div>
  )
}
