import type { SidebarPage } from "./sidebarConfig";

/**
 * Live2D 看板角色配置类型。
 * 角色运行在同源 iframe（public/pio/live2d-host.html）里，只在桌面宽度加载。
 */
export interface Live2DConfig {
	/**
	 * 是否启用 Live2D 看板角色。
	 * 关闭时（false）满足零额外负担：不输出 iframe、不打包客户端脚本、不请求模型文件。
	 */
	enable: boolean;
	/** 模型入口文件（*.model3.json），以 "/" 开头时相对于 /public 目录并自动补全 base 路径。 */
	model: string;
	/** 角色首次出现时随机说出的欢迎语。属于站点内容，按站点语言填写。 */
	welcomeMessages: string[];
	/** 点击角色时随机说出的台词。属于站点内容，按站点语言填写。 */
	messages: string[];
	/** 角色显示宽度（像素）。 */
	size: number;
	/** 不显示角色的页面；取值同侧栏的 SidebarPage（读取 #swup-container 的 data-current-page）。 */
	hiddenPages?: SidebarPage[];
}
