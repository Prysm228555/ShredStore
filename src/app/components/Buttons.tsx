"use client"

import Link from "next/link";

interface buttonProps {
    text: string,
    color: string,
    textColor: string,
    href: string,
    className?: string
}

export function Button({ text, color, textColor, href, className }: buttonProps) {
    return(
        <Link href={`/${href}`}>
            <div className={`px-4 py-2 w-fit border border-${textColor} rounded-full hover:scale-105 duration-300 bg-${color} text-${textColor} ${className}`}>
                <p>{text}</p>
            </div>
        </Link>
    )
}