import { useState } from "react";
import { Dialog } from "@/playground/Dialog"

export default function DialogTestPage() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <main className="flex min-h-screen items-center justify-center">
            <button
                onClick={() => setIsOpen(true)}
                className="rounded-md bg-black px-4 py-2 text-white"
            >
                Open Dialog
            </button>

            <Dialog
                title="Test Dialog"
                description="This is a test of the Dialog component."
                isOpen={isOpen}
                onClose={() => setIsOpen(false)}
            >
                <p>This content comes from the children prop.</p>
            </Dialog>
        </main>
    );
}