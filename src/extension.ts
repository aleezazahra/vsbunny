import * as vscode from "vscode"
import {randomBytes} from "crypto"

import type{
    BunnyState,
    ExtensionMessage,
    WebviewMessage
} from "./types"

class BunnyViewProvider implements vscode.WebviewViewProvider{
    public static readonly viewType="vsbunny.petView"

    private view?: vscode.WebviewView;
    private state: BunnyState="idle";
    private message="chillin heh";
    private errors=0;
    private idleTimer?: ReturnType<typeof setTimeout>

    constructor(private readonly context: vscode.ExtensionContext){}

    resolveWebviewView(webviewView: vscode.WebviewView, context: vscode.WebviewViewResolveContext, token: vscode.CancellationToken): Thenable<void> | void {
        this.view=webviewView;

        webviewView.webview.options={
            enableScripts:true,
            localResourceRoots:[
                vscode.Uri.joinPath(this.context.extensionUri,"dist","webview")

            ]

        }

        webviewView.webview.html= 
        this.getHtml(webviewView.webview)

        webviewView.webview.onDidReceiveMessage(
            (data:WebviewMessage)=>{
                if(data.command==="ready"){
                    this.update()
                }
                if(data.command=="pet"){
                    this.setState("happy","you petted me <3")
                }
                if(data.command==="feed"){
                    this.setState("happy","nom nom")
                }
            }

        )
    }

    private getHtml(webview:vscode.Webview):string{
        const webviewPath=vscode.Uri.joinPath(
            this.context.extensionUri,
            "dist","webview"
        )

        const indexPath=vscode.Uri.joinPath(webviewPath,"index.html")
        const fs=require("fs") as typeof import("fs")
        const nonce=randomBytes(16).toString("base64")

        let html=fs.readFileSync(indexPath.fsPath,"utf-8")

        html=html.replace(
            /(<scripts\b)/g,
            `$1 nonce="${nonce}"`
        );

        html=html.replace(
            /(src|href)="\.\/([^"]+)"/g,
            (_match,attribute,file)=>{
                const uri=webview.asWebviewUri(
                    vscode.Uri.joinPath(webviewPath,file)

                )
                return `${attribute}="${uri}"`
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
        )


    }

    private setState(state:BunnyState,message:string){
        this.state=state;
        this.message=message;
        this.update();
    }

    private update(){
        const data:ExtensionMessage={
            command:"update",
            state:this.state,
            message:this.message,
            errors:this.errors
        };
        this.view?.webview.postMessage(data)
    }
    public onTyping(){
        this.setState("typing","coding ")

        if (this.idleTimer){
            clearTimeout(this.idleTimer)
        }
        this.idleTimer=setTimeout(()=>{
            if(this.errors===0){
                this.setState("idle","just chilling")
            }
        },3000)

    }

    public onSave(){
        this.setState("saved","yipee,saved")

        setTimeout(()=>{
            if(this.errors===0){
                this.setState("idle","chillin")
            }
        },2000)
    }
    public onDiagnostics(diagnostics:vscode.Diagnostic[]){
        this.errors=diagnostics.filter(
            diagnostics=>
                diagnostics.severity===vscode.DiagnosticSeverity.Error
        ).length

        if(this.errors>0){
             this.setState("error", `oh no! ${this.errors} error(s)`);
        }
        else{
            this.setState("idle","lookin good")
        }
    }
}

export function activate(context:vscode.ExtensionContext){
    const bunny=new BunnyViewProvider(context)

    context.subscriptions.push(
        vscode.window.registerWebviewViewProvider(
            BunnyViewProvider.viewType,
            bunny
        )
    )

    context.subscriptions.push(
        vscode.workspace.onDidChangeTextDocument(()=>{
            bunny.onTyping()
        })
    )
    context.subscriptions.push{
        vscode.workspace.onDidSaveTextDocument(()=>{
            bunny.onSave()
        })
    }

    context.subscriptions.push(
         vscode.languages.onDidChangeDiagnostics(event => {
            const diagnostics = vscode.languages.getDiagnostics()
                .filter(([uri]) => event.uris.some(
                    changedUri => changedUri.toString() === uri.toString()
                ))
                .flatMap(([, items]) => items);

            bunny.onDiagnostics(diagnostics);
        })
    );
       
        export function deactivate(){}    
      
}