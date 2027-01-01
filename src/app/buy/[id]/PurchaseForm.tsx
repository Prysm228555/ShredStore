"use client"

import { SubmitEvent, useState } from "react"
import { z } from "zod"

// Zod Schema
const purchaseSchema = z.object({
    cardholder: z.string().trim().min(2, "Saisissez le nom du titulaire."),
    "card-number": z.creditCard("Numéro de carte invalide.").trim(),
    expiration: z.string().trim().regex(/^(0[1-9]|1[0-2])\/\d{2}$/, "Utilisez le format MM/AA.").refine((value) => {
        const [month, year] = value.split("/").map(Number)

        const now = new Date()
        const currentYear = now.getFullYear() % 100
        const currentMonth = now.getMonth() + 1

        return year > currentYear ||
            (year === currentYear && month >= currentMonth)
    }, "Cette carte est expirée."),
    cvv: z.string().trim().regex(/^\d{3}$/, "Cryptogramme invalide."),
    address: z.string().trim().min(5, "Saisissez une adresse complète."),
    "postal-code": z.string().trim().regex(/^\d{5}$/, "Code postal invalide."),
    city: z.string().trim().min(2, "Saisissez une ville."),
    email: z.email("Adresse e-mail invalide.").trim(),
})

type FieldName = keyof typeof purchaseSchema.shape

type PurchaseFormProps = {
    action: (formData: FormData) => Promise<void>
}

export function PurchaseForm({ action }: PurchaseFormProps) {
    const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({})
    const [sending, setSending] = useState(false)

    async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
        // Prevents the browser from submitting the form directly
        event.preventDefault()

        const form = event.currentTarget
        const formData = new FormData(event.currentTarget)

        // Check if all fields are correct
        const result = purchaseSchema.safeParse(Object.fromEntries(formData))

        // Get the errors and display them to the user
        if (!result.success) {
            const nextErrors: Partial<Record<FieldName, string>> = {}

            result.error.issues.forEach((issue) => {
                const field = issue.path[0] as FieldName
                nextErrors[field] ??= issue.message
            })

            setErrors(nextErrors)
            return
        }

        // Send the form 
        setErrors({})
        setSending(true)
        try {
            await action(formData)
        } finally {
            form.reset()
            setSending(false)
        }
    }

    // Show an error if it exists
    function errorMessage(field: FieldName) {
        return errors[field] ? (
            <span className="font-normal text-red-700">{errors[field]}</span>
        ) : null
    }

    // Update border color based on the field's validity
    function inputClass(field: FieldName) {
        return `rounded-xl border bg-white/80 px-4 py-3 font-normal outline-none focus:border-black ${ errors[field] ? "border-red-700" : "border-gray-300" }`
    }

    // Form code
    return (
        <form noValidate onSubmit={handleSubmit} className="mt-8">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <label className="flex flex-col gap-2 text-sm font-semibold md:col-span-2">
                    Nom du titulaire*
                    <input name="cardholder" autoComplete="cc-name" placeholder="Nom affiché sur la carte" className={inputClass("cardholder")} />
                    {errorMessage("cardholder")}
                </label>

                <label className="flex flex-col gap-2 text-sm font-semibold md:col-span-2">
                    Numéro de carte*
                    <input name="card-number" inputMode="numeric" autoComplete="cc-number" placeholder="0000 0000 0000 0000" maxLength={19} className={inputClass("card-number")} />
                    {errorMessage("card-number")}
                </label>

                <label className="flex flex-col gap-2 text-sm font-semibold">
                    Date d&apos;expiration*
                    <input name="expiration" inputMode="numeric" autoComplete="cc-exp" placeholder="MM/AA" maxLength={5} className={inputClass("expiration")} />
                    {errorMessage("expiration")}
                </label>

                <label className="flex flex-col gap-2 text-sm font-semibold">
                    Cryptogramme*
                    <input name="cvv" inputMode="numeric" autoComplete="cc-csc" placeholder="CVV" maxLength={3} className={inputClass("cvv")} />
                    {errorMessage("cvv")}
                </label>

                <label className="flex flex-col gap-2 text-sm font-semibold md:col-span-2">
                    Adresse de facturation*
                    <input name="address" autoComplete="street-address" placeholder="Numéro et rue" className={inputClass("address")} />
                    {errorMessage("address")}
                </label>

                <label className="flex flex-col gap-2 text-sm font-semibold">
                    Code postal*
                    <input name="postal-code" inputMode="numeric" autoComplete="postal-code" placeholder="75000" maxLength={5} className={inputClass("postal-code")} />
                    {errorMessage("postal-code")}
                </label>

                <label className="flex flex-col gap-2 text-sm font-semibold">
                    Ville*
                    <input name="city" autoComplete="address-level2" placeholder="Paris" className={inputClass("city")} />
                    {errorMessage("city")}
                </label>

                <label className="flex flex-col gap-2 text-sm font-semibold md:col-span-2">
                    Adresse e-mail*
                    <input name="email" type="email" autoComplete="email" placeholder="vous@example.fr" className={inputClass("email")} />
                    {errorMessage("email")}
                </label>
            </div>

            <button type="submit" disabled={sending} className="mt-8 w-full rounded-full bg-black px-5 py-3 font-semibold text-white transition hover:bg-gray-800 disabled:opacity-60">
                {sending ? "Envoi..." : "Payer"}
            </button>
        </form>
    )
}
