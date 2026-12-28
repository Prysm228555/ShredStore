export interface CatalogueItem {
    id: string
    title: string
    description: string
    image: string
    price: number
}

export const catalogueItems: CatalogueItem[] = [
    {
        id: "1",
        title: "Test1",
        description: "Lorem ipsum dolor sit amet consectetur adipiscing elit. Sit amet consectetur adipiscing elit quisque faucibus ex. Adipiscing elit quisque faucibus ex sapien vitae pellentesque.",
        image: "/background.webp",
        price: 129.99,
    },
    {
        id: "2",
        title: "Test2",
        description: "Ceci est un Item de test.",
        image: "/background.webp",
        price: 89.90,
    },
    {
        id: "3",
        title: "Test3",
        description: "Ceci est un Item de test.",
        image: "/icon.webp",
        price: 59.95,
    },
    {
        id: "4",
        title: "Test4",
        description: "Ceci est un Item de test.",
        image: "/background.webp",
        price: 74.50,
    },
    {
        id: "5",
        title: "Test5",
        description: "Ceci est un Item de test.",
        image: "/background.webp",
        price: 99.00,
    },
    {
        id: "6",
        title: "Test6",
        description: "Ceci est un Item de test.",
        image: "/background.webp",
        price: 119.90,
    },
    {
        id: "7",
        title: "Test7",
        description: "Ceci est un Item de test.",
        image: "/background.webp",
        price: 64.95,
    },
    {
        id: "8",
        title: "Test8",
        description: "Ceci est un Item de test.",
        image: "/background.webp",
        price: 149.99,
    },
    {
        id: "9",
        title: "Test9",
        description: "Ceci est un Item de test.",
        image: "/background.webp",
        price: 79.90,
    },
    {
        id: "10",
        title: "Test10",
        description: "Ceci est un Item de test.",
        image: "/background.webp",
        price: 54.50,
    },
    {
        id: "11",
        title: "Test11",
        description: "Ceci est un Item de test.",
        image: "/background.webp",
        price: 109.00,
    },
    {
        id: "12",
        title: "Test12",
        description: "Ceci est un Item de test.",
        image: "/background.webp",
        price: 84.95,
    },
    {
        id: "13",
        title: "Test13",
        description: "Ceci est un Item de test.",
        image: "/background.webp",
        price: 69.90,
    },
    {
        id: "14",
        title: "Test14",
        description: "Ceci est un Item de test.",
        image: "/background.webp",
        price: 139.00,
    },
    {
        id: "15",
        title: "Test15",
        description: "Ceci est un Item de test.",
        image: "/background.webp",
        price: 94.50,
    },
    {
        id: "16",
        title: "Test16",
        description: "Ceci est un Item de test.",
        image: "/background.webp",
        price: 49.95,
    },
    {
        id: "17",
        title: "Test17",
        description: "Ceci est un Item de test.",
        image: "/background.webp",
        price: 159.99,
    },
    {
        id: "18",
        title: "Test18",
        description: "Ceci est un Item de test.",
        image: "/background.webp",
        price: 124.90,
    }
]

export function getCatalogueItem(id: string) {
    return catalogueItems.find((item) => item.id === id)
}