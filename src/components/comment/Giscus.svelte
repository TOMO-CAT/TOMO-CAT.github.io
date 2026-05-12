<script lang="ts">
import Icon from "@iconify/svelte";
import { onMount } from "svelte";
import { commentConfig } from "@/config.ts";

const giscus = commentConfig.giscus;
const isConfigured = Boolean(
	giscus.repo && giscus.repoId && giscus.category && giscus.categoryId,
);
const shouldRender =
	commentConfig.enable && (isConfigured || import.meta.env.DEV);

let container: HTMLDivElement;

function currentGiscusTheme(): "light" | "dark" {
	return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

function updateGiscusTheme() {
	const frame = container?.querySelector<HTMLIFrameElement>(
		"iframe.giscus-frame",
	);
	frame?.contentWindow?.postMessage(
		{
			giscus: {
				setConfig: {
					theme: currentGiscusTheme(),
				},
			},
		},
		"https://giscus.app",
	);
}

function loadGiscus() {
	if (!container || !isConfigured) {
		return;
	}

	container.innerHTML = "";

	const script = document.createElement("script");
	script.src = "https://giscus.app/client.js";
	script.async = true;
	script.crossOrigin = "anonymous";
	script.setAttribute("data-repo", giscus.repo);
	script.setAttribute("data-repo-id", giscus.repoId);
	script.setAttribute("data-category", giscus.category);
	script.setAttribute("data-category-id", giscus.categoryId);
	script.setAttribute("data-mapping", giscus.mapping);
	script.setAttribute("data-strict", giscus.strict ? "1" : "0");
	script.setAttribute(
		"data-reactions-enabled",
		giscus.reactionsEnabled ? "1" : "0",
	);
	script.setAttribute("data-emit-metadata", giscus.emitMetadata ? "1" : "0");
	script.setAttribute("data-input-position", giscus.inputPosition);
	script.setAttribute("data-theme", currentGiscusTheme());
	script.setAttribute("data-lang", giscus.lang);
	script.setAttribute("data-loading", giscus.loading);

	container.appendChild(script);
}

onMount(() => {
	if (!commentConfig.enable || !isConfigured) {
		return;
	}

	loadGiscus();

	const observer = new MutationObserver(updateGiscusTheme);
	observer.observe(document.documentElement, {
		attributes: true,
		attributeFilter: ["class"],
	});

	const darkModePreference = window.matchMedia("(prefers-color-scheme: dark)");
	darkModePreference.addEventListener("change", updateGiscusTheme);

	return () => {
		observer.disconnect();
		darkModePreference.removeEventListener("change", updateGiscusTheme);
		if (container) {
			container.innerHTML = "";
		}
	};
});
</script>

{#if shouldRender}
    <section class="card-base mb-4 px-6 py-6 md:px-9 onload-animation" data-pagefind-ignore aria-labelledby="comments-title">
        <div class="mb-5 flex items-center gap-3">
            <div class="flex h-8 w-8 items-center justify-center rounded-md bg-[var(--btn-regular-bg)] text-[var(--btn-content)] transition">
                <Icon icon="material-symbols:chat-bubble-outline-rounded" class="text-[1.25rem]" />
            </div>
            <h2 id="comments-title" class="text-lg font-bold text-black/80 dark:text-white/80">评论</h2>
        </div>

        {#if isConfigured}
            <div bind:this={container} class="min-h-48" />
        {:else if import.meta.env.DEV}
            <div class="rounded-lg border border-dashed border-[var(--line-divider)] bg-[var(--btn-regular-bg)] px-4 py-3 text-sm text-black/60 dark:text-white/60">
                Giscus 已接入，但还缺少 categoryId。请先在 GitHub 仓库开启 Discussions，再用 giscus.app 选择分类并补全 src/config.ts 中的 commentConfig。
            </div>
        {/if}
    </section>
{/if}
