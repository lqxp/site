import { computed } from "vue";
import { useRoute } from "#imports";
import { numberFormat, pluralRules } from "../utils/intl";
import words from "../i18n.json";

type Node = string | { [key: string]: Node };
const dicts: Record<string, Node> = words;

function say(locale: string, key: string, params: Record<string, string> = {}): string {
  let node: Node | undefined = dicts[locale];
  for (const part of key.split(".")) node = typeof node === "object" ? node[part] : undefined;
  if (typeof node === "object") node = node[pluralRules(locale).select(Number(params["count"]))] ?? node["other"];
  let text = typeof node === "string" ? node : key;
  for (const [k, v] of Object.entries(params)) text = text.replaceAll(`{${k}}`, k === "count" ? numberFormat(locale).format(Number(v)) : v);
  return text;
}

/** The app's words, in the language of the page. */
export function useI18n() {
  const route = useRoute();
  const locale = computed(() => (typeof route.params["lang"] === "string" && route.params["lang"]) || "en");
  return { locale, t: (key: string, params?: Record<string, string>) => say(locale.value, key, params) };
}
