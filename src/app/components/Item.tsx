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
    className?: string
}

export function Item({ title, description, image, href}: itemProps) {
    const pathname = usePathname()
    return(
        <div className={"flex flex-col text-black bg-white/50 border border-gray-100/50 rounded-3xl p-4 h-full w-full backdrop-filter backdrop-blur-sm shadow-[0px_3px_10px_0px_rgba(0,0,0,0.15)] hover:shadow-[0px_3px_10px_2px_rgba(0,0,0,0.30)] duration-300 hover:scale-104"}>
            <Image src={image} alt="Item picture" width={500} height={350} className="rounded-xl" />
            <div className="my-4 mx-2 max-h-1/2">
                <h2 className="">{title}</h2>
                <p>{description}</p>
            </div>
            <div className="mt-auto w-full flex justify-between">
                <Button text={"Détails"} color={"none"} textColor={"black"} href={"/"} className="hover:bg-black hover:text-white hover:border-black" />
                <Button text={"Acheter"} color={"none"} textColor={"black"} href={"/"} className="hover:bg-black hover:text-white hover:border-black" />
            </div>
        </div>
    )
}