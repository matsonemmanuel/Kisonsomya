
export default {
  // KCIDA website identity
  siteUrl: "https://kcida.org",
  siteName: "Kisonsomya Community Initiative for Development Association",
  author: "KCIDA",
  tagline: "For the Wellbeing of Our Community",

  // Open Graph image configuration
  ogImage: {
    url: "https://kcida.org/kcida-favicon.png",
    width: 1200,
    height: 630,
    alt: "Kisonsomya Community Initiative for Development Association logo",
  },

  keywords:
    "KCIDA, Kisonsomya, community development, education, livelihoods, youth empowerment, Uganda",

  // React application layout
  appLayoutPath: "/src/AppLayout.tsx",

  // Website pages
  routes: [
    {
      path: "/",
      priority: "1.0",
      changefreq: "monthly",
      meta: {
        title: "KCIDA | Kisonsomya Community Initiative",
        description:
          "KCIDA promotes community development in Kikuube District, Uganda through education, livelihoods, youth empowerment, wellbeing and environmental resilience.",
      },
    },
    {
      path: "/about",
      priority: "0.8",
      changefreq: "monthly",
      meta: {
        title: "About Us | KCIDA",
        description:
          "Learn about KCIDA, our history, vision, mission and commitment to improving lives through community-led development in Kisonsomya and beyond.",
      },
    },
    {
      path: "/our-story",
      priority: "0.8",
      changefreq: "monthly",
      meta: {
        title: "Our Story | KCIDA",
        description:
          "Discover the story, vision and mission of Kisonsomya Community Initiative for Development Association and our commitment to lasting community transformation.",
      },
    },
    {
      path: "/our-team",
      priority: "0.7",
      changefreq: "monthly",
      meta: {
        title: "Our Team | KCIDA",
        description:
          "Meet the dedicated leaders, team members and people working together to advance KCIDA's mission and create positive change in our communities.",
      },
    },
    {
      path: "/governance",
      priority: "0.7",
      changefreq: "monthly",
      meta: {
        title: "Governance | KCIDA",
        description:
          "Explore KCIDA's governance structure, leadership responsibilities and accountability practices that support transparent and effective community development.",
      },
    },
    {
      path: "/our-model",
      priority: "0.8",
      changefreq: "monthly",
      meta: {
        title: "Our Model | KCIDA",
        description:
          "Explore KCIDA's community-driven development model and how we work with local people to identify priorities and build sustainable solutions.",
      },
    },
    {
      path: "/education-learning",
      priority: "0.8",
      changefreq: "monthly",
      meta: {
        title: "Education and Learning | KCIDA",
        description:
          "Discover KCIDA's education and learning initiatives that promote access to knowledge, skills development and lifelong learning opportunities.",
      },
    },
    {
      path: "/sustainable-livelihoods",
      priority: "0.8",
      changefreq: "monthly",
      meta: {
        title: "Sustainable Livelihoods | KCIDA",
        description:
          "Learn how KCIDA promotes sustainable livelihoods, practical skills and economic opportunities to strengthen household incomes and community resilience.",
      },
    },
    {
      path: "/youth-empowerment",
      priority: "0.8",
      changefreq: "monthly",
      meta: {
        title: "Youth Empowerment | KCIDA",
        description:
          "Discover KCIDA's youth empowerment initiatives that encourage participation, leadership, skills development and meaningful opportunities for young people.",
      },
    },
    {
      path: "/community-wellbeing",
      priority: "0.8",
      changefreq: "monthly",
      meta: {
        title: "Community Wellbeing | KCIDA",
        description:
          "Explore KCIDA's community wellbeing initiatives and our efforts to support healthier, safer and more inclusive communities through local action.",
      },
    },
    {
      path: "/environment-resilience",
      priority: "0.8",
      changefreq: "monthly",
      meta: {
        title: "Environment and Resilience | KCIDA",
        description:
          "Learn about KCIDA's environmental sustainability and resilience work, promoting responsible resource use and stronger communities for future generations.",
      },
    },
    {
      path: "/our-impact",
      priority: "0.9",
      changefreq: "monthly",
      meta: {
        title: "Our Impact | KCIDA",
        description:
          "Explore KCIDA's community development impact, achievements and ongoing efforts to improve education, livelihoods, youth empowerment and wellbeing.",
      },
    },
    {
      path: "/volunteer-with-us",
      priority: "0.7",
      changefreq: "monthly",
      meta: {
        title: "Volunteer With Us | KCIDA",
        description:
          "Join KCIDA as a volunteer and contribute your time, knowledge and skills to community development initiatives that create meaningful local change.",
      },
    },
    {
      path: "/partner-with-us",
      priority: "0.7",
      changefreq: "monthly",
      meta: {
        title: "Partner With Us | KCIDA",
        description:
          "Partner with KCIDA to support community-led development, strengthen local initiatives and create sustainable opportunities for people and communities.",
      },
    },
    {
      path: "/support-our-work",
      priority: "0.7",
      changefreq: "monthly",
      meta: {
        title: "Support Our Work | KCIDA",
        description:
          "Support KCIDA's mission through contributions, partnerships and community engagement that help advance education, livelihoods and community wellbeing.",
      },
    },
    {
      path: "/contact",
      priority: "0.8",
      changefreq: "monthly",
      meta: {
        title: "Contact Us | KCIDA",
        description:
          "Contact Kisonsomya Community Initiative for Development Association to ask questions, explore partnerships or learn more about our community development work.",
      },
    },
    {
      path: "/donate",
      priority: "0.8",
      changefreq: "monthly",
      meta: {
        title: "Donate | KCIDA",
        description:
          "Support Kisonsomya Community Initiative for Development Association through a donation that helps strengthen community development and improve lives.",
      },
    },
    {
      path: "/news",
      priority: "0.6",
      changefreq: "weekly",
      meta: {
        title: "News and Updates | KCIDA",
        description:
          "Read the latest KCIDA news, community stories, programme updates and announcements highlighting our work and progress in community development.",
      },
    },
    {
      path: "/what-we-do",
      priority: "0.8",
      changefreq: "monthly",
      meta: {
        title: "What We Do | KCIDA",
        description:
          "Explore KCIDA's programmes and activities in education, sustainable livelihoods, youth empowerment, community wellbeing and environmental resilience.",
      },
    },
    {
      path: "/get-involved",
      priority: "0.7",
      changefreq: "monthly",
      meta: {
        title: "Get Involved | KCIDA",
        description:
          "Discover how you can get involved with KCIDA through volunteering, partnerships, donations and participation in community development initiatives.",
      },
    },
  ],

  // Custom 404 page
  notFound: {
    heading: "Page not found",
    body: "The page you are looking for could not be found.",
    primaryCta: {
      label: "Return to homepage",
      href: "/",
    },
  },
};
