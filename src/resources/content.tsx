// import { About, Blog, Gallery, Home, Newsletter, Person, Social, Work } from "@/types";
// import { Line, Row, Text } from "@once-ui-system/core";

// const person: Person = {
//   firstName: "Kunj",
//   lastName: "jarsaniya",
//   name: `kunjjarsaniya`,
//   role: "Full Stack Developer",
//   avatar: "/images/Logo.jpg",
//   email: "kunjjarsaniya07@gmail.com",
//   location: "Asia/India", // Expecting the IANA time zone identifier, e.g., 'Europe/Vienna'
//   languages: ["English", "Bahasa"], // optional: Leave the array empty if you don't want to display languages
// };

// const newsletter: Newsletter = {
//   display: true,
//   title: <>Subscribe to {person.firstName}'s Newsletter</>,
//   description: <>My weekly newsletter about creativity and engineering</>,
// };

// const social: Social = [
//   // Links are automatically displayed.
//   // Import new icons in /once-ui/icons.ts
//   // Set essentials: true for links you want to show on the about page
//   {
//     name: "GitHub",
//     icon: "github",
//     link: "https://github.com/kunjjarsaniya",
//     essential: true,
//   },
//   {
//     name: "LinkedIn",
//     icon: "linkedin",
//     link: "https://www.linkedin.com/in/kunj-jarsaniya07",
//     essential: true,
//   },
//   {
//     name: "Instagram",
//     icon: "instagram",
//     link: "https://www.instagram.com/kunjjarsaniya/",
//     essential: false,
//   },
//   {
//     name: "Email",
//     icon: "email",
//     link: `mailto:${person.email}`,
//     essential: true,
//   },
// ];

// const home: Home = {
//   path: "/",
//   image: "/images/og/home.jpg",
//   label: "Home",
//   title: `${person.name}'s Portfolio`,
//   description: `Portfolio website showcasing my work as a ${person.role}`,
//   headline: <>Building bridges between design and code</>,
//   featured: {
//     display: true,
//     title: (
//       <Row gap="12" vertical="center">
//         <strong className="ml-4">Kunj Jarsaniya</strong>{" "}
//         <Line background="brand-alpha-strong" vert height="20" />
//         <Text marginRight="4" onBackground="brand-medium">
//           Full Stack Developer
//         </Text>
//       </Row>
//     ),
//     href: "/work/building-once-ui-a-customizable-design-system",
//   },
//   subline: (
//     <>
//     I'm Selene, a design engineer at <Text as="span" size="xl" weight="strong">ONCE UI</Text>, where I craft intuitive <br /> user experiences. After hours, I build my own projects.
// </>
//   ),
// };

// const about: About = {
//   path: "/about",
//   label: "About",
//   title: `About – ${person.name}`,
//   description: `Meet ${person.name}, ${person.role} from ${person.location}`,
//   tableOfContent: {
//     display: true,
//     subItems: false,
//   },
//   avatar: {
//     display: true,
//   },
//   calendar: {
//     display: true,
//     link: "https://cal.com",
//   },
//   intro: {
//     display: true,
//     title: "Introduction",
//     description: (
//       <>
//         Selene is a Jakarta-based design engineer with a passion for transforming complex challenges
//         into simple, elegant design solutions. Her work spans digital interfaces, interactive
//         experiences, and the convergence of design and technology.
//       </>
//     ),
//   },
//   work: {
//     display: true, // set to false to hide this section
//     title: "Work Experience",
//     experiences: [
//       {
//         company: "FLY",
//         timeframe: "2022 - Present",
//         role: "Senior Design Engineer",
//         achievements: [
//           <>
//             Redesigned the UI/UX for the FLY platform, resulting in a 20% increase in user
//             engagement and 30% faster load times.
//           </>,
//           <>
//             Spearheaded the integration of AI tools into design workflows, enabling designers to
//             iterate 50% faster.
//           </>,
//         ],
//         images: [
//           // optional: leave the array empty if you don't want to display images
//           {
//             src: "/images/projects/project-01/cover-01.jpg",
//             alt: "Once UI Project",
//             width: 16,
//             height: 9,
//           },
//         ],
//       },
//       {
//         company: "Creativ3",
//         timeframe: "2018 - 2022",
//         role: "Lead Designer",
//         achievements: [
//           <>
//             Developed a design system that unified the brand across multiple platforms, improving
//             design consistency by 40%.
//           </>,
//           <>
//             Led a cross-functional team to launch a new product line, contributing to a 15% increase
//             in overall company revenue.
//           </>,
//         ],
//         images: [],
//       },
//     ],
//   },
//   studies: {
//     display: true, // set to false to hide this section
//     title: "Studies",
//     institutions: [
//       {
//         name: "University of Jakarta",
//         description: <>Studied software engineering.</>,
//       },
//       {
//         name: "Build the Future",
//         description: <>Studied online marketing and personal branding.</>,
//       },
//     ],
//   },
//   technical: {
//     display: true, // set to false to hide this section
//     title: "Technical skills",
//     skills: [
//       {
//         title: "Figma",
//         description: (
//           <>Able to prototype in Figma with Once UI with unnatural speed.</>
//         ),
//         tags: [
//           {
//             name: "Figma",
//             icon: "figma",
//           },
//         ],
//         // optional: leave the array empty if you don't want to display images
//         images: [
//           {
//             src: "/images/projects/project-01/cover-02.jpg",
//             alt: "Project image",
//             width: 16,
//             height: 9,
//           },
//           {
//             src: "/images/projects/project-01/cover-03.jpg",
//             alt: "Project image",
//             width: 16,
//             height: 9,
//           },
//         ],
//       },
//       {
//         title: "Next.js",
//         description: (
//           <>Building next gen apps with Next.js + Once UI + Supabase.</>
//         ),
//         tags: [
//           {
//             name: "JavaScript",
//             icon: "javascript",
//           },
//           {
//             name: "Next.js",
//             icon: "nextjs",
//           },
//           {
//             name: "Supabase",
//             icon: "supabase",
//           },
//         ],
//         // optional: leave the array empty if you don't want to display images
//         images: [
//           {
//             src: "/images/projects/project-01/cover-04.jpg",
//             alt: "Project image",
//             width: 16,
//             height: 9,
//           },
//         ],
//       },
//     ],
//   },
// };

// const blog: Blog = {
//   path: "/blog",
//   label: "Blog",
//   title: "Writing about design and tech...",
//   description: `Read what ${person.name} has been up to recently`,
//   // Create new blog posts by adding a new .mdx file to app/blog/posts
//   // All posts will be listed on the /blog route
// };

// const work: Work = {
//   path: "/work",
//   label: "Work",
//   title: `Projects – ${person.name}`,
//   description: `Design and dev projects by ${person.name}`,
//   // Create new project pages by adding a new .mdx file to app/blog/posts
//   // All projects will be listed on the /home and /work routes
// };

// const gallery: Gallery = {
//   path: "/gallery",
//   label: "Gallery",
//   title: `Photo gallery – ${person.name}`,
//   description: `A photo collection by ${person.name}`,
//   // Images by https://lorant.one
//   // These are placeholder images, replace with your own
//   images: [
//     {
//       src: "/images/gallery/horizontal-1.jpg",
//       alt: "image",
//       orientation: "horizontal",
//     },
//     {
//       src: "/images/gallery/vertical-4.jpg",
//       alt: "image",
//       orientation: "vertical",
//     },
//     {
//       src: "/images/gallery/horizontal-3.jpg",
//       alt: "image",
//       orientation: "horizontal",
//     },
//     {
//       src: "/images/gallery/vertical-1.jpg",
//       alt: "image",
//       orientation: "vertical",
//     },
//     {
//       src: "/images/gallery/vertical-2.jpg",
//       alt: "image",
//       orientation: "vertical",
//     },
//     {
//       src: "/images/gallery/horizontal-2.jpg",
//       alt: "image",
//       orientation: "horizontal",
//     },
//     {
//       src: "/images/gallery/horizontal-4.jpg",
//       alt: "image",
//       orientation: "horizontal",
//     },
//     {
//       src: "/images/gallery/vertical-3.jpg",
//       alt: "image",
//       orientation: "vertical",
//     },
//   ],
// };

// export { person, social, newsletter, home, about, blog, work, gallery };








import { About, Blog, Gallery, Home, Newsletter, Person, Social, Work } from "@/types";
import { Line, Row, Text } from "@once-ui-system/core";

const person: Person = {
  firstName: "Kunj",
  lastName: "Jarsaniya",
  name: "Kunj Jarsaniya",
  role: "Full Stack Developer",
  avatar: "/images/KunjXCode.png", // Ensure this image exists in your public folder
  email: "kunjjarsaniya07@gmail.com",
  // location: "Asia/Kolkata",
  location: "India, Gujarat",
  languages: ["English", "Hindi", "Gujarati"],
};

// const newsletter: Newsletter = {
//   display: true,
//   title: <>Subscribe to {person.firstName}'s Updates</>,
//   description: <>Occasional insights on Full Stack Development and AI integrations.</>,
// };




const newsletter: Newsletter = {
  display: true,
  title: <>Get in touch with me</>,
  description: <>Drop your email here. I will get back to you with my latest updates as soon as possible.</>,
};











const social: Social = [
  {
    name: "GitHub",
    icon: "github",
    link: "https://github.com/kunjjarsaniya",
    essential: true,
  },
  {
    name: "LinkedIn",
    icon: "linkedin",
    link: "https://www.linkedin.com/in/kunj-jarsaniya07", // Inferred from standard naming, please verify exact URL
    essential: true,
  },
  {
    name: "Instagram",
    icon: "instagram",
    link: "https://www.instagram.com/kunjjarsaniya/",
    essential: false,
  },
  {
    name: "Email",
    icon: "email",
    link: `mailto:${person.email}`,
    essential: true,
  },
];

// const home: Home = {
//   path: "/",
//   image: "/images/og/home.jpg",
//   label: "Home",
//   title: `${person.name} | Full Stack Developer`,
//   description: `Portfolio website of ${person.name}, a developer specializing in the MERN Stack.`,
//   headline: <>Transforming ideas into <br/> robust web applications.</>, // New Tagline
//   featured: {
//     display: true,
//     title: (
//       <Row gap="12" vertical="center">
//         <strong className="ml-4">Latest Project</strong>{" "}
//         <Line background="brand-alpha-strong" vert height="20" />
//         <Text marginRight="4" onBackground="brand-medium">
//           Masterji LMS
//         </Text>
//       </Row>
//     ),
//     href: "/work/masterji-lms", // You will need to create this page content later
//   },
//   subline: (
//     <>
//       I'm Kunj, a developer from India building responsive, real-time <br /> 
//       applications using <Text as="span" size="xl" weight="strong">Next.js</Text> and the <Text as="span" size="xl" weight="strong">MERN Stack</Text>.
//     </>
//   ),
// };





// new home data
const home: Home = {
  path: "/",
  image: "/images/og/home.jpg",
  label: "Home",
  title: `${person.name} | Full Stack Developer`,
  description: `Portfolio website of ${person.name}, a developer specializing in the MERN Stack.`,
  headline: <>Transforming ideas into <br /> robust web applications</>,
  featured: {
    display: true,
    title: (
      <Row gap="12" vertical="center">
        <strong className="ml-4">Latest Project</strong>{" "}
        <Line background="brand-alpha-strong" vert height="20" />
        <Text marginRight="4" onBackground="brand-medium">
          RankUp - AI Learning Assistant
        </Text>
      </Row>
    ),
    href: "https://rankup-kunj.vercel.app/", // Make sure to create this page in your content folder
    target: "_blank",
    rel: "noopener noreferrer"
  },
  subline: (
    <>
      I'm Kunj, a developer from India building responsive, real-time <br />
      applications using <Text as="span" size="xl" weight="strong">Next.js</Text> and the <Text as="span" size="xl" weight="strong">MERN Stack</Text>.
    </>
  ),
};




const about: About = {
  path: "/about",
  label: "About",
  title: `About – ${person.name}`,
  description: `Meet ${person.name}, ${person.role} based in India.`,
  tableOfContent: {
    display: true,
    subItems: false,
  },
  avatar: {
    display: true,
  },
  calendar: {
    display: false,
    link: "https://cal.com/kunjjarsaniya", // Update if he has a calendar link, or set display to false
  },
  intro: {
    display: true,
    title: "Introduction",
    description: (
      <>
        Kunj is a skilled MERN Stack Developer proficient in building responsive, real-time web applications
        with a sharp focus on performance. With a passion for integrating AI into modern interfaces,
        he crafts solutions that are not just functional, but intelligent.
      </>
    ),
  },
  work: {
    display: true,
    title: "Experience & Achievements",
    experiences: [
      {
        company: "NU-Tech Hackathon",
        timeframe: "2025",
        role: "Participant & Contributor",
        achievements: [
          <>
            Developed an educational programming game using PHP, HTML, CSS, and JS to teach core coding concepts.
          </>,
          <>
            Demonstrated rapid prototyping and logic implementation under time constraints.
          </>,
        ],
        images: [],
      },
      {
        company: "Sheryians Coding School",
        timeframe: "2024",
        role: "Job Ready Cohort",
        achievements: [
          <>
            Certified Full Stack Developer proficient in Frontend, Backend, DSA, and DevOps (Docker/Kubernetes).
          </>,
        ],
        images: [],
      },
    ],
  },
  studies: {
    display: true,
    title: "Education",
    institutions: [
      {
        name: "Noble University",
        description: <>Diploma in Computer Engineering (2023 - 2026)</>,
      },
    ],
  },
  technical: {
    display: true,
    title: "Technical Skills",
    skills: [
      {
        title: "Full Stack Development",
        description: (
          <>Building scalable apps with the MERN stack and Next.js.</>
        ),
        tags: [
          {
            name: "React",
            icon: "react",
          },
          {
            name: "Next.js",
            icon: "nextjs",
          },
          {
            name: "Node.js",
            icon: "node",
          },
          {
            name: "MongoDB",
            icon: "mongodb", // Ensure you have this icon in your library
          },
        ],
        images: [
          // Add screenshots of Masterji or RankUp here if available
        ],
      },
      {
        title: "Tools & DevOps",
        description: (
          <>Managing versions and deployment with modern workflows.</>
        ),
        tags: [
          {
            name: "TypeScript",
            icon: "typescript",
          },
          {
            name: "Docker",
            icon: "docker",
          },
          {
            name: "Prisma",
            icon: "prisma",
          },
          {
            name: "Tailwind",
            icon: "tailwind",
          },
        ],
        images: [],
      },
    ],
  },
};

const blog: Blog = {
  path: "/blog",
  label: "Blog",
  title: "Tech Chronicles",
  description: `Insights on code, AI, and development by ${person.name}`,
};

const work: Work = {
  path: "/work",
  label: "Projects",
  title: `Portfolio – ${person.name}`,
  description: `Featured projects including Masterji LMS, RankUp, and QuickChat.`,
};

const gallery: Gallery = {
  path: "/gallery",
  label: "Gallery",
  title: `Moments`,
  description: `A collection of snapshots by ${person.name}`,
  images: [
    // You can add his hackathon photos here
    {
      src: "/images/gallery/sample-1.jpg",
      alt: "Hackathon event",
      orientation: "horizontal",
    },
  ],
};

export { person, social, newsletter, home, about, blog, work, gallery };








