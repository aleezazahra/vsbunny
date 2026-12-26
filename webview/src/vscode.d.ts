import type { WebviewMessage } from "../../src/types";

declare function acquireVsCodeApi():{
    postMessage(message:WebviewMessage):void;
}