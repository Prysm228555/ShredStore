import Link from "next/link"
import { Navbar } from "@/app/components/Navbar"
import { MainActionButton } from "@/app/components/Buttons"
import { cookies } from "next/headers"
import { redirect } from "next/navigation"

export const instant = false

export default async function ThankYouPage() {
     const cookieStore = await cookies()
     const confirmation = cookieStore.get("purchase-confirmation")

     // Without the cookie redirect to homepage
     if (confirmation?.value !== "allowed") {
          redirect("/")
     }

     return (
          <div className="bg-[url(/background.webp)] bg-top bg-cover bg-no-repeat bg-fixed h-dvh overflow-scroll">
               <Navbar />
               <main className="mx-auto flex min-h-[calc(100dvh-80px)] w-11/12 items-center justify-center py-8">
                    <section className="w-full max-w-xl rounded-3xl border border-gray-100/50 bg-white/50 p-8 text-center shadow-[0px_3px_10px_2px_rgba(0,0,0,0.25)] backdrop-blur-sm">
                         <p className="text-sm font-semibold uppercase tracking-wider text-gray-600">Commande confirmée</p>
                         <h1 className="mt-3 text-4xl font-bold">Merci pour votre achat !</h1>
                         <p className="mt-4 text-gray-700">
                              Votre commande a été enregistrée et votre reçu est en cours d&apos;envoi par e-mail.
                         </p>
                         <MainActionButton text={"Retour au catalogue"} href={"/catalogue"} className="mx-auto mt-4" />
                    </section>
               </main>
          </div>
     )
}
