"use client"

import { usePathname } from "next/navigation";
import { Button } from "@/app/components/Buttons";
import Link from "next/link";
import Image from "next/image";

interface itemProps {
    title: string
    description: string
    image: string
    href: string
    price: number
    className?: string
}

export function Item({ title, description, image, href, price }: itemProps) {
    const pathname = usePathname()
    return(
        <div className={"flex flex-col text-black bg-white/50 border border-gray-100/50 rounded-3xl p-4 h-full  w-full backdrop-filter backdrop-blur-sm shadow-[0px_3px_10px_2px_rgba(0,0,0,0.25)] hover:shadow-[0px_3px_10px_4px_rgba(0,0,0,0.40)] duration-300 hover:scale-104"}>
            <Image src={image} alt="Item picture" width={500} height={350} className="rounded-xl h-1/2 w-full mx-auto object-cover" />
            <div className="my-4 mx-2">
                <Link href={`catalogue/${href}`} className="text-2xl font-semibold">{title}</Link>
                <p className="mt-2 h-2/3 line-clamp-3">{description}</p>
            </div>
            <p className="mx-2 mt-auto mb-4 text-xl font-semibold">
                {price.toLocaleString("fr-FR", { style: "currency", currency: "EUR" })}
            </p>
            <div className="w-full flex justify-between">
                <Button text={"Détails"} color={"none"} textColor={"black"} href={`catalogue/${href}`} className="hover:bg-black hover:text-white hover:border-black" />
                <Button text={"Acheter"} color={"none"} textColor={"black"} href={`buy/${href}`} className="hover:bg-black hover:text-white hover:border-black" />
            </div>
        </div>
    )
}