
import { useEffect, useState } from "react";

import Bunny from "./components/Bunny";
import Status from "./components/Status";
import Actions from "./components/Actions";

import type {
    BunnyState,
    ExtensionMessage
} from "../../src/types";

export default function App() {
    const [state, setState] = useState<BunnyState>("idle");
    const [message, setMessage] = useState("Just hanging out...");
    const [errors, setErrors] = useState(0);

    useEffect(() => {
        const handleMessage = (event: MessageEvent<ExtensionMessage>) => {
            const data = event.data;

            if (data.command !== "update") return;

            setState(data.state);
            setMessage(data.message);
            setErrors(data.errors);
        };

        window.addEventListener("message", handleMessage);

        acquireVsCodeApi().postMessage({
            command: "ready"
        });

        return () => {
            window.removeEventListener("message", handleMessage);
        };
    }, []);

    const send = (command: "pet" | "feed") => {
      
        vscodeApi.postMessage({ command });
    };

    return (
        <main className="flex flex-col gap-4 p-3">

            <header className="flex items-center justify-between">
                <h1 className="text-lg font-extrabold tracking-tight">
                    <span className="text-pink-400">♡</span> bunbun
                </h1>

                <span className="text-[10px] text-[var(--vscode-descriptionForeground)]">
                    ● your coding buddy
                </span>
            </header>

            <Bunny state={state} />

            <Status
                state={state}
                message={message}
                errors={errors}
            />

            <Actions
                onPet={() => send("pet")}
                onFeed={() => send("feed")}
            />

            <footer className="pt-2 text-center text-[10px] text-[var(--vscode-descriptionForeground)]">
                made with love by aleeza
            </footer>

        </main>
    );
}

const vscodeApi = acquireVsCodeApi();
