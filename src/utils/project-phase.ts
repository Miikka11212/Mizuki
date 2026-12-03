import I18nKey from "@i18n/i18nKey";
import type { ProjectPhase } from "@/types/projectsConfig";

/**
 * 项目阶段的展示元数据：文案 key、图标与语义色角色。
 * 项目卡片与项目详情页共用，保证两处 tonal pill 的颜色与文案一致
 * （shipped → tertiary / building → primary / exploring → secondary）。
 */
export const PROJECT_PHASE_META: Record<
	ProjectPhase,
	{ key: I18nKey; icon: string; color: string }
> = {
	shipped: {
		key: I18nKey.projectPhaseShipped,
		icon: "material-symbols:check-circle-outline-rounded",
		color: "var(--tertiary)",
	},
	building: {
		key: I18nKey.projectPhaseBuilding,
		icon: "material-symbols:construction-rounded",
		color: "var(--primary)",
	},
	exploring: {
		key: I18nKey.projectPhaseExploring,
		icon: "material-symbols:explore-outline-rounded",
		color: "var(--secondary)",
	},
};
