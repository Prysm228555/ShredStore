import Image from "next/image";
import { BackButton } from "@/app/components/Buttons";
import { Navbar } from "@/app/components/Navbar";
import { catalogueItems, getCatalogueItem } from "@/app/data/catalogue";
import { notFound } from "next/navigation";
import { sendPurchaseReceipt } from "@/app/lib/mail/receipt";
import { PurchaseForm } from "./PurchaseForm";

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
                        
                        <PurchaseForm action={sendReceipt} />
                    </section>
                </div>
            </main>
        </div>
    )
}