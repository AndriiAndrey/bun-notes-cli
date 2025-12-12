#! /usr/bin/env bun
import { noteTableQuery } from "./src/db";
import { initCommander } from "./src/command";

noteTableQuery.run();
initCommander();
