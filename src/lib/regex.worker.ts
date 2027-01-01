import { findMatches } from "./regex";
import type { RegexRequest } from "./regex";

self.onmessage = ({ data }: MessageEvent<RegexRequest>) => self.postMessage(findMatches(data));
self.postMessage("ready");
