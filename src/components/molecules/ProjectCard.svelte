<script lang="ts">
/**
 * 项目卡片（分子）：统一卡片壳 + 单一骨架，无断点分叉。
 * - 卡片壳对齐站点卡片语言（FriendCard/AnimeCard/SkillCard）：
 *   --card-bg + outline-variant 描边 + corner-l，hover 升级描边与 elevation-2；
 * - 代表项目（featured）：高亮边框渐变 + Featured 徽章；
 * - 有封面：通栏 16/9 媒体区（aspect-ratio 锁高 + object-fit: cover），
 *   任何宽度下图片都不可能撑高卡片，手机端不再被拉伸；
 *   加载前显示主题色渐变占位；整张卡片链接至项目详情；
 * - 无封面：回退为精致图标瓷砖头（图标 + 标题/阶段并排），不保留空图槽；
 * - 阶段为 tonal pill：语义色经 inline --project-phase-color 注入
 *   （shipped → tertiary / building → primary / exploring → secondary，
 *   与 ANIME_STATUS_META 的角色映射同源），避免动态 class 触发
 *   Svelte unused-CSS 剥离（见 rules/pitfalls.md 1.6）；
 * - 技术栈微胶囊（micro-badges）：统一 tonal pill 风格；
 * - 操作链接：M3 胶囊操作按钮，带图标与交互动效；
 * - 封面加载失败自动回退到图标形态，不破版。
 */
import I18nKey from "@i18n/i18nKey";
import { i18n } from "@i18n/translation";
import Icon from "@iconify/svelte";
import { reveal } from "@utils/motion";
import { PROJECT_PHASE_META } from "@utils/project-phase";
import { url } from "@utils/url-utils";
import type { ProjectItem } from "@/types/projectsConfig";

let { project, delay = 0 }: { project: ProjectItem; delay?: number } = $props();

let coverFailed = $state(false);

const phase = $derived(PROJECT_PHASE_META[project.phase]);
const keyHighlight = $derived(project.highlights?.[0]);
const showCover = $derived(Boolean(project.cover) && !coverFailed);
</script>

{#snippet coverImage()}
	<img
		src={project.cover}
		alt={project.coverAlt ?? project.title}
		loading="lazy"
		decoding="async"
		onerror={() => (coverFailed = true)}
	/>
	<span class="project-card__scrim" aria-hidden="true"></span>
	{#if project.featured}
		<span class="project-card__featured-badge" aria-hidden="true">
			<Icon icon="material-symbols:star-rounded" />
			<span>{i18n(I18nKey.pinned)}</span>
		</span>
	{/if}
{/snippet}

<article
	class={`project-card ${showCover ? "project-card--with-cover" : "project-card--without-cover"} ${project.featured ? "project-card--featured" : ""}`}
	data-project={project.key}
	style={`--project-phase-color: ${phase.color};`}
	use:reveal={{ delay }}
>
	{#if showCover}
		<div class="project-card__cover">
			{@render coverImage()}
		</div>
	{/if}

	<div class="project-card__body">
		<div class="project-card__header">
			{#if !showCover}
				<span class="project-card__icon" aria-hidden="true">
					<Icon icon={project.icon ?? "material-symbols:deployed-code-outline-rounded"} />
				</span>
			{/if}

			<div class="project-card__heading">
				<div class="project-card__title-row">
					<h2 class="project-card__title">{project.title}</h2>
					{#if project.year}
						<span class="project-card__year">{project.year}</span>
					{/if}
				</div>
				<span class="project-card__phase" data-phase={project.phase}>
					<Icon icon={phase.icon} aria-hidden="true" />
					{i18n(phase.key)}
				</span>
			</div>
		</div>

		<p class="project-card__summary">{project.summary}</p>

		{#if keyHighlight}
			<p class="project-card__highlight">
				<strong>{keyHighlight.value}</strong>
				<span>{keyHighlight.label}</span>
			</p>
		{/if}

		{#if project.technologies.length > 0}
			<ul
				class="project-card__technologies"
				aria-label={i18n(I18nKey.projectTechnologies)}
			>
				{#each project.technologies as technology (technology)}
					<li>{technology}</li>
				{/each}
			</ul>
		{/if}

		<div class="project-card__actions">
			<a
				class="detail-link"
				href={url(`/projects/${encodeURIComponent(project.key)}/`)}
				aria-label={`${i18n(I18nKey.projectDetails)} · ${project.title}`}
			>
				{i18n(I18nKey.projectDetails)} <span aria-hidden="true">→</span>
			</a>
		</div>
	</div>
</article>

<style lang="stylus">
@import "../../styles/breakpoints.styl"

.project-card
	position: relative
	display: flex
	flex-direction: column
	box-sizing: border-box
	min-width: 0
	overflow: hidden
	background: var(--card-bg)
	border: 1px solid var(--outline-variant)
	border-radius: var(--shape-corner-l)
	transition:
		border-color var(--m3e-duration-medium) var(--m3e-easing-emphasized-decelerate),
		box-shadow var(--m3e-duration-medium) var(--m3e-easing-emphasized-decelerate),
		transform var(--m3e-duration-medium) var(--m3e-easing-emphasized-decelerate),
		background-color var(--m3e-duration-medium) var(--m3e-easing-standard)

	&:hover
		border-color: var(--outline)
		box-shadow: var(--m3e-elevation-2)
		transform: translateY(-2px)
		background: unquote("color-mix(in oklab, var(--on-surface) 2%, var(--card-bg))")

	/* 代表项目特色高亮：边框微光 */
	&--featured
		border-color: unquote("color-mix(in oklab, var(--primary) 38%, var(--outline-variant))")
		&:hover
			border-color: var(--primary)

	/* 封面：16/9 稳定比例锁高，图片永远按 cover 裁切，杜绝纵向拉伸 */
	&__cover
		position: relative
		display: block
		width: 100%
		aspect-ratio: 16 / 9
		flex-shrink: 0
		overflow: hidden
		background: linear-gradient(160deg,
			unquote("color-mix(in oklab, var(--primary) 16%, var(--surface-container-low))"),
			var(--surface-container-high))
		text-decoration: none

		&:focus-visible
			outline: 2px solid var(--primary)
			outline-offset: -2px

		> img
			display: block
			width: 100%
			height: 100%
			object-fit: cover
			transition: transform var(--m3e-duration-long) var(--m3e-easing-emphasized-decelerate)

			.project-card:hover &
				transform: scale(1.05)

	&__scrim
		position: absolute
		inset: 0
		pointer-events: none
		background: linear-gradient(180deg, rgba(0, 0, 0, 0.45) 0%, transparent 40%, rgba(0, 0, 0, 0.2) 100%)
		opacity: 0.6
		transition: opacity var(--m3e-duration-medium) var(--m3e-easing-standard)
		.project-card:hover &
			opacity: 0.8

	/* 代表项目封面角标：毛玻璃 + star 图标 */
	&__featured-badge
		position: absolute
		top: 0.625rem
		left: 0.625rem
		z-index: 2
		display: inline-flex
		align-items: center
		gap: 0.25rem
		padding: 0.1875rem 0.5rem
		border-radius: var(--shape-corner-full)
		background: unquote("color-mix(in srgb, #000 60%, transparent)")
		backdrop-filter: blur(0.375rem)
		-webkit-backdrop-filter: blur(0.375rem)
		color: #fff
		font: var(--m3e-type-label-small)
		font-weight: 700
		border: 1px solid rgba(255, 255, 255, 0.15)
		> :global(svg)
			width: 0.875rem
			height: 0.875rem
			color: #facc15

	&__body
		display: flex
		flex-direction: column
		flex: 1
		gap: var(--m3e-space-3)
		min-width: 0
		padding: var(--m3e-space-4) var(--m3e-space-4)

	&__header
		display: flex
		align-items: center
		gap: 0.875rem
		min-width: 0

	/* 无封面紧凑变体：技术栈与源码操作合并一行，纵向节奏与有封面卡片对齐 */
	&--without-cover &__body
		display: grid
		grid-template-columns: minmax(0, 1fr) auto
		gap: 0.75rem 1rem
		padding: 1.125rem 1.25rem

	&--without-cover &__header,
	&--without-cover &__summary,
	&--without-cover &__highlight
		grid-column: 1 / -1

	&--without-cover &__summary
		min-height: 2.8em

	&--without-cover &__technologies
		align-self: center

	&--without-cover &__actions
		align-self: center
		justify-content: flex-end
		margin-top: 0
		padding-top: 0

	@media (max-width: 27.5rem)
		&--without-cover &__body
			grid-template-columns: minmax(0, 1fr)

		&--without-cover &__header,
		&--without-cover &__summary,
		&--without-cover &__highlight
			grid-column: 1

		&--without-cover &__actions
			justify-content: flex-start

	/* 图标瓷砖：无封面项目的视觉锚点（有封面时不渲染） */
	&__icon
		display: flex
		align-items: center
		justify-content: center
		width: 2.875rem
		height: 2.875rem
		flex-shrink: 0
		box-sizing: border-box
		border-radius: var(--shape-corner-m)
		background: linear-gradient(135deg,
			unquote("color-mix(in oklab, var(--primary) 14%, var(--surface-container-high))"),
			var(--surface-container-highest))
		border: 1px solid var(--outline-variant)
		color: var(--primary)
		transition:
			transform var(--m3e-duration-medium) var(--m3e-easing-emphasized-decelerate),
			box-shadow var(--m3e-duration-medium) var(--m3e-easing-emphasized-decelerate)

		> :global(svg)
			width: 1.5rem
			height: 1.5rem

		.project-card:hover &
			transform: translateY(-0.125rem)
			box-shadow: var(--m3e-elevation-1)

	&__heading
		display: flex
		flex-direction: column
		flex: 1
		gap: 0.375rem
		min-width: 0

	&__title-row
		display: flex
		align-items: baseline
		justify-content: space-between
		gap: 0.75rem
		min-width: 0

	&__title
		margin: 0
		min-width: 0
		color: var(--on-surface)
		font: var(--m3e-type-title-small)
		font-weight: 700
		line-height: 1.3
		overflow-wrap: anywhere
		transition: color var(--m3e-duration-short) var(--m3e-easing-standard)

		.project-card:hover &
			color: var(--primary)

	&__year
		flex-shrink: 0
		padding: 0.0625rem 0.375rem
		border-radius: var(--shape-corner-xs)
		background: var(--surface-container-high)
		color: var(--on-surface-variant)
		font: var(--m3e-type-label-small)
		font-variant-numeric: tabular-nums

	/* 阶段 tonal pill：语义色来自 inline --project-phase-color */
	&__phase
		display: inline-flex
		align-items: center
		align-self: flex-start
		gap: 0.3125rem
		min-width: 0
		padding: 0.125rem 0.5625rem
		border-radius: var(--shape-corner-full)
		background: unquote("color-mix(in oklab, var(--project-phase-color) 12%, transparent)")
		color: var(--project-phase-color)
		font: var(--m3e-type-label-small)
		font-weight: 600
		border: 1px solid unquote("color-mix(in oklab, var(--project-phase-color) 20%, transparent)")

		> :global(svg)
			width: 0.875rem
			height: 0.875rem
			flex-shrink: 0

	&__summary
		display: -webkit-box
		min-height: 2.8em
		margin: 0
		overflow: hidden
		-webkit-line-clamp: 2
		-webkit-box-orient: vertical
		color: var(--on-surface-variant)
		font: var(--m3e-type-body-small)
		line-height: 1.5

	/* 关键数字：highlights 的第一项，主色数值 + 说明，左侧强调条 */
	&__highlight
		display: flex
		align-items: baseline
		gap: var(--m3e-space-2)
		min-width: 0
		margin: 0
		padding: var(--m3e-space-1) 0 var(--m3e-space-1) var(--m3e-space-3)
		border-left: 3px solid var(--primary)

		strong
			flex-shrink: 0
			color: var(--primary)
			font: var(--m3e-type-title-medium)
			font-weight: 700
			font-variant-numeric: tabular-nums

		span
			display: -webkit-box
			min-width: 0
			overflow: hidden
			-webkit-line-clamp: 2
			-webkit-box-orient: vertical
			color: var(--on-surface-variant)
			font: var(--m3e-type-label-medium)
			line-height: 1.35

	/* 技术栈徽标：微胶囊（micro-badges）风格 */
	&__technologies
		display: flex
		flex-wrap: wrap
		gap: 0.3125rem
		margin: 0
		padding: 0
		list-style: none

		li
			display: inline-flex
			align-items: center
			padding: 0.125rem 0.5rem
			border-radius: var(--shape-corner-m)
			background: var(--surface-container-high)
			color: var(--on-surface-variant)
			font: var(--m3e-type-label-small)
			font-weight: 500
			transition:
				background-color var(--m3e-duration-short) var(--m3e-easing-standard),
				color var(--m3e-duration-short) var(--m3e-easing-standard)

			&:hover
				background: var(--surface-container-highest)
				color: var(--on-surface)

	/* 操作按钮：M3 胶囊操作按钮 */
	&__actions
		display: flex
		flex-wrap: wrap
		gap: 0.5rem
		margin-top: auto
		padding-top: 0.25rem

		a
			display: inline-flex
			align-items: center
			gap: 0.3125rem
			padding: 0.25rem 0.625rem
			border-radius: var(--shape-corner-m)
			background: unquote("color-mix(in oklab, var(--primary) 8%, transparent)")
			color: var(--primary)
			font: var(--m3e-type-label-medium)
			font-weight: 600
			text-decoration: none
			border: 1px solid unquote("color-mix(in oklab, var(--primary) 16%, transparent)")
			transition:
				background-color var(--m3e-duration-short) var(--m3e-easing-standard),
				box-shadow var(--m3e-duration-short) var(--m3e-easing-standard),
				transform var(--m3e-duration-short) var(--m3e-easing-standard)

			&:hover
				background: unquote("color-mix(in oklab, var(--primary) 16%, transparent)")
				box-shadow: var(--m3e-elevation-1)
				transform: translateY(-1px)

			> :global(svg)
				width: 1rem
				height: 1rem
// Extend the project detail link across the card, including its title and summary.
.project-card__actions a.detail-link
	&::after
		content: ""
		position: absolute
		inset: 0

	&:hover
		transform: none

.project-card:has(.detail-link:focus-visible)
	outline: 2px solid var(--primary)
	outline-offset: 2px
</style>
