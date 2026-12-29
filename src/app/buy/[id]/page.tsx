import Image from "next/image";
import { BackButton } from "@/app/components/Buttons";
import { Navbar } from "@/app/components/Navbar";
import { catalogueItems, getCatalogueItem } from "@/app/data/catalogue";
import { notFound } from "next/navigation";
import { sendPurchaseReceipt } from "@/app/lib/mail/receipt";

// Generates static params for catalogue items
export function generateStaticParams() {
    return catalogueItems.map(({id}) => ({id}));
}

export default async function PurchaseItemPage(
    { params }: { params: Promise<{ id: string }>  // Params containing the dynamic route id
}) {
    const { id } = await params;
    const item = getCatalogueItem(id);

    // Fallback if there's no item
    if (!item){
        notFound();
    }

    // Formatted price from the var "price"
    const formattedPrice = item.price.toLocaleString("fr-FR", {
        style: "currency",
        currency: "EUR"
    });
    const sendReceipt = sendPurchaseReceipt.bind(null, item);

    // Page code
    return (
        <div className="bg-[url(/background.webp)] bg-top bg-cover bg-no-repeat bg-fixed h-dvh overflow-scroll">
            <Navbar />
            <main className="w-11/12 mx-auto py-8">
                <BackButton text={"Retour au catalogue"} href={"/catalogue"} />

                <div className="grid grid-cols-1 gap-6 mt-6 lg:grid-cols-2">
                    <section className="h-fit rounded-3xl border border-gray-100/50 bg-white/50 p-6 shadow-[0px_3px_10px_2px_rgba(0,0,0,0.25)] backdrop-blur-sm">
                        <Image src={item.image} alt={item.title} width={700} height={500} className="h-fit max-h-100 w-full rounded-2xl object-cover" />
                        <p className="mt-6 text-sm font-semibold uppercase tracking-wider text-gray-600">Article sélectionné</p>
                        <h1 className="mt-1 text-3xl font-bold">{item.title}</h1>
                        <p className="mt-3 text-gray-700">{item.description}</p>
                        <div className="mt-6 flex items-center justify-between border-t border-gray-300 pt-5">
                            <span className="font-semibold">Prix</span>
                            <span className="text-2xl font-bold">{formattedPrice}</span>
                        </div>
                    </section>

                    <section className="rounded-3xl border border-gray-100/50 bg-white/50 p-6 shadow-[0px_3px_10px_2px_rgba(0,0,0,0.25)] backdrop-blur-sm md:p-8">
                        <h2 className="text-3xl font-bold">Informations de paiement</h2>
                        <p className="mt-2 text-sm text-gray-700">Formulaire de démonstration. Aucun paiement ne sera effectué.</p>

                        <form action={sendReceipt} className="mt-8">
                            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                                <label className="flex flex-col gap-2 text-sm font-semibold md:col-span-2">
                                    Nom du titulaire*
                                    <input
                                        name="cardholder"
                                        type="text"
                                        autoComplete="cc-name"
                                        placeholder="Nom affiché sur la carte"
                                        className="rounded-xl border border-gray-300 bg-white/80 px-4 py-3 font-normal outline-none focus:border-black"
                                        required
                                    />
                                </label>

                                <label className="flex flex-col gap-2 text-sm font-semibold md:col-span-2">
                                    Numéro de carte*
                                    <input
                                        name="card-number"
                                        type="text"
                                        inputMode="numeric"
                                        autoComplete="cc-number"
                                        placeholder="0000 0000 0000 0000"
                                        maxLength={19}
                                        className="rounded-xl border border-gray-300 bg-white/80 px-4 py-3 font-normal outline-none focus:border-black"
                                        required
                                    />
                                </label>

                                <label className="flex flex-col gap-2 text-sm font-semibold">
                                    Date d&apos;expiration*
                                    <input
                                        name="expiration"
                                        type="text"
                                        inputMode="numeric"
                                        autoComplete="cc-exp"
                                        placeholder="MM/AA"
                                        maxLength={5}
                                        className="rounded-xl border border-gray-300 bg-white/80 px-4 py-3 font-normal outline-none focus:border-black"
                                        required
                                    />
                                </label>

                                <label className="flex flex-col gap-2 text-sm font-semibold">
                                    Cryptogramme*
                                    <input
                                        name="cvv"
                                        type="text"
                                        inputMode="numeric"
                                        autoComplete="cc-csc"
                                        placeholder="CVV"
                                        maxLength={4}
                                        className="rounded-xl border border-gray-300 bg-white/80 px-4 py-3 font-normal outline-none focus:border-black"
                                        required
                                    />
                                </label>

                                <label className="flex flex-col gap-2 text-sm font-semibold md:col-span-2">
                                    Adresse de facturation*
                                    <input
                                        name="address"
                                        type="text"
                                        autoComplete="street-address"
                                        placeholder="Numéro et rue"
                                        className="rounded-xl border border-gray-300 bg-white/80 px-4 py-3 font-normal outline-none focus:border-black"
                                        required
                                    />
                                </label>

                                <label className="flex flex-col gap-2 text-sm font-semibold">
                                    Code postal*
                                    <input
                                        name="postal-code"
                                        type="text"
                                        inputMode="numeric"
                                        autoComplete="postal-code"
                                        placeholder="75000"
                                        className="rounded-xl border border-gray-300 bg-white/80 px-4 py-3 font-normal outline-none focus:border-black"
                                        required
                                    />
                                </label>

                                <label className="flex flex-col gap-2 text-sm font-semibold">
                                    Ville*
                                    <input
                                        name="city"
                                        type="text"
                                        autoComplete="address-level2"
                                        placeholder="Paris"
                                        className="rounded-xl border border-gray-300 bg-white/80 px-4 py-3 font-normal outline-none focus:border-black"
                                        required
                                    />
                                </label>

                                <label className="flex flex-col gap-2 text-sm font-semibold md:col-span-2">
                                    Adresse e-mail*
                                    <input
                                        name="email"
                                        type="email"
                                        autoComplete="email"
                                        placeholder="vous@example.fr"
                                        className="rounded-xl border border-gray-300 bg-white/80 px-4 py-3 font-normal outline-none focus:border-black"
                                        required
                                    />
                                </label>
                            </div>

                            <button type="submit" className="mt-8 w-full rounded-full bg-black px-5 py-3 font-semibold text-white transition hover:bg-gray-800">
                                Payer
                            </button>
                        </form>
                    </section>
                </div>
            </main>
        </div>
    )
}