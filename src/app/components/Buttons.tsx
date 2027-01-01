"use client"

import Link from "next/link";

interface buttonProps {
    text: string
    color?: string
    textColor?: string
    href: string
    className?: string
}

export function Button({ text, color, textColor, href, className }: buttonProps) {
    return(
        <Link href={href}>
            <div className={`px-4 py-2 w-fit border border-${textColor} rounded-full hover:scale-110 duration-300 bg-${color} text-${textColor} ${className}`}>
                <p>{text}</p>
            </div>
        </Link>
    )
}

export function BackButton({ text, href, className }: buttonProps) {
    return(
        <Link href={href}>
            <div className={`px-4 py-2 w-fit rounded-full hover:scale-105 duration-300 bg-white/50 hover:bg-white/65 bg-clip-padding backdrop-filter backdrop-blur-smborder-1 border-gray-100/50 text-black ${className}`}>
                <p>{text}</p>
            </div>
        </Link>
    )
}

export function MainActionButton({ text, href, className }: buttonProps) {

    return(
        <Link href={href}>
            <div className={`px-4 py-2 w-fit rounded-full border border-black bg-black text-white duration-300 hover:bg-transparent hover:text-black hover:font-semibold hover:scale-110 ${className}`}>
                <p>{text}</p>
            </div>
        </Link>
    )
}