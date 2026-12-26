
import { useEffect, useState } from "react";
import Bunny from "./components/Bunny";
import Status from "./components/Status";
import Actions from "./components/Actions";
import type { BunnyState, WebviewMessage, ExtensionMessage } from "../../src/types";

declare function acquireVsCodeApi(): {
    postMessage(message: WebviewMessage): void;
};

const vscodeApi = acquireVsCodeApi();

export default function App() {
    const [state, setState] = useState<BunnyState>("idle");
    const [message, setMessage] = useState("just chilling...");
    const [errors, setErrors] = useState(0);

    useEffect(() => {
        const handleMessage = (event: MessageEvent<ExtensionMessage>) => {
            const data = event.data;

            if (data.command === "update") {
                setState(data.state);
                setMessage(data.message);
                setErrors(data.errors);
            }
        };

        window.addEventListener("message", handleMessage);

        vscodeApi.postMessage({ command: "ready" });

        return () => {
            window.removeEventListener("message", handleMessage);
        };
    }, []);

    const send = (command: "pet" | "feed") => {
        vscodeApi.postMessage({ command });
    };

    return (
        <main className="flex flex-col gap-4 p-4">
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
                made with love, by bunbun
            </footer>
        </main>
    );
}
