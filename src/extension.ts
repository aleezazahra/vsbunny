import * as vscode from "vscode";
import * as fs from "fs";
import { randomBytes } from "crypto";

import type {
    BunnyState,
    ExtensionMessage,
    WebviewMessage
} from "./types";

class BunnyViewProvider implements vscode.WebviewViewProvider {
    public static readonly viewType = "vsbunny.petView";

    private view?: vscode.WebviewView;

    private state: BunnyState = "idle";
    private message = "just chilling...";
    private errors = 0;
    private happiness = 70;

    private typingTimer?: ReturnType<typeof setTimeout>;
    private feedbackTimer?: ReturnType<typeof setTimeout>;

    constructor(private readonly context: vscode.ExtensionContext) {}

    resolveWebviewView(webviewView: vscode.WebviewView): void {
        this.view = webviewView;

        webviewView.webview.options = {
            enableScripts: true,
            localResourceRoots: [
                vscode.Uri.joinPath(
                    this.context.extensionUri,
                    "dist",
                    "webview"
                )
            ]
        };

        webviewView.webview.html = this.getHtml(webviewView.webview);

        webviewView.webview.onDidReceiveMessage(
            (data: WebviewMessage) => {
                switch (data.command) {
                    case "ready":
                        this.update();
                        break;

                    case "pet":
                        this.onPet();
                        break;

                    case "feed":
                        this.onFeed();
                        break;
                }
            }
        );

        webviewView.onDidDispose(() => {
            this.view = undefined;
            this.clearTimers();
        });
    }

    private getHtml(webview: vscode.Webview): string {
        const webviewPath = vscode.Uri.joinPath(
            this.context.extensionUri,
            "dist",
            "webview"
        );

        const indexPath = vscode.Uri.joinPath(webviewPath, "index.html");
        const nonce = randomBytes(16).toString("base64");

        let html = fs.readFileSync(indexPath.fsPath, "utf-8");

        html = html.replace(
            /(<script\b)/g,
            `$1 nonce="${nonce}"`
        );

        html = html.replace(
            /(src|href)="(?:\.\/|\/)([^"]+)"/g,
            (_match, attribute, file) => {
                const uri = webview.asWebviewUri(
                    vscode.Uri.joinPath(webviewPath, file)
                );

                return `${attribute}="${uri}"`;
            }
        );

        return html.replace(
            /<head>/,
            `
            <head>
            <meta http-equiv="Content-Security-Policy"
            content="default-src 'none';
            img-src ${webview.cspSource} data:;
            style-src ${webview.cspSource} 'unsafe-inline';
            script-src 'nonce-${nonce}' ${webview.cspSource};">
            `
        );
    }

    private setState(state: BunnyState, message: string): void {
        this.state = state;
        this.message = message;
        this.update();
    }

    private update(): void {
        const data: ExtensionMessage = {
            command: "update",
            state: this.state,
            message: this.message,
            errors: this.errors,
            happiness: this.happiness
        };

        this.view?.webview.postMessage(data);
    }

    private clearTimers(): void {
        if (this.typingTimer) {
            clearTimeout(this.typingTimer);
            this.typingTimer = undefined;
        }

        if (this.feedbackTimer) {
            clearTimeout(this.feedbackTimer);
            this.feedbackTimer = undefined;
        }
    }

    private returnToIdle(): void {
        this.setState(
            this.errors > 0 ? "error" : "idle",
            this.errors > 0 ? `oh no! ${this.errors} error(s)` : "just chilling..."
        );
    }

    public onTyping(): void {
        if (this.feedbackTimer) {
            clearTimeout(this.feedbackTimer);
            this.feedbackTimer = undefined;
        }

        if (this.errors === 0 && this.state !== "typing") {
            this.setState("typing", "busy bunny...");
        }

        if (this.typingTimer) {
            clearTimeout(this.typingTimer);
        }

        this.typingTimer = setTimeout(() => {
            this.typingTimer = undefined;
            this.returnToIdle();
        }, 1400);
    }

    public onSave(): void {
        this.clearTimers();

        if (this.errors > 0) {
            this.returnToIdle();
            return;
        }

        this.setState("saved", "yipeee! saved!");

        this.feedbackTimer = setTimeout(() => {
            this.feedbackTimer = undefined;
            this.returnToIdle();
        }, 1800);
    }

    private onPet(): void {
        this.happiness = Math.min(100, this.happiness + 8);
        this.showHappyState("hehe, that tickles!", 1800);
    }

    private onFeed(): void {
        this.happiness = Math.min(100, this.happiness + 20);
        this.showHappyState("nom nom nom 🥕", 2200);
    }

    private showHappyState(message: string, duration: number): void {
        this.clearTimers();

        this.setState("happy", message);

        this.feedbackTimer = setTimeout(() => {
            this.feedbackTimer = undefined;
            this.returnToIdle();
        }, duration);
    }

    public onDiagnostics(): void {
        this.errors = vscode.languages.getDiagnostics()
            .reduce(
                (total, [, diagnostics]) =>
                    total + diagnostics.filter(
                        diagnostic =>
                            diagnostic.severity ===
                            vscode.DiagnosticSeverity.Error
                    ).length,
                0
            );

        if (this.errors > 0) {
            this.clearTimers();
            this.setState("error", `oh no! ${this.errors} error(s)`);
        } else if (this.state === "error") {
            this.returnToIdle();
        }
    }

    public dispose(): void {
        this.clearTimers();
    }
}

export function activate(context: vscode.ExtensionContext): void {
    const bunny = new BunnyViewProvider(context);

    context.subscriptions.push(
        vscode.window.registerWebviewViewProvider(
            BunnyViewProvider.viewType,
            bunny
        ),
        vscode.workspace.onDidChangeTextDocument(() => {
            bunny.onTyping();
        }),
        vscode.workspace.onDidSaveTextDocument(() => {
            bunny.onSave();
        }),
        vscode.languages.onDidChangeDiagnostics(() => {
            bunny.onDiagnostics();
        }),
        { dispose: () => bunny.dispose() }
    );
}

export function deactivate(): void {}