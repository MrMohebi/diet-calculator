// Locale-aware number formatting: Persian digits and separators in fa,
// Latin in en. Values below zero mean "unknown" across the app.
export const useFormat = () => {
    const {locale} = useI18n()

    const formatter = computed(() => new Intl.NumberFormat(locale.value === 'fa' ? 'fa-IR' : 'en-US', {
        maximumFractionDigits: 1,
    }))

    const fmt = (value: number | null | undefined): string => {
        if (value === null || value === undefined || Number.isNaN(value) || value < 0) {
            return '—'
        }
        return formatter.value.format(value)
    }

    return {fmt}
}

const PERSIAN_DIGITS = '۰۱۲۳۴۵۶۷۸۹'
const ARABIC_DIGITS = '٠١٢٣٤٥٦٧٨٩'

// Accepts Persian, Arabic and Latin digits and both decimal separators.
export const parseLocaleNumber = (raw: string): number | undefined => {
    let normalized = ''
    for (const ch of raw.trim()) {
        const p = PERSIAN_DIGITS.indexOf(ch)
        const a = ARABIC_DIGITS.indexOf(ch)
        if (p >= 0) normalized += p
        else if (a >= 0) normalized += a
        else if (ch === '٫' || ch === ',') normalized += '.'
        else if (ch === '٬') continue
        else normalized += ch
    }
    if (normalized === '') return undefined
    const value = Number(normalized)
    return Number.isFinite(value) ? value : undefined
}
