import adapter from "@sveltejs/adapter-node";
import { sveltekit } from "@sveltejs/kit/vite";
import { defineConfig } from "vite";
import { imagetools } from "vite-imagetools";

export default defineConfig({
    plugins: [
        sveltekit({ adapter: adapter({ out: "build" }) }),
        imagetools({ force: true }),
    ],
    publicDir: "public",
});
