import {Disclosure} from "@/playground/Disclosure.tsx";

export default function DisclosureTestPage() {
    return (
        <main className="mx-auto max-w-2xl p-8">
            <h1 className="mb-6 text-2xl font-bold">
                Disclosure Test
            </h1>

            <div className="space-y-4">
                <Disclosure title="About this project">
                    <p className="text-gray-600">
                        This project is built with React and
                        TypeScript.
                    </p>
                </Disclosure>

                <Disclosure
                    title="Technologies"
                    defaultOpen
                >
                    <ul className="list-disc pl-5">
                        <li>React</li>
                        <li>TypeScript</li>
                        <li>Tailwind CSS</li>
                    </ul>
                </Disclosure>

                <Disclosure title="More information">
                    <p className="text-gray-600">
                        Additional information goes here.
                    </p>
                </Disclosure>
            </div>
        </main>
    );
}