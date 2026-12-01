import { defaultContent, defaultSettings } from "@/data/settings";
import type { BusinessSettings, SiteContent } from "@/types";
import { createStore, isObject } from "./storage";

export const settingsStore = createStore<BusinessSettings>("settings", defaultSettings, isObject);
export const contentStore = createStore<SiteContent>("content", defaultContent, isObject);
