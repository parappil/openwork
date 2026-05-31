import { spawn } from "child_process";
import fs from "fs";
import http from "http";

// The sidecar exposes an HTTP API at localhost:9823? No, 9823 is the Electron CDP.
// Let's find the OpenCode sidecar port from the logs or processes.
