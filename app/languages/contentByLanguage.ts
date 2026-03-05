import { englishCopy } from "./english/copy";
import { francaisCopy } from "./francais/copy";
import type { LanguageCode, SiteCopy } from "./types";

export const contentByLanguage: Record<LanguageCode, SiteCopy> = {
  EN: englishCopy,
  FR: francaisCopy,
};
