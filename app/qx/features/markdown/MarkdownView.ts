import { defineComponent, h } from "vue";
export default defineComponent({ props: { text: String, isKnownMention: Function }, render() { return h("p", this.text); } });
