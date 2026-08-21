import {type ReactNode, useState} from "react";

interface DisclosureProps {
    children?: ReactNode;
    title: string;
    defaultOpen?: boolean;
}

function Disclosure({ title, children, defaultOpen = false }: DisclosureProps) {
    const [isOpen, setIsOpen] = useState(defaultOpen);
    return (
        <div className="w-full rounded-lg border">
            <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between px-4 py-3 text-left font-medium"
            >
                <span>{title}</span>

                <span aria-hidden="true">
                    {isOpen ? "▲" : "▼"}
                </span>
            </button>

            {isOpen && (
                <div className="border-t px-4 py-3">
                    {children}
                </div>
            )}
        </div>
    )
}

export {Disclosure};
