import Image from "next/image";
import { Button, BackButton } from "@/app/components/Buttons";
import { Navbar } from "@/app/components/Navbar";
import { catalogueItems, getCatalogueItem } from "@/app/data/catalogue";
import Link from "next/link";
import { notFound } from "next/navigation";

// Generates static params for catalogue items
export function generateStaticParams() {
    return catalogueItems.map(({id}) => ({id}));
}

export default async function CatalogueItemPage(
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

    // Page code
    return (
        <div className="bg-[url(/background.webp)] bg-top bg-cover bg-no-repeat bg-fixed h-dvh overflow-scroll">
            <Navbar />
            <main className="w-11/12 mx-auto py-8">
                <BackButton text={"Retour au catalogue"} href={"/catalogue"} />

                <article className="grid grid-cols-1 gap-6 rounded-3xl border border-gray-100/50 bg-white/50 mt-6 p-6 shadow-[0px_3px_10px_2px_rgba(0,0,0,0.25)] backdrop-blur-sm md:p-8 lg:grid-cols-2">
                    <Image src={item.image} alt={item.title} width={900} height={650} className="h-80 w-full rounded-2xl object-cover md:h-110" />
                    <div>
                        <p className="text-sm font-semibold uppercase tracking-wider text-gray-600">Détail du produit</p>
                        
                        <h1 className=" mt-2 text-4xl font-bold">{item.title}</h1>
                        <p className="mt-4 text-lg text-grey-700">{item.description}</p>

                        <dl className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <div className="rounded-2xl border border-gray-300/70 bg-white/60 p-4">
                                <dt className="text-sm text-gray-600">Prix</dt>
                                <dd className="mt-1 text-2xl font-bold">{formattedPrice}</dd>
                            </div>
                            <div className="rounded-2xl border border-gray-300/70 bg-white/60 p-4">
                                <dt className="text-sm text-gray-600">Référence</dt>
                                <dd className="mt-1 font-semibold">{item.id}</dd>
                            </div>
                        </dl>

                        <div className="mt-auto pt-8">
                            <Button text={"Acheter cet article"} color={"none"} textColor={"black"} href={`/buy/${item.id}`} className="hover:bg-black hover:text-white hover:border-black" />
                        </div>
                    </div>
                </article>
            </main>
        </div>
    )
}