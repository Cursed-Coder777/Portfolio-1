export const navLinks = [
	{
		id: "about",
		title: "About",
	},
	{
		id: "works",
		title: "Works",
	},
	{
		id: "contact",
		title: "Contact",
	},
];

const services = [
  {
    title: "3D Web Developer",
    icon: "/web.webp",
  },
  {
    title: "Full Stack Developer",
    icon: "/backend.webp",
  },
  {
    title: "Interactive UI Developer",
    icon: "/creator.webp",
  },
  {
    title: "Web Performance Optimizer",
    icon: "/mobile.webp",
  },
];
const technologies = [
	{
		name: "HTML 5",
		icon: "/tech/html.webp",
	},
	{
		name: "CSS 3",
		icon: "/tech/css.webp",
	},
	{
		name: "JavaScript",
		icon: "/tech/javascript.webp",
	},
	{
		name: "TypeScript",
		icon: "/tech/typescript.webp",
	},
	{
		name: "React JS",
		icon: "/tech/reactjs.webp",
	},
	{
		name: "Next.JS",
		icon: "/tech/nextjs.svg",
	},
	// {
	// 	name: "Redux Toolkit",
	// 	icon: "/tech/redux.webp",
	// },
	{
		name: "Tailwind CSS",
		icon: "/tech/tailwind.webp",
	},
	{
		name: "Three JS",
		icon: "/tech/threejs.webp",
	},
	{
		name: "git",
		icon: "/tech/git.webp",
	},
	// {
	// 	name: "figma",
	// 	icon: "/tech/figma.webp",
	// },
	// {
	// 	name: "wordpress",
	// 	icon: "/tech/wordpress.webp",
	// },
	// {
	// 	name: "bootstrap",
	// 	icon: "/tech/bootstrap.webp",
	// },
];

const experiences = [
	{
		title: "Wordpress Developer & UI/UX Designer",
		company_name: "A.V.M Auto",
		icon: "/company/avm.webp",
		iconBg: "#383E56",
		date: "2020 -  2023",
		points: [
			"Self-Taught Expertise: Gained proficiency in WordPress and UI/UX design through independent learning.",
			"Collaborative Design: Worked closely with stakeholders to gather feedback and iterate on the portfolio website's interactivity.",
			"Successful Website Development: Designed and developed a visually appealing and user-friendly portfolio website using WordPress.",
			"Positive Business Impact: Contributed to +54.25% sales and overall business growth through the improved website."
		],
	},
	{
		title: "Next.JS Developer",
		company_name: "Sparkbright Engineering",
		icon: "/company/sparkbright.webp",
		iconBg: "#E6DEDD",
		date: "2023 - 2024",
		points: [
			"Self-Taught Expertise: Gained proficiency in React.JS and Next.JS through independent learning.",
			"Successful Website Development: Designed and developed a visually appealing and user-friendly portfolio website using Next.JS.",
			"Collaborative Design: Worked closely with stakeholders to gather feedback and iterate on the portfolio website's interactivity."
		],
	},
	{
		title: "Software Developer",
		company_name: "Way to Web Pvt. Ltd.",
		icon: "/company/wtw.jpg",
		iconBg: "#E6DEDD",
		date: "2024 - Present",
		points: [
			"Developing and maintaining Wordpress Site for A.V.M Auto The Car Body Shop based in Ahmedabad, Gujarat India.",
			"Analyzing feedbacks and fixing bugs.",
			"Search Engine Optimization.",
			"Design Maintainence and hosting maintenance.",
		],
	},
];

const testimonials = [
	{
		id: 1,
		testimonial:
			"Behance is a social media platform owned by Adobe whose main focus is to showcase and discover creative work.",
		name: "Cursed Coder",
		image: "/socialmedia/behance.svg",
		link: "",
	},
	{
		id: 2,
		testimonial:
			"LinkedIn is a business and employment-focused social media platform that works through websites and mobile apps.",
		name: "Cursed Coder",
		image: "/socialmedia/linkedin.svg",
		link: "",
	},
	{
		id: 3,
		testimonial:
			"Dribbble is a self-promotion and social networking platform for digital designers and creatives. It serves as a design portfolio.",
		name: "Cursed Coder",
		image: "/socialmedia/dribble.svg",
		link: "",
	},
	{
		id: 4,
		testimonial:
			"Also do check out my UI/UX Portfolio where I have shared by design studies.",
		name: "Cursed Coder",
		image: "/socialmedia/portfolio.svg",
		link: "",
	},
	{
		id: 5,
		testimonial:
			"Also do check out my Github Profile where I have shared all my codes from basic to advanced.",
		name: "Cursed Coder",
		image: "/tech/github.webp",
		link: "",
	},
];


const projects :{
	name: string;
	description: string;
	tags: {
		name: string;
		color: string;
	}[];
	image: string;
	source_code_link?: string;
	deploy_link: string;
	platform: "Netlify" | "Vercel" | "Figma" | "Wordpress" | "Web"
}[] = [
	{
		name: "Cozy Cafes",
		description:
			"A 3D interactive experience featuring two stylized cafe scenes side-by-side with a split-screen slider. Built with Three.js WebGPU, custom TSL compositor effects, day/night toggle, and GSAP animations.",
		tags: [
			{
				name: "three.js",
				color: "blue-text-gradient",
			},
			{
				name: "webgpu",
				color: "green-text-gradient",
			},
			{
				name: "gsap",
				color: "orange-text-gradient",
			},
		],
		image: "/projectimg/cozy-cafes.png",
		// source_code_link: "https://github.com/Cursed-Coder777/Cozy-Cafes",
		platform: "Vercel",
		deploy_link: "https://cozy-cafes.vercel.app/",
	},
	{
		name: "Cocktails",
		description:
			"A premium UI clone of a high-end cocktail website with cinematic GSAP ScrollTrigger animations, video scrub synchronization, and a refined Tailwind CSS interface built with React.",
		tags: [
			{
				name: "react",
				color: "blue-text-gradient",
			},
			{
				name: "gsap",
				color: "green-text-gradient",
			},
			{
				name: "tailwind",
				color: "orange-text-gradient",
			},
		],
		image: "/projectimg/cocktails.png",
		// source_code_link: "https://github.com/Cursed-Coder777/Cocktails",
		platform: "Vercel",
		deploy_link: "https://cocktails-ui-two.vercel.app/",
	},
	{
		name: "Fizzi",
		description:
			"An interactive 3D marketing landing page for the Fizzi soda brand featuring React Three Fiber View Portals, GSAP scroll-triggered animations, and headless Prismic CMS integration.",
		tags: [
			{
				name: "next.js",
				color: "blue-text-gradient",
			},
			{
				name: "three.js",
				color: "green-text-gradient",
			},
			
		],
		image: "/projectimg/fizzi.png",
		// source_code_link: "https://github.com/Cursed-Coder777/fizzi",
		platform: "Vercel",
		deploy_link: "https://fizzi-phi-eight.vercel.app/",
	},
	{
		name: "Nimbus Keyboards",
		description:
			"An e-commerce marketing site for Nimbus mechanical keyboards with interactive 3D product displays, real-time color customization, a switch playground, and Prismic CMS content management.",
		tags: [
			{
				name: "next.js",
				color: "blue-text-gradient",
			},
			{
				name: "three.js",
				color: "green-text-gradient",
			},
			
			{
				name: "tailwind",
				color: "pink-text-gradient",
			},
		],
		image: "/projectimg/nimbus-keyboards.png",
		// source_code_link: "https://github.com/Cursed-Coder777/Nimbus-Keyboards",
		platform: "Vercel",
		deploy_link: "",
	},
	{
		name: "Suburbia",
		description:
			"A skateboarding brand website with a 3D skateboard customizer, Matter.js physics-powered footer, interactive hero with GSAP animations, and Prismic CMS for headless content.",
		tags: [
			{
				name: "next.js",
				color: "blue-text-gradient",
			},
			{
				name: "three.js",
				color: "green-text-gradient",
			},
			{
				name: "matter.js",
				color: "orange-text-gradient",
			},
		
		],
		image: "/projectimg/suburbia.png",
		// source_code_link: "https://github.com/Cursed-Coder777/suburbia",
		platform: "Vercel",
		deploy_link: "https://suburbia-mocha.vercel.app/",
	},
	{
		name: "X Clone",
		description:
			"A full-stack social media platform clone of X (Twitter) built with the T3 Stack — featuring posts, likes, bookmarks, real-time DMs, notifications, infinite scrolling feed, and NextAuth authentication.",
		tags: [
			{
				name: "next.js",
				color: "blue-text-gradient",
			},
			{
				name: "trpc",
				color: "green-text-gradient",
			},
			{
				name: "prisma",
				color: "orange-text-gradient",
			},
			{
				name: "nextauth",
				color: "pink-text-gradient",
			},
		],
		image: "/projectimg/x-clone.png",
		// source_code_link: "https://github.com/Cursed-Coder777/X",
		platform: "Vercel",
		deploy_link: "https://x-pi-inky.vercel.app/",
	},
];

export { services, technologies,experiences, testimonials, projects };
