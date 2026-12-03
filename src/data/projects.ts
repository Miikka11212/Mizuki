/**
 * 项目页数据源（纯内容）。
 * 页面展示与筛选规则由 src/config/projectsConfig.ts 控制。
 */
import type { ProjectItem } from "@/types/projectsConfig";

export const projectsData: ProjectItem[] = [
	{
		key: "signlab",
		additionalImages: [
			{
				src: "/images/projects/examples.webp",
				alt: "Traffic signs from the experiment with blur, darkness, and noise applied.",
				caption:
					"Examples from the test set show how a distortion can obscure a sign.",
				width: 1280,
				height: 609,
			},
			{
				src: "/images/projects/robustness.webp",
				alt: "Three plots comparing the classifiers as blur, darkness, and noise increase.",
				caption:
					"Each curve tracks a classifier across three levels of image degradation.",
				width: 1280,
				height: 410,
			},
		],
		coverCaption:
			"The demo shows the original traffic sign beside the degraded image and compares predictions from all three models.",
		sections: [
			{
				heading: "How well does a model recognize a damaged sign?",
				body: "Start with a cropped traffic sign and turn up the blur, darkness, or noise. SignLab shows the original and altered images alongside the top predictions from three classifiers, so you can see when they begin to disagree.",
			},
			{
				heading: "What the experiment found",
				body: "On the 12,630-image test set, the CNN trained on clean images scored 98.38% on clean signs. Across nine degraded conditions its average fell to 88.18%. Training with simulated damage raised that average to 94.47%, with a small drop in clean accuracy to 97.33%.",
			},
		],
		title: "SignLab",
		summary:
			"A traffic-sign recognition demo comparing HOG + SVM with clean-trained and corruption-augmented CNNs. Explore how blur, darkness, and noise affect predictions across 43 sign classes.",
		category: "other",
		phase: "shipped",
		technologies: ["Python", "PyTorch", "scikit-learn", "Computer Vision"],
		highlights: [
			{
				value: "98.38%",
				label: "Clean-sign accuracy of the clean-trained CNN",
			},
			{
				value: "94.47%",
				label: "Average accuracy on damaged signs after augmented training",
			},
			{ value: "12,630", label: "Test images across 43 sign classes" },
		],
		featured: true,
		cover: "/images/projects/signlab.webp",
		coverWidth: 960,
		coverHeight: 1037,
		coverAlt:
			"SignLab comparing three traffic-sign classifiers under Gaussian noise.",
		repository: "https://github.com/Miikka11212/CPS843Projcet",
	},
	{
		key: "fpga-alu",
		coverCaption:
			"The first 20 ns of the GHDL control test. After reset, each rising clock edge advances the state.",
		cover: "/images/projects/control-trace.webp",
		coverWidth: 1260,
		coverHeight: 504,
		coverAlt:
			"Clock and state signals stepping through the nine controller states.",
		sections: [
			{
				heading: "From input to display",
				body: "Two registers capture eight-bit inputs on a clock edge. A nine-state controller feeds a decoder that selects one operation at a time. The extended ALU splits the result into two four-bit values for the seven-segment displays.",
			},
			{
				heading: "Checking the circuit",
				body: "The GHDL tests exercise every pair of eight-bit inputs across eight operations for both ALUs. Separate checks cover the controller sequence and the minus sign changing while the displayed digit stays the same. Physical board operation is still unverified.",
			},
		],
		title: "FPGA ALU & Control Unit",
		summary:
			"An 8-bit FPGA arithmetic and logic unit with clocked input registers, a nine-state controller, one-hot operation decoding, and seven-segment displays. Built in VHDL for Cyclone II, with exhaustive ALU simulation tests.",
		category: "other",
		phase: "shipped",
		technologies: ["VHDL", "FPGA", "Quartus II", "GHDL"],
		highlights: [
			{ value: "8-bit", label: "Operands captured in clocked input registers" },
			{ value: "9", label: "Controller states" },
			{
				value: "65,536",
				label: "Input pairs simulated for each of 8 operations",
			},
		],
		repository: "https://github.com/Miikka11212/COE328-Lab06",
	},
	{
		key: "macbook-duo",
		additionalImages: [
			{
				src: "/images/projects/angle-0.webp",
				alt: "Desktop preview at a simulated lid angle of zero degrees.",
				caption: "0° · The desktop starts small and blurred.",
				width: 1280,
				height: 800,
			},
			{
				src: "/images/projects/angle-120.webp",
				alt: "A sharp desktop at the end of the simulated opening motion.",
				caption:
					"120° · The desktop reaches the clear endpoint of this render.",
				width: 1280,
				height: 800,
			},
		],
		coverCaption:
			"At a simulated lid angle of 60°, the desktop opens up in perspective with blur along its edges.",
		cover: "/images/projects/angle-60.webp",
		coverWidth: 1280,
		coverHeight: 800,
		coverAlt: "Desktop preview at 60 degrees with perspective applied.",
		sections: [
			{
				heading: "Opening the lid",
				body: "As the MacBook opens, a blurred and tilted view of the desktop gradually comes into focus. The endpoint is adjustable so the effect finishes at your usual working angle.",
			},
			{
				heading: "From hinge angle to pixels",
				body: "On compatible hardware the app reads the hinge sensor and uses MetalKit and Core Image to render the transition. ScreenCaptureKit supplies the live desktop. A manual slider lets you explore the same effect on a screenshot.",
			},
		],
		title: "MacBook Duo",
		summary:
			"A native macOS visual experiment that uses the MacBook hinge angle to control desktop blur, perspective, and colour dispersion, with live screen capture and a manual preview.",
		category: "desktop",
		phase: "shipped",
		technologies: ["Swift", "MetalKit", "Core Image", "ScreenCaptureKit"],
		highlights: [
			{
				value: "3",
				label:
					"Effects driven by the lid angle: blur, perspective, colour dispersion",
			},
			{ value: "0° → 120°", label: "Opening range shown in the demo renders" },
			{ value: "Live", label: "Desktop captured with ScreenCaptureKit" },
		],
		featured: true,
		repository: "https://github.com/Miikka11212/Macbook-Duo",
	},
	{
		key: "old-launchpad",
		sections: [
			{
				heading: "Keyboard and trackpad",
				body: "Command–Space opens the app grid. A four-finger pinch opens it from the desktop, and spreading four fingers dismisses it. Escape closes an open folder or returns you to the desktop.",
			},
			{
				heading: "Finding an app",
				body: "OldLaunchpad brings the paged icon grid back to macOS. Open it from the menu bar, type to find an app, or browse pages over a blurred view of the wallpaper.",
			},
			{
				heading: "Organizing the grid",
				body: "Drag an icon between two apps to reorder it, or hold it over another icon to create a folder. Folders open into a compact grid with their own pages. Keyboard shortcuts and supported trackpad gestures let you open and dismiss the launcher.",
			},
		],
		title: "OldLaunchpad",
		summary:
			"A native macOS app launcher with a classic Launchpad layout, searchable app grids, drag-and-drop folders, keyboard navigation, and trackpad gestures.",
		category: "desktop",
		phase: "shipped",
		technologies: ["Swift", "macOS"],
		highlights: [
			{ value: "⌘ Space", label: "Opens the app grid" },
			{ value: "4 fingers", label: "Pinch to open, spread to dismiss" },
			{ value: "Folders", label: "Drag one icon onto another to group them" },
		],
		repository: "https://github.com/Miikka11212/Old-LaunchPad",
	},
	{
		key: "translation-workflow",
		sections: [
			{
				heading: "A repair at the line break",
				body: "On a scanned page, “philosopher” can appear as “philo-” at the end of one line and “sopher” at the start of the next. Joining the word before translation keeps it intact. The page manifest makes it possible to check a doubtful correction against the scan.",
			},
			{
				heading: "Cleaning a scanned book",
				body: "Optical character recognition can turn a page number into a stray word, or break a word at the end of a line. This workflow removes running headers and page numbers, rejoins split words, and records which scans were skipped.",
			},
			{
				heading: "Keeping the source traceable",
				body: "The cleanup produced 240 English text pages and a manifest linking each one to its scan. After manual corrections, the text was joined across page breaks for translation so a sentence could be read in context.",
			},
		],
		title: "Translation Workflow",
		summary:
			"Translate a scanned book into another language with a Python workflow.",
		category: "other",
		phase: "shipped",
		technologies: ["Python"],
		highlights: [
			{ value: "240", label: "Cleaned English text pages" },
			{ value: "1 : 1", label: "Each page linked to its scan in a manifest" },
		],
		repository: "https://github.com/Miikka11212/Translation-workflow",
	},
	{
		key: "picture-compressor",
		coverCaption:
			"This JPEG went from 17.23 MB to 1.10 MB, a 93.6% reduction. Its dimensions changed from 7,728 × 5,152 to 6,955 × 4,636 pixels.",
		cover: "/images/projects/figurine-compressed.webp",
		coverWidth: 1200,
		coverHeight: 800,
		coverAlt: "A red-haired figurine framed by pink blossoms.",
		sections: [
			{
				heading: "Preparing a batch of photos",
				body: "This Python utility takes a folder of JPEG or PNG images and writes smaller copies to a separate output folder. That keeps the originals available for a later export at another size.",
			},
			{
				heading: "Choosing the output size",
				body: "The resize ratio controls the pixel dimensions. For example, a ratio of 0.5 turns a 4000 × 3000 image into a 2000 × 1500 copy. A separate quality setting controls JPEG compression.",
			},
		],
		title: "Picture Compressor",
		summary: "Resize pictures with a small Python utility.",
		category: "desktop",
		phase: "shipped",
		technologies: ["Python"],
		highlights: [
			{ value: "93.6%", label: "Smaller file in the sample JPEG" },
			{ value: "17.23 → 1.10 MB", label: "Sample photo before and after" },
		],
		repository: "https://github.com/Miikka11212/picture-compressor",
	},
	{
		key: "coe528_bookstore",
		additionalImages: [
			{
				src: "/images/projects/receipt.webp",
				alt: "Purchase receipt showing the book, final cost, and remaining points.",
				caption:
					"The receipt shows the price paid after redeeming points and the customer’s new balance.",
				width: 800,
				height: 400,
			},
		],
		coverCaption:
			"The customer view shows each book’s price and the option to spend loyalty points.",
		cover: "/images/projects/bookstore.webp",
		coverWidth: 1200,
		coverHeight: 800,
		coverAlt:
			"Customer shop with a points balance, three books, and purchase options.",
		sections: [
			{
				heading: "Two sides of the bookshop",
				body: "The owner adds books and registers customer accounts. Customers browse the catalogue, buy a book, and see their balance update on the receipt. Each dollar spent earns ten points, and a hundred points can take one dollar off a purchase.",
			},
			{
				heading: "How the screens fit together",
				body: "Built in JavaFX for COE528, the app uses the State pattern for navigation. A shared context holds the store data while individual screen classes handle login, inventory, shopping, and checkout. Inventory and account changes last for the current session.",
			},
		],
		title: "Bookstore System",
		summary: "A Java bookstore system built for the COE528 course project.",
		category: "desktop",
		phase: "shipped",
		technologies: ["Java"],
		highlights: [
			{ value: "10 pts", label: "Earned for every dollar spent" },
			{ value: "100 pts", label: "Redeem for $1 off a purchase" },
			{ value: "State", label: "Design pattern behind the screen navigation" },
		],
		repository: "https://github.com/Miikka11212/COE528_BookStore",
	},
];

/** 获取所有项目数据列表 */
export function getProjectsList(): ProjectItem[] {
	return projectsData;
}
