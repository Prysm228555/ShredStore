import { Navbar } from "@/app/components/Navbar";
import { Item } from "@/app/components/Item";

export default function Home() {
    return (
        <main className="bg-[url(/background.webp)] bg-top bg-cover bg-no-repeat bg-fixed md:grid-cols-2">
            <Navbar />
            <div className="w-3/4 mx-auto my-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3  2xl:grid-cols-4 gap-4">
                <Item title="Test1" description="Lorem ipsum dolor sit amet consectetur adipiscing elit. Sit amet consectetur adipiscing elit quisque faucibus ex. Adipiscing elit quisque faucibus ex sapien vitae pellentesque." image="/background.webp" href="/" />
                <Item title="Test2" description="Ceci est un Item de test" image="/background.webp" href="/" />
                <Item title="Test3" description="Ceci est un Item de test" image="/background.webp" href="/" />
                <Item title="Test4" description="Ceci est un Item de test" image="/background.webp" href="/" />
                <Item title="Test5" description="Ceci est un Item de test" image="/background.webp" href="/" />
                <Item title="Test6" description="Ceci est un Item de test" image="/background.webp" href="/" />
                <Item title="Test7" description="Ceci est un Item de test" image="/background.webp" href="/" />
                <Item title="Test8" description="Ceci est un Item de test" image="/background.webp" href="/" />
                <Item title="Test9" description="Ceci est un Item de test" image="/background.webp" href="/" />
                <Item title="Test10" description="Ceci est un Item de test" image="/background.webp" href="/" />
                <Item title="Test11" description="Ceci est un Item de test" image="/background.webp" href="/" />
                <Item title="Test12" description="Ceci est un Item de test" image="/background.webp" href="/" />
                <Item title="Test13" description="Ceci est un Item de test" image="/background.webp" href="/" />
                <Item title="Test14" description="Ceci est un Item de test" image="/background.webp" href="/" />
                <Item title="Test15" description="Ceci est un Item de test" image="/background.webp" href="/" />
                <Item title="Test16" description="Ceci est un Item de test" image="/background.webp" href="/" />
                <Item title="Test17" description="Ceci est un Item de test" image="/background.webp" href="/" />
                <Item title="Test18" description="Ceci est un Item de test" image="/background.webp" href="/" />
            </div>
        </main>
    )
}
