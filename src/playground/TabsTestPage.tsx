import {Tabs} from "@/playground/Tabs.tsx";

export default function TabsTestPage() {
    const tabs = [
        {
            id: 'overview',
            title: 'Overview',
            content: <p>This is overview content</p>,
        },
        {
            id: 'projects',
            title: 'Projects',
            content: <p>This is projects content</p>,
        },
        {
            id: 'settings',
            title: 'Settings',
            content: <p>This is settings content</p>,
        }

    ]
    return (
        <main className="mx-auto max-w-2xl p-8">
            <h1 className="mb-6 text-2xl font-bold">
                Tabs Test
            </h1>

            <Tabs tabs={tabs} defaultTab={'overview'} />
        </main>
    )
}