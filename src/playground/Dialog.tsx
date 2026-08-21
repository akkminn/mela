import type {ReactNode} from "react";

interface DialogProps {
    title: string;
    description: string;
    children?: ReactNode;
    isOpen: boolean;
    onClose: () => void;
}

function Dialog({ title, description, isOpen, onClose, children }: DialogProps) {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
            <div className="w-full max-w-md rounded-lg bg-white p-6 shadow-lg">
                <h2 className="text-2xl font-bold">{title}</h2>

                <p className="mt-2 text-gray-600">
                    {description}
                </p>

                <div className="mt-4">
                    {children}
                </div>

                <button
                    type="button"
                    onClick={onClose}
                    className="mt-6 rounded-md bg-black px-4 py-2 text-white"
                >
                    Close
                </button>
            </div>
        </div>
    );
}

export { Dialog };
