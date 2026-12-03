import { useEffect, useId, useRef } from 'react'

// Monter le composant ouvre la fenêtre. <dialog> gère nativement le focus et la touche Échap.
export function Modal({ title, onClose, children }) {
  const dialogRef = useRef(null)
  const titleId = useId()

  useEffect(() => {
    const dialog = dialogRef.current
    dialog.showModal()
    return () => dialog.close()
  }, [])

  const handleCancel = (event) => {
    event.preventDefault()
    onClose()
  }

  return (
    <dialog ref={dialogRef} className="modal" aria-labelledby={titleId} onCancel={handleCancel}>
      <header className="modal__header">
        <h2 id={titleId}>{title}</h2>
        <button type="button" className="icon-button" aria-label="Fermer" onClick={onClose}>
          ×
        </button>
      </header>
      {children}
    </dialog>
  )
}
