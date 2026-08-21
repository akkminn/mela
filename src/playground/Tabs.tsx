import {type ReactNode, useState} from "react";

interface Tab {
    id: string;
    title: string;
    content: ReactNode;
}

interface TabsProps {
    tabs: Tab[];
    defaultTab?: string;
}

function Tabs({ tabs, defaultTab }: TabsProps) {
    const [activeTab, setActiveTab] = useState(
        defaultTab ?? tabs[0]?.id
    );

    const activeContent = tabs.find(
        (tab) => tab.id === activeTab
    )?.content;

    return (
        <div>
            <div className="flex border-b">
                {tabs.map((tab) => (
                    <button
                        key={tab.id}
                        type="button"
                        onClick={() => setActiveTab(tab.id)}
                        className={`px-4 py-2 ${
                            activeTab === tab.id
                                ? "border-b-2 border-black font-semibold"
                                : "text-gray-500"
                        }`}
                    >
                        {tab.title}
                    </button>
                ))}
            </div>

            <div className="mt-4">
                {activeContent}
            </div>
        </div>
    );
}

export { Tabs };
