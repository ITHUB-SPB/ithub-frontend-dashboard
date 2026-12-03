import type { ReactNode } from 'react'

export default function BookingHeader({ count, children }: { count: number; children: ReactNode }) {
  return (
    <div className="page-heading">
      <div>
        <h1>Записи на приём <span className="record-count">{count}</span></h1>
      </div>
      {children}
    </div>
  )
}
