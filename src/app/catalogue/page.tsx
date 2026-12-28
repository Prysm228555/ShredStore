import { Navbar } from "@/app/components/Navbar";
import { Item } from "@/app/components/Item";
import { catalogueItems } from "@/app/data/catalogue";

export default function Catalogue() {
    return (
        <div className="bg-[url(/background.webp)] bg-top bg-cover bg-no-repeat bg-fixed h-dvh overflow-scroll">
            <Navbar />
            <main className="w-3/4 mx-auto my-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3  2xl:grid-cols-4 gap-4">
                {catalogueItems.map((item) => (
                    <Item
                        key={item.id}
                        title={item.title}
                        description={item.description}
                        image={item.image}
                        href={item.id}
                        price={item.price}
                    />
                ))}

            </main>
        </div>
    )
}
