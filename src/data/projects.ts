/**
 * 项目页数据源（纯内容）。
 * 页面展示与筛选规则由 src/config/projectsConfig.ts 控制。
 */
import type { ProjectItem } from "@/types/projectsConfig";

export const projectsData: ProjectItem[] = [
	{
		key: "signlab",
		title: "SignLab",
		summary:
			"A traffic-sign recognition demo comparing HOG + SVM with clean-trained and corruption-augmented CNNs. Explore how blur, darkness, and noise affect predictions across 43 sign classes.",
		category: "other",
		phase: "shipped",
		technologies: ["Python", "PyTorch", "scikit-learn", "Computer Vision"],
		featured: true,
		cover: "/images/projects/signlab.png",
		coverAlt:
			"SignLab comparing three traffic-sign classifiers under Gaussian noise.",
		repository: "https://github.com/Miikka11212/CPS843Projcet",
	},
	{
		key: "fpga-alu",
		title: "FPGA ALU & Control Unit",
		summary:
			"An 8-bit FPGA arithmetic and logic unit with clocked input registers, a nine-state controller, one-hot operation decoding, and seven-segment displays. Built in VHDL for Cyclone II, with exhaustive ALU simulation tests.",
		category: "other",
		phase: "shipped",
		technologies: ["VHDL", "FPGA", "Quartus II", "GHDL"],
		repository: "https://github.com/Miikka11212/COE328-Lab06",
	},
	{
		key: "macbook-duo",
		title: "MacBook Duo",
		summary:
			"A native macOS visual experiment that uses the MacBook hinge angle to control desktop blur, perspective, and colour dispersion, with live screen capture and a manual preview.",
		category: "desktop",
		phase: "shipped",
		technologies: ["Swift", "MetalKit", "Core Image", "ScreenCaptureKit"],
		featured: true,
		repository: "https://github.com/Miikka11212/Macbook-Duo",
	},
	{
		key: "old-launchpad",
		title: "OldLaunchpad",
		summary:
			"A native macOS app launcher with a classic Launchpad layout, searchable app grids, drag-and-drop folders, keyboard navigation, and trackpad gestures.",
		category: "desktop",
		phase: "shipped",
		technologies: ["Swift", "macOS"],
		repository: "https://github.com/Miikka11212/Old-LaunchPad",
	},
	{
		key: "translation-workflow",
		title: "Translation Workflow",
		summary:
			"Translate a scanned book into another language with a Python workflow.",
		category: "other",
		phase: "shipped",
		technologies: ["Python"],
		repository: "https://github.com/Miikka11212/Translation-workflow",
	},
	{
		key: "picture-compressor",
		title: "Picture Compressor",
		summary: "Resize pictures with a small Python utility.",
		category: "desktop",
		phase: "shipped",
		technologies: ["Python"],
		repository: "https://github.com/Miikka11212/picture-compressor",
	},
	{
		key: "coe528_bookstore",
		title: "Bookstore System",
		summary: "A Java bookstore system built for the COE528 course project.",
		category: "desktop",
		phase: "shipped",
		technologies: ["Java"],
		repository: "https://github.com/Miikka11212/COE528_BookStore",
	},
];

/** 获取所有项目数据列表 */
export function getProjectsList(): ProjectItem[] {
	return projectsData;
}
