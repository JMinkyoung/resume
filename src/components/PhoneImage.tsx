import { useState } from 'react'

declare const __POCAMERA_ASSETS__: readonly string[]

export function PhoneImage({ file, label, lazy = true }: { file: string; label: string; lazy?: boolean }) {
  const [status, setStatus] = useState<'loading' | 'ready' | 'missing'>(__POCAMERA_ASSETS__.includes(file) ? 'loading' : 'missing')

  return (
    <div className="phone-image">
      {status !== 'ready' && <div className="phone-placeholder"><span aria-hidden="true">▣</span>Pocamera 화면 준비 중</div>}
      {status !== 'missing' && (
        <img
          className={status === 'ready' ? 'loaded' : ''}
          src={`${import.meta.env.BASE_URL}images/pocamera/${file}`}
          alt={`Pocamera ${label}`}
          width={390}
          height={844}
          loading={lazy ? 'lazy' : 'eager'}
          decoding="async"
          onLoad={() => setStatus('ready')}
          onError={() => setStatus('missing')}
        />
      )}
    </div>
  )
}
