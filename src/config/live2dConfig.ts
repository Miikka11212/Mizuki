import type { Live2DConfig } from "@/types/live2dConfig";
import { withUserConfig } from "../utils/config-overlay.ts";

/**
 * Live2D 看板角色配置。
 * 开启后在桌面宽度（>1280px）左下角加载同源 iframe 中的角色；
 * 关闭时（enable: false）零 DOM、零客户端脚本、零模型请求。
 * 类型见 src/types/live2dConfig.ts。
 */
export const live2dConfig: Live2DConfig = withUserConfig("live2d", {
	enable: true,
	// 相对于 /public 目录。Live2D 官方初音ミク样例（Piapro Character License，
	// 页脚 src/config/FooterConfig.html 中保留 Crypton 署名）；原 NOIR 模型仍在 /pio/models/NOIR/。
	model: "/pio/models/miku/miku.model3.json",
	welcomeMessages: ["Welcome to Miikka's Website!"],
	messages: [
		"What are you doing?",
		"Stop touching me!",
		"Don't bully me like that!",
	],
	size: 280,
	hiddenPages: ["home"], // 首页不显示角色
});
