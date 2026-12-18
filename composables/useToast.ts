export interface IToast {
    id: number
    message: string
    tone: 'info' | 'success' | 'error'
    actionLabel?: string
    action?: () => void
}

let nextId = 1

export const useToast = () => {
    const toasts = useState<IToast[]>('toasts', () => [])

    const dismiss = (id: number) => {
        toasts.value = toasts.value.filter(t => t.id !== id)
    }

    const show = (toast: Omit<IToast, 'id'>, life = 4000) => {
        const id = nextId++
        toasts.value = [...toasts.value.slice(-2), {...toast, id}]
        setTimeout(() => dismiss(id), life)
        return id
    }

    return {toasts, show, dismiss}
}
