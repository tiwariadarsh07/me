/* 
 * ==========================================================================
 *  PORTFOLIO CONFIGURATION - Adarsh Tiwari
 * ==========================================================================
 * 
 *  HOW TO EDIT:
 *  1. This file contains all the content for your portfolio website.
 *  2. To update text, simply change the text inside the quotes.
 *  3. To add a new skill/tool, add it to the respective array (e.g., inside []).
 *  4. To add a new Experience or Project, copy an existing block (from { to },) 
 *     and paste it, then update the details.
 * 
 *  NOTE:
 *  - Use "assets/filename.png" for images you add to the assets folder.
 *  - Use standard HTML tags like <b>bold</b> or <br> for line breaks if needed 
 *    in descriptions, but plain text works best.
 */

const DATA = {
    // --- PERSONAL PROFILE ---
    profile: {
        name: "Adarsh Tiwari",
        role: "Senior Product & Growth Analyst",
        // The **text** syntax makes it bold.
        intro: "Product & Growth at **Zomato** & **magicpin**. Building scalable revenue channels and trusted user experiences.",
        email: "adarshtiwari.220700@gmail.com",
        location: "New Delhi, India",

        // Path to your profile photo (square or circle recommended)
        photoUrl: "assets/avatar_placeholder.png",

        // Link to your resume file (e.g., inside resume/ folder)
        resumeUrl: "resume/Adarsh_Tiwari.pdf",

        // Social Media Links (Add/Remove as needed)
        // You can find SVG icons for other sites online (e.g., heroicons.com)
        socials: [
            {
                name: "LinkedIn",
                url: "https://www.linkedin.com/in/adarsh-tiwari-337981155/",
                // Icon SVG code
                icon: '<svg viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>'
            },
            {
                name: "Email",
                url: "mailto:adarshtiwari.220700@gmail.com",
                icon: '<svg viewBox="0 0 24 24"><path d="M12 12.713l-11.985-9.713h23.97l-11.985 9.713zm0 2.574l-12-9.725v15.438h24v-15.438l-12 9.725z"/></svg>'
            }
        ]
    },

    // --- WORK EXPERIENCE ---
    // 'id' is used for coloring/themes: 'zomato' (red), 'magicpin' (orange), 'drl' (green)
    // You can add new ones, but might need to add a color rule in styles.css if you want a custom color.
    experience: [
        {
            id: "zomato",
            company: "Zomato (Eternal)",
            role: "Business Analyst - Central Strategy (Logistics)",
            period: "Mar 2025 - Present",
            description: "Leading analytics for Resurrection Charter to reactivate delivery partners.",
            // Metrics shown on the right side
            metrics: [
                { val: "40K+", label: "Partners Resurrected", description: "Resurrected ~12.1% of active fleet", color: "#CB3035" },
                { val: "1M+", label: "Peak Orders", description: "Delivered on Mother’s Day via resurrected fleet", color: "#CB3035" }
            ],
            // Bullet points
            achievements: [
                "Led end-to-end analytics diving deep into user behavior & cohorts.",
                "Optimized in-app banner notifications improving funnel conversion.",
                "Surpassed NYE performance benchmarks for fleet utilization."
            ]
        },
        {
            id: "magicpin",
            company: "magicpin",
            role: "Senior Associate (Product & Growth)",
            period: "May 2022 - Feb 2025",
            description: "Managed QSR offline category P&L and Merchant Reliability.",
            metrics: [
                { val: "₹1L+", label: "Revenue", description: "Daily incremental revenue added", color: "#E07A5F" },
                { val: "2x", label: "Growth", description: "Doubled monthly new user acquisition", color: "#E07A5F" },
                { val: "40%", label: "Retention", description: "Reduction in transaction denial rate", color: "#E07A5F" },
                { val: "80%", label: "Efficiency", description: "Cash recovery rate in ad sales", color: "#E07A5F" }
            ],
            achievements: [
                "Initiated and scaled item-level voucher system from scratch.",
                "Reduced merchant churn by indexing visibility on reliability scores.",
                "Launched 'Level Up' program & cross-category initiatives."
            ]
        },
        {
            id: "drl",
            company: "DRL",
            role: "Process Data Engineer",
            period: "July 2021 - Dec 2021",
            description: "Industrial research internship focusing on reactor health.",
            metrics: [
                { val: "<1.8ppm", label: "Quality", description: "Nickel Content Achieved", color: "#81B29A" }
            ],
            achievements: [
                "Studied leaching of Nickel in FCA with reactor deterioration.",
                "Optimized chemical limits for final API quality."
            ]
        }
    ],

    // --- PROJECTS / CASE STUDIES ---
    // 'id': Unique identifier used for the case study URL (?id=...)
    // 'theme': 'magicpin' or 'zomato' (controls the color accent on the case study page)
    // 'content': The full text of the case study. HTML tags allowed.
    projects: [
        {
            id: "item-level-vouchers",
            title: "Item-Level Vouchers",
            theme: "magicpin",
            role: "Product & Growth Lead",
            summary: "New revenue channel driving ₹1L daily without cannibalization.",
            pptUrl: "#", // Add your PPT link here

            // Full Case Study Layout
            content: {
                heroImage: "", // Optional: "assets/project_cover.png"
                meta: [
                    { label: "Role", value: "Product & Growth Lead" },
                    { label: "Timeline", value: "May 2022 - Feb 2025" },
                    { label: "Impact", value: "₹1L Daily Revenue" }
                ],
                sections: [
                    {
                        heading: "Problem",
                        body: "<p>To drive next-level growth for the QSR offline category, we needed a new revenue channel. Existing voucher systems were hitting saturation, and we needed a way to increase transaction volume and revenue without cannibalizing existing streams.</p>"
                    },
                    {
                        heading: "Hypothesis",
                        body: "<p>Moving from generic store-wide vouchers to specific 'item-level' vouchers would capture different user intent, potentially increasing conversion rates and unlocking incremental revenue.</p>"
                    },
                    {
                        heading: "Execution",
                        body: "<ul><li><strong>0 to 1 Development:</strong> Developed the item-level voucher system from scratch.</li><li><strong>Market Strategy:</strong> Launched the feature in key QSR markets to test adoption.</li><li><strong>Risk Mitigation:</strong> Implemented controls to monitor cannibalization.</li></ul>"
                    },
                    {
                        heading: "Metrics & Impact",
                        body: "<ul><li><strong>₹1L Daily Revenue:</strong> Scaled the channel to achieve consistently high daily incremental revenue.</li><li><strong>Zero Cannibalization:</strong> Successfully grew top-line revenue without negatively impacting existing voucher sales.</li></ul>"
                    },
                    {
                        heading: "What I Owned",
                        body: "<p>I owned the entire P&L growth for this initiative, from ideation and product roadmap definition to execution and post-launch analytics.</p>"
                    }
                ]
            }
        },
        {
            id: "merchant-reliability",
            title: "Merchant Reliability Score",
            theme: "magicpin",
            role: "Product Owner",
            summary: "Reduced denial rates by 40% and churn via dynamic scoring.",
            pptUrl: "#",
            content: {
                meta: [
                    { label: "Role", value: "Product Owner" },
                    { label: "Impact", value: "40% Less Denials" }
                ],
                sections: [
                    {
                        heading: "Problem",
                        body: "<p>High transaction denial rates were causing poor user experience and merchant churn.</p>"
                    },
                    {
                        heading: "Solution",
                        body: "<p>Developed a 'Merchant Reliability Score' algorithm that dynamically adjusted merchant visibility based on their fulfillment performance.</p>"
                    },
                    {
                        heading: "Impact",
                        body: "<ul><li>Reduced denial rates by 40% within 3 months.</li><li>Improved overall marketplace trust score.</li></ul>"
                    }
                ]
            }
        },
        {
            id: "fleet-resurrection",
            title: "Fleet Resurrection Strategy",
            theme: "zomato",
            role: "Strategy Analyst",
            summary: "Reactivated 40K+ delivery partners for peak demand surges.",
            pptUrl: "#",
            content: {
                meta: [
                    { label: "Role", value: "Strategy Analyst" },
                    { label: "Timeline", value: "Mar 2025" },
                    { label: "Impact", value: "40K+ Partners" }
                ],
                sections: [
                    {
                        heading: "Context",
                        body: "<p>Zomato faced a supply shortage during peak event days (like Mother's Day and NYE).</p>"
                    },
                    {
                        heading: "Strategy",
                        body: "<p>Created a targeted 'Resurrection Charter' to identify and incentivize dormant delivery partners to return to the platform.</p>"
                    },
                    {
                        heading: "Results",
                        body: "<ul><li>Reactivated 40,000+ delivery partners.</li><li>Successfully managed peak order volume of 1M+ orders.</li></ul>"
                    }
                ]
            }
        }
    ],

    // --- SKILLS ---
    skills: {
        product: ["Product Strategy", "Growth Hacking", "P&L Management", "Roadmapping", "A/B Testing", "User Research", "Funnel Optimization"],
        technical: ["SQL", "Python", "Tableau", "Looker", "Power BI", "Git/GitHub", "Machine Learning"]
    },

    // --- TOOLS ---
    tools: ["Jira", "Figma", "Canva", "Postman", "Google Cloud Platform", "Excel"],

    // --- EDUCATION ---
    education: [
        { degree: "Bachelors in Chemical Engineering", school: "Delhi Technological University (DTU)", year: "2018 - 2022" },
        { degree: "Senior Secondary (PCM)", school: "Kendriya Vidyalaya, RK Puram", year: "2017 - 2018" }
    ],

    // --- CERTIFICATIONS ---
    certifications: [
        { name: "Product Management Certificate", issuer: "Coursera", icon: "🎓", link: "#" },
        { name: "Google Data Analytics", issuer: "Google", icon: "📊", link: "#" },
        { name: "SQL for Data Science", issuer: "Udemy", icon: "💾", link: "#" }
    ]
};
