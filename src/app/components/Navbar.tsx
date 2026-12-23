"use client"

import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";

export function Navbar() {
    const pathname = usePathname()
    return(
        <nav className="flex w-dvw pl-2 pr-4">
            <Link href={"/"}>
                <Image 
                    className="dark:invert" 
                    src={"/logo.webp"} 
                    alt="ShredStore Logo" 
                    width={75} 
                    height={75}
                    loading="eager"
                />
            </Link>
            <div className="ml-auto mt-auto mb-auto">
                <Link className={`pl-3 pr-3 ${pathname === "/" ? "underline" : "no-underline"}`} href={"/"}>Accueil</Link>
                <Link className={`pl-3 pr-3 ${pathname === "/test" ? "underline" : "no-underline"}`} href={"/test"}>Catalogue</Link>
            </div>
        </nav>
    )
}