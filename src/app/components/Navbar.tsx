"use client"

import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";

export function Navbar() {
    const pathname = usePathname()
    return(
        <nav className="flex pl-2 pr-4 w-full bg-white/50 bg-clip-padding backdrop-filter backdrop-blur-sm border-b border-gray-100/50 shadow-[0px_3px_10px_0px_rgba(0,0,0,0.15)]">
            <Link href={"/"}>
                <Image 
                    className="invert"
                    src={"/logo.webp"} 
                    alt="ShredStore Logo" 
                    width={75} 
                    height={75}
                    loading="eager"
                />
            </Link>
            <div className="ml-auto mt-auto mb-auto">
                <Link className={`pl-3 pr-3 ${pathname === "/" ? "underline hover:no-underline" : "no-underline hover:underline"}`} href={"/"}>Accueil</Link>
                <Link className={`pl-3 pr-3 ${pathname === "/catalogue" ? "underline hover:no-underline" : "no-underline hover:underline"}`} href={"/catalogue"}>Catalogue</Link>
            </div>
        </nav>
    )
}