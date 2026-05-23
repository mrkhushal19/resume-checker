/**
 * ROAST & RECRUIT - ATS RESUME ANALYZER & CAREER COACH
 * Core Logic & Integration Engine for Tabs 1-5
 */

// ==========================================================================
// PRESET DEMO DATASETS (For high-fidelity demonstration)
// ==========================================================================
const PRESETS = {
    frontend: {
        resume: `JOHNATHAN DOE
johnathan.doe@email.com | +1 (555) 019-2834 | San Francisco, CA
github.com/johndoe-dev | linkedin.com/in/johnathan-doe

SUMMARY
Passionate and detail-oriented Frontend Engineer with 4+ years of professional experience specializing in building highly responsive, accessible, and performant web applications. Expert in React ecosystem, state management, and modern javascript architectures.

TECHNICAL SKILLS
* Languages: JavaScript (ES6+), TypeScript, HTML5, CSS3, Sass
* Frameworks/Libraries: React.js, Redux Toolkit, Next.js, Webpack, Vitest, Jest
* Tools/DevOps: Git, GitHub, npm, Vite, ESLint, Prettier, Figma
* Methodologies: Agile/Scrum, Responsive Web Design, Web Accessibility (WCAG 2.1)

WORK EXPERIENCE
Frontend Developer | InnovateTech Systems | 2022 - Present
* Architected and rebuilt core customer portal using React and TypeScript, improving page load speed by 35% and accessibility compliance.
* Maintained clean component library utilizing styled-components, accelerating design-to-code velocity by 25%.
* Implemented complex state management solutions using Redux Toolkit to sync offline application states.
* Conducted unit and integration testing using Vitest and React Testing Library, maintaining 85%+ test coverage.

Junior Software Engineer | CloudScale App Solutions | 2020 - 2022
* Built and optimized 15+ reusable responsive UI components using JavaScript and Sass.
* Collaborated with UX designers in Figma to translate visual mockups into pixel-perfect web interfaces.
* Resolved cross-browser styling discrepancies and layout issues, improving mobile engagement metrics by 12%.

EDUCATION
Bachelor of Science in Computer Science | California State University | 2016 - 2020`,

        jd: `Senior React & Frontend Engineer
Location: San Francisco, CA (Hybrid)

ABOUT THE ROLE
We are seeking a Senior React & Frontend Engineer to spearhead our next-generation SaaS dashboard. You will drive front-end architecture, implement robust design systems, and ensure state-of-the-art developer experiences.

REQUIRED TECHNICAL STACK & SKILLS
* 5+ years of production experience with React.js and TypeScript.
* Solid experience with utility-first CSS, specifically Tailwind CSS.
* Experience setting up and maintaining CI/CD pipelines (GitHub Actions, Vercel, AWS).
* High proficiency in modern state management (Zustand, Recoil, or Redux).
* Unit testing and End-to-End testing experience with Cypress or Playwright.
* Solid understanding of REST APIs, GraphQL, and performance optimization.

KEY RESPONSIBILITIES
* Lead the technical design, development, and launch of core user-facing dashboard features.
* Standardize styling architectures using Tailwind CSS and maintain our design system.
* Build automated testing suites with Cypress to guarantee regression-free releases.
* Streamline deployment infrastructure using modern CI/CD processes.`
    },

    data: {
        resume: `SARAH M. JENKINS
sarah.jenkins@email.com | +1 (555) 482-9011 | Boston, MA
linkedin.com/in/sarah-jenkins-data | github.com/sjenkins-data

PROFESSIONAL SUMMARY
Data Analyst with 3 years of experience translating complex datasets into actionable business intelligence. High proficiency in data manipulation, descriptive statistics, and building interactive visualization dashboards. Seeking to transition into a technical Machine Learning Engineer position.

PROFESSIONAL EXPERIENCE
Data Analyst | RetailPulse Analytics | 2023 - Present
* Designed and maintained 10+ interactive Tableau dashboards, enabling executives to track daily KPIs, resulting in a 14% increase in sales efficiency.
* Performed exploratory data analysis (EDA) on customer churn datasets using Python (pandas, Seaborn), discovering key attrition indicators.
* Built and evaluated basic predictive linear regression and decision tree models using scikit-learn to forecast quarterly sales trends.
* Formulated complex SQL queries to clean and join transactional data across fragmented database systems.

Junior BI Consultant | DataBridge Solutions | 2021 - 2023
* Automated weekly reporting pipelines using Python scripts, reducing manual report preparation time by 8 hours per week.
* Maintained data integrity by executing rigorous database QA validations and scrubbing duplicate records.
* Created comprehensive slide decks detailing analysis findings for stakeholders.

EDUCATION
B.S. in Applied Mathematics | Boston University | 2017 - 2021`,

        jd: `Machine Learning / MLOps Engineer
Location: Boston, MA

ABOUT THE ROLE
We are looking for a Machine Learning Engineer to design, deploy, and monitor scalable ML models in production. You will bridge the gap between data science research and enterprise software systems, ensuring high-throughput and low-latency inference.

REQUIRED EXPERIENCE & TECHNICAL STACK
* Strong experience in Python, SQL, and Deep Learning libraries (PyTorch or TensorFlow).
* Proven experience building and deploying machine learning pipelines (Scikit-Learn, XGBoost).
* Solid experience with containerization technologies (Docker, Kubernetes) for model microservices.
* Experience with cloud platforms (AWS, GCP, or Azure) and MLOps frameworks (MLflow, Kubeflow).
* Excellent understanding of software engineering best practices: git, code reviews, and unit tests.

RESPONSIBILITIES
* Scale and deploy ML pipelines into cloud production environments using Docker and Kubernetes.
* Implement model monitoring dashboards with Prometheus/Grafana to track performance drift.
* Maintain model registries and tracking logs using MLflow on AWS clusters.`
    },

    marketing: {
        resume: `MARCUS V. CHEN
marcus.chen@email.com | +1 (555) 293-8472 | Austin, TX
marcuschendigital.com | linkedin.com/in/marcus-chen-marketing

SUMMARY
Dynamic and result-oriented Growth Marketer with 5+ years of success crafting and executing comprehensive digital acquisition campaigns. Adept at content strategy, search engine optimization (SEO), and pay-per-click (PPC) campaigns. Proven history of optimizing campaign ROI and driving inbound organic traffic.

EXPERIENCE
Growth Marketing Manager | AlphaScale SaaS | 2022 - Present
* Spearheaded SEO content optimization campaign, driving a 64% increase in organic search traffic and generating 2,000+ new product sign-ups in 9 months.
* Managed a monthly SEM budget of $15,000, reducing Cost Per Acquisition (CPA) by 22% through aggressive keyword matching and ad copy A/B testing.
* Designed and executed email nurture sequences via HubSpot, boosting lead-to-opportunity conversion rates from 3% to 5.5%.

Digital Marketing Specialist | Zenith Digital Agency | 2019 - 2022
* Executed local and national SEO audits for 12+ client websites, resolving indexing errors and optimizing meta descriptions.
* Developed monthly social media editorial calendars and wrote persuasive ad copy for Meta and LinkedIn campaigns.
* Analyzed visual user sessions via Hotjar heatmaps to identify UI friction points, increasing landing page conversion by 8%.

EDUCATION
B.A. in Communications | University of Texas at Austin | 2015 - 2019`,

        jd: `B2B Growth Marketing Lead (Product-Led Growth)
Location: Remote (US)

ABOUT THE ROLE
We are seeking a B2B Growth Marketing Lead to drive customer acquisition, onboarding activation, and expansion revenue. You will lead our Product-Led Growth (PLG) initiatives, blending growth marketing tactics with direct data analytics.

CRITICAL QUALIFICATIONS & SKILLS
* 4+ years of B2B SaaS growth marketing experience.
* High proficiency in data analytics and customer journey mapping (Google Analytics, Mixpanel, Amplitude).
* Strong technical acumen: Solid SQL skills for querying databases, and basic frontend understanding (HTML/CSS/JS) to build rapid landing page prototypes.
* Experience managing CRM and marketing automation platforms, particularly HubSpot and Salesforce integration.
* Proven track record implementing Product-Led Growth (PLG) funnels and onboarding sequences.

KEY RESPONSIBILITIES
* Own key acquisition metrics and design growth experiments spanning organic, paid, and product-led channels.
* Query user behavior data using SQL to pinpoint drop-off points in the activation funnel.
* Integrate CRM databases (HubSpot & Salesforce) to automate personalized customer success outreach based on app usage.`
    }
};

// Common Skills Dictionary
const SKILLS_DICTIONARY = [
    "react", "react.js", "javascript", "typescript", "html", "html5", "css", "css3", "sass", "scss",
    "tailwind", "tailwind css", "webpack", "vite", "next.js", "redux", "redux toolkit", "zustand",
    "cypress", "playwright", "jest", "vitest", "testing library", "testing", "graphql", "rest", "rest api",
    "python", "sql", "postgresql", "mysql", "mongodb", "sqlite", "r", "pandas", "numpy", "scikit-learn",
    "pytorch", "tensorflow", "keras", "xgboost", "docker", "kubernetes", "aws", "gcp", "azure",
    "mlflow", "kubeflow", "prometheus", "grafana", "git", "github", "ci/cd", "github actions", "vercel",
    "seo", "sem", "ppc", "google analytics", "hubspot", "mailchimp", "salesforce", "mixpanel", "amplitude",
    "plg", "product-led growth", "crm", "ab testing", "a/b testing", "copywriting", "figma", "agile", "scrum",
    "accessibility", "wcag", "data analysis", "machine learning", "deep learning", "mlops", "data visualization",
    "tableau", "powerbi", "matplotlib", "seaborn", "node", "node.js", "express", "java", "spring",
    "c#", "dotnet", "net core", "go", "golang", "php", "laravel", "ruby", "rails"
];

// Helper to escape regex special characters
function escapeRegExp(string) {
    return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// Helper to format skill names professionally
function formatSkillName(str) {
    return str.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
}

// ==========================================================================
// DOM ELEMENT SELECTION
// ==========================================================================
document.addEventListener("DOMContentLoaded", () => {
    // Nav links
    const toggleSettingsBtn = document.getElementById("toggle-settings-btn");
    const closeSettingsBtn = document.getElementById("close-settings-btn");
    const saveSettingsBtn = document.getElementById("save-settings-btn");
    const clearSettingsBtn = document.getElementById("clear-settings-btn");
    const toggleKeyVisibilityBtn = document.getElementById("toggle-key-visibility");
    const analyzeBtn = document.getElementById("analyze-btn");
    const trySampleBtn = document.getElementById("try-sample-btn");
    
    // Exports - Tab 1
    const downloadJsonBtn = document.getElementById("download-json-btn");
    const printReportBtn = document.getElementById("print-report-btn");
    
    // Exports - Tab 2
    const copyOptimizerBtn = document.getElementById("copy-optimizer-btn");
    const copyJsonBtn = document.getElementById("copy-json-btn");
    const downloadCvJsonBtn = document.getElementById("download-cv-json-btn");
    const printCvBtn = document.getElementById("print-cv-btn");
    
    // Exports - Tab 3
    const copyRoadmapBtn = document.getElementById("copy-roadmap-btn");
    const copyRoadmapJsonBtn = document.getElementById("copy-roadmap-json-btn");
    const downloadRoadmapJsonBtn = document.getElementById("download-roadmap-json-btn");

    // Exports - Tab 4 (ATS Keyword Scanner)
    const copyKeywordsBtn = document.getElementById("copy-keywords-btn");
    const copyKeywordsJsonBtn = document.getElementById("copy-keywords-json-btn");
    const downloadKeywordsJsonBtn = document.getElementById("download-keywords-json-btn");

    // Exports - Tab 5 (AI Cover Letter)
    const copyCoverletterBtn = document.getElementById("copy-coverletter-btn");
    const copyCoverletterJsonBtn = document.getElementById("copy-coverletter-json-btn");
    const downloadCoverletterJsonBtn = document.getElementById("download-coverletter-json-btn");
    const printCoverletterBtn = document.getElementById("print-coverletter-btn");

    // Inputs
    const apiKeyInput = document.getElementById("api-key-input");
    const demoSelect = document.getElementById("demo-select");
    const resumeTextarea = document.getElementById("resume-text");
    const jdTextarea = document.getElementById("jd-text");
    const resumeFileInput = document.getElementById("resume-file");

    // State panels
    const settingsDrawer = document.getElementById("settings-drawer");
    const statusDot = document.getElementById("status-dot");
    const statusText = document.getElementById("status-text");
    const resultsPlaceholder = document.getElementById("results-placeholder");
    const resultsLoading = document.getElementById("results-loading");
    const resultsDashboard = document.getElementById("results-dashboard");

    // Primary Tabs
    const tabLinks = document.querySelectorAll(".tab-link");
    const tabContents = document.querySelectorAll(".tab-content");
    const subTabLinks = document.querySelectorAll(".sub-tab-link");
    const subTabContents = document.querySelectorAll(".subtab-content");

    // Output DOM Bindings: Tab 1 (Roast)
    const circleProgress = document.getElementById("circle-progress");
    const scoreValText = document.getElementById("score-val-text");
    const verdictBadge = document.getElementById("verdict-badge");
    const verdictDescription = document.getElementById("verdict-description");
    const coachReviewText = document.getElementById("coach-review-text");
    const strengthsList = document.getElementById("strengths-list");
    const weaknessesList = document.getElementById("weaknesses-list");
    const matchedSkillsContainer = document.getElementById("matched-skills-container");
    const missingSkillsContainer = document.getElementById("missing-skills-container");

    // Output DOM Bindings: Tab 2 (Resume Optimized)
    const cvName = document.getElementById("cv-name");
    const cvContact = document.getElementById("cv-contact");
    const cvSummary = document.getElementById("cv-summary");
    const cvSkills = document.getElementById("cv-skills");
    const cvExperience = document.getElementById("cv-experience");
    const cvEducation = document.getElementById("cv-education");
    const cvCertifications = document.getElementById("cv-certifications");
    const jsonCodeBlock = document.getElementById("json-code-block");

    // Output DOM Bindings: Tab 3 (Career Roadmap)
    const skillsToLearnContainer = document.getElementById("skills-to-learn-container");
    const recommendedCertsList = document.getElementById("recommended-certs-list");
    const quickWinsList = document.getElementById("quick-wins-list");
    const learningTimelineContainer = document.getElementById("learning-timeline-container");
    const roadmapJsonCodeBlock = document.getElementById("roadmap-json-code-block");

    // Output DOM Bindings: Tab 4 (ATS Keyword Scanner)
    const keywordsDensityProgress = document.getElementById("keywords-density-progress");
    const keywordsDensityText = document.getElementById("keywords-density-text");
    const keywordsAtsProgress = document.getElementById("keywords-ats-progress");
    const keywordsAtsText = document.getElementById("keywords-ats-text");
    const missingKeywordsContainer = document.getElementById("missing-keywords-container");
    const rephrasedBulletsContainer = document.getElementById("rephrased-bullets-container");
    const keywordsJsonCodeBlock = document.getElementById("keywords-json-code-block");

    // Output DOM Bindings: Tab 5 (AI Cover Letter)
    const letterCandidateName = document.getElementById("letter-candidate-name");
    const letterCandidateContact = document.getElementById("letter-candidate-contact");
    const letterParagraph1 = document.getElementById("letter-paragraph-1");
    const letterParagraph2 = document.getElementById("letter-paragraph-2");
    const letterParagraph3 = document.getElementById("letter-paragraph-3");
    const letterSignatureName = document.getElementById("letter-signature-name");
    const coverletterJsonCodeBlock = document.getElementById("coverletter-json-code-block");

    // State Caching
    let activeAnalysisReport = null;
    let activeOptimizedResume = null;
    let activeCareerRoadmap = null;
    let activeKeywordScan = null;
    let activeCoverLetter = null;

    loadApiKeySetting();

    // ==========================================================================
    // TABS SYSTEM ROUTER
    // ==========================================================================
    tabLinks.forEach(link => {
        link.addEventListener("click", () => {
            const targetTabId = link.getAttribute("data-tab");
            tabLinks.forEach(t => t.classList.remove("active"));
            tabContents.forEach(c => c.classList.remove("active"));

            link.classList.add("active");
            document.getElementById(`tab-${targetTabId}`).classList.add("active");
        });
    });

    subTabLinks.forEach(link => {
        link.addEventListener("click", () => {
            const targetSubtabId = link.getAttribute("data-subtab");
            
            // Special subtab handling since subtab IDs are not uniquely named in markup
            subTabLinks.forEach(t => {
                if (t.getAttribute("data-subtab") === targetSubtabId || 
                    (t.closest('#tab-optimizer') && link.closest('#tab-optimizer')) ||
                    (t.closest('#tab-roadmap') && link.closest('#tab-roadmap')) ||
                    (t.closest('#tab-keywords') && link.closest('#tab-keywords')) ||
                    (t.closest('#tab-coverletter') && link.closest('#tab-coverletter'))) {
                    t.classList.remove("active");
                }
            });
            
            // Selectively hide matching tabs inside parent container
            const parentPanel = link.closest('.tab-content');
            parentPanel.querySelectorAll(".subtab-content").forEach(c => c.classList.remove("active"));
            parentPanel.querySelectorAll(".sub-tab-link").forEach(c => c.classList.remove("active"));

            link.classList.add("active");
            parentPanel.querySelector(`#subtab-${targetSubtabId}`).classList.add("active");
        });
    });

    // ==========================================================================
    // INTERACTIVE ACTIONS & NAVIGATION
    // ==========================================================================
    toggleSettingsBtn.addEventListener("click", () => settingsDrawer.classList.remove("hidden"));
    closeSettingsBtn.addEventListener("click", () => settingsDrawer.classList.add("hidden"));

    saveSettingsBtn.addEventListener("click", () => {
        const key = apiKeyInput.value.trim();
        if (key) {
            localStorage.setItem("gemini_api_key", key);
            updateApiStatusBadge(true);
            showBannerNotification("API Configuration saved securely!", "success");
        } else {
            showBannerNotification("Please enter a valid key.", "warning");
        }
        settingsDrawer.classList.add("hidden");
    });

    clearSettingsBtn.addEventListener("click", () => {
        localStorage.removeItem("gemini_api_key");
        apiKeyInput.value = "";
        updateApiStatusBadge(false);
        showBannerNotification("Gemini API key cleared.", "info");
        settingsDrawer.classList.add("hidden");
    });

    toggleKeyVisibilityBtn.addEventListener("click", (e) => {
        e.preventDefault();
        const type = apiKeyInput.type === "password" ? "text" : "password";
        apiKeyInput.type = type;
        const iconSvg = toggleKeyVisibilityBtn.querySelector("svg");
        if (type === "text") {
            iconSvg.innerHTML = '<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line>';
        } else {
            iconSvg.innerHTML = '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle>';
        }
    });

    demoSelect.addEventListener("change", () => {
        const presetKey = demoSelect.value;
        if (PRESETS[presetKey]) {
            resumeTextarea.value = PRESETS[presetKey].resume;
            jdTextarea.value = PRESETS[presetKey].jd;
            showBannerNotification(`Preset Loaded: ${demoSelect.options[demoSelect.selectedIndex].text}`, "success");
        }
    });

    trySampleBtn.addEventListener("click", () => {
        demoSelect.value = "frontend";
        demoSelect.dispatchEvent(new Event("change"));
        window.scrollTo({
            top: resumeTextarea.offsetTop - 100,
            behavior: "smooth"
        });
    });

    resumeFileInput.addEventListener("change", (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (event) => {
            resumeTextarea.value = event.target.result;
            showBannerNotification(`Successfully loaded file: ${file.name}`, "success");
        };
        reader.readAsText(file);
    });

    // Printing Actions
    printReportBtn.addEventListener("click", () => window.print());
    printCvBtn.addEventListener("click", () => window.print());
    printCoverletterBtn.addEventListener("click", () => {
        document.body.classList.add("print-cover-letter");
        window.print();
        document.body.classList.remove("print-cover-letter");
    });

    // Downloads
    downloadJsonBtn.addEventListener("click", () => {
        if (!activeAnalysisReport) return;
        downloadObjectAsJson(activeAnalysisReport, `ATS_Roast_Diagnostics_${activeAnalysisReport.verdict}`);
    });

    downloadCvJsonBtn.addEventListener("click", () => {
        if (!activeOptimizedResume) return;
        downloadObjectAsJson(activeOptimizedResume, `Tailored_Optimized_Resume_${activeOptimizedResume.candidate_name.replace(/\s+/g, '_')}`);
    });

    downloadRoadmapJsonBtn.addEventListener("click", () => {
        if (!activeCareerRoadmap) return;
        downloadObjectAsJson(activeCareerRoadmap, `AI_Personalized_Career_Roadmap`);
    });

    downloadKeywordsJsonBtn.addEventListener("click", () => {
        if (!activeKeywordScan) return;
        downloadObjectAsJson(activeKeywordScan, `ATS_Keyword_Scan`);
    });

    downloadCoverletterJsonBtn.addEventListener("click", () => {
        if (!activeCoverLetter) return;
        downloadObjectAsJson(activeCoverLetter, `AI_Personalized_Cover_Letter`);
    });

    // Copy Clipboards
    copyJsonBtn.addEventListener("click", () => {
        if (!activeOptimizedResume) return;
        navigator.clipboard.writeText(JSON.stringify(activeOptimizedResume, null, 2))
            .then(() => showBannerNotification("JSON Copied!", "success"));
    });

    copyOptimizerBtn.addEventListener("click", () => {
        if (!activeOptimizedResume) return;
        const plainText = compileResumeToPlainText(activeOptimizedResume);
        navigator.clipboard.writeText(plainText)
            .then(() => showBannerNotification("Tailored Resume Text Copied!", "success"));
    });

    copyRoadmapBtn.addEventListener("click", () => {
        if (!activeCareerRoadmap) return;
        const plainText = compileRoadmapToPlainText(activeCareerRoadmap);
        navigator.clipboard.writeText(plainText)
            .then(() => showBannerNotification("Roadmap Text Copied!", "success"));
    });

    copyRoadmapJsonBtn.addEventListener("click", () => {
        if (!activeCareerRoadmap) return;
        navigator.clipboard.writeText(JSON.stringify(activeCareerRoadmap, null, 2))
            .then(() => showBannerNotification("Roadmap JSON Copied!", "success"));
    });

    copyKeywordsBtn.addEventListener("click", () => {
        if (!activeKeywordScan) return;
        const plainText = compileKeywordsToPlainText(activeKeywordScan);
        navigator.clipboard.writeText(plainText)
            .then(() => showBannerNotification("Keyword Rephrased Bullets Copied!", "success"));
    });

    copyKeywordsJsonBtn.addEventListener("click", () => {
        if (!activeKeywordScan) return;
        navigator.clipboard.writeText(JSON.stringify(activeKeywordScan, null, 2))
            .then(() => showBannerNotification("Keyword Scan JSON Copied!", "success"));
    });

    copyCoverletterBtn.addEventListener("click", () => {
        if (!activeCoverLetter) return;
        const plainText = compileCoverLetterToPlainText(activeCoverLetter);
        navigator.clipboard.writeText(plainText)
            .then(() => showBannerNotification("Cover Letter Text Copied!", "success"));
    });

    copyCoverletterJsonBtn.addEventListener("click", () => {
        if (!activeCoverLetter) return;
        navigator.clipboard.writeText(JSON.stringify(activeCoverLetter, null, 2))
            .then(() => showBannerNotification("Cover Letter JSON Copied!", "success"));
    });

    // ==========================================================================
    // RUN MASTER ANALYSIS PIPELINE
    // ==========================================================================
    analyzeBtn.addEventListener("click", async () => {
        const resume = resumeTextarea.value.trim();
        const jd = jdTextarea.value.trim();

        if (!resume || !jd) {
            showBannerNotification("Please supply both a candidate resume and target job description.", "warning");
            return;
        }

        resultsPlaceholder.classList.add("hidden");
        resultsDashboard.classList.add("hidden");
        resultsLoading.classList.remove("hidden");
        resultsLoading.scrollIntoView({ behavior: "smooth", block: "nearest" });

        const apiKey = localStorage.getItem("gemini_api_key");

        try {
            if (apiKey) {
                // RUN CONCURRENT CALLS FOR DIAGNOSTICS, OPTIMIZER, ROADMAP, KEYWORDS, & COVER LETTER
                const recruiterReport = await runGeminiATSAnalysis(resume, jd, apiKey);
                
                const [optimizedResume, careerRoadmap, keywordScan, coverLetter] = await Promise.all([
                    runGeminiResumeRewrite(resume, jd, apiKey),
                    runGeminiCareerRoadmap(recruiterReport.missing_skills, jd, apiKey),
                    runGeminiKeywordScan(resume, jd, apiKey),
                    runGeminiCoverLetter(resume, jd, apiKey)
                ]);

                renderAnalysisDashboard(recruiterReport);
                renderOptimizedResume(optimizedResume);
                renderCareerRoadmap(careerRoadmap);
                renderKeywordScan(keywordScan);
                renderCoverLetter(coverLetter);
            } else {
                // LOCAL RESILIENT ENGINE RUNS
                setTimeout(() => {
                    const recruiterReport = runLocalNLPAnalysis(resume, jd);
                    const optimizedResume = runLocalResumeRewrite(resume, jd, recruiterReport.matched_skills, recruiterReport.missing_skills);
                    const careerRoadmap = runLocalCareerRoadmap(recruiterReport.missing_skills, jd);
                    const keywordScan = runLocalKeywordScan(resume, jd);
                    const coverLetter = runLocalCoverLetter(resume, jd, recruiterReport.matched_skills);

                    renderAnalysisDashboard(recruiterReport);
                    renderOptimizedResume(optimizedResume);
                    renderCareerRoadmap(careerRoadmap);
                    renderKeywordScan(keywordScan);
                    renderCoverLetter(coverLetter);
                }, 1500);
            }
        } catch (error) {
            console.error("Master Diagnostic Error:", error);
            showBannerNotification("API connection lost. Failover: Running local engines.", "warning");
            
            const recruiterReport = runLocalNLPAnalysis(resume, jd);
            const optimizedResume = runLocalResumeRewrite(resume, jd, recruiterReport.matched_skills, recruiterReport.missing_skills);
            const careerRoadmap = runLocalCareerRoadmap(recruiterReport.missing_skills, jd);
            const keywordScan = runLocalKeywordScan(resume, jd);
            const coverLetter = runLocalCoverLetter(resume, jd, recruiterReport.matched_skills);

            renderAnalysisDashboard(recruiterReport);
            renderOptimizedResume(optimizedResume);
            renderCareerRoadmap(careerRoadmap);
            renderKeywordScan(keywordScan);
            renderCoverLetter(coverLetter);
        }
    });

    // ==========================================================================
    // GEMINI HTTP CONNECTIONS HANDLERS
    // ==========================================================================
    // Helper to run fetch requests with a specific timeout to prevent indefinite hangs
    async function fetchWithTimeout(resource, options = {}) {
        const { timeout = 7000 } = options;
        
        const controller = new AbortController();
        const id = setTimeout(() => controller.abort(), timeout);
        
        try {
            const response = await fetch(resource, {
                ...options,
                signal: controller.signal
            });
            clearTimeout(id);
            return response;
        } catch (error) {
            clearTimeout(id);
            throw error;
        }
    }

    async function runGeminiATSAnalysis(resume, jd, apiKey) {
        const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`;
        const systemPrompt = `You are an expert ATS recruiter and career coach. Analyze the given resume against the provided job description. Return a JSON with: match_score (0–100), matched_skills (array), missing_skills (array), strengths (array), weaknesses (array), and verdict ('Strong Fit' | 'Moderate Fit' | 'Weak Fit'). Be brutally honest and precise.
        
        Resume:
        ${resume}
        
        Job Description:
        ${jd}
        
        CRITICAL FORMAT REQUIREMENT: Respond STRICTLY with a single valid JSON object containing exactly these fields:
        {
          "match_score": 85,
          "matched_skills": ["React", "TypeScript"],
          "missing_skills": ["Tailwind CSS", "Docker"],
          "strengths": ["Strong architectural designs", "High unit test coverage"],
          "weaknesses": ["No cloud deploy pipelines experience", "Slightly below years of experience target"],
          "verdict": "Strong Fit" | "Moderate Fit" | "Weak Fit",
          "career_coach_feedback": "A brutally honest and extremely precise analysis of why the candidate does/doesn't fit, what they are lacking, and how they can fix their resume."
        }`;

        const requestBody = {
            contents: [{ parts: [{ text: systemPrompt }] }],
            generationConfig: { responseMimeType: "application/json" }
        };

        const response = await fetchWithTimeout(endpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(requestBody)
        });

        if (!response.ok) throw new Error(`Gemini Diagnostics Error: ${response.status}`);
        const resData = await response.json();
        return JSON.parse(resData.candidates[0].content.parts[0].text);
    }

    async function runGeminiResumeRewrite(resume, jd, apiKey) {
        const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`;
        const systemPrompt = `You are a professional resume writer. Using the candidate's original resume data and the target job description, rewrite a fully optimized resume tailored for that job. Include: professional summary, skills section, experience bullets (using STAR format with action verbs), education, and certifications. Output clean structured JSON with sections as keys.
        
        Candidate's Original Resume:
        ${resume}
        
        Target Job Description:
        ${jd}
        
        CRITICAL FORMAT REQUIREMENT: Respond STRICTLY with a single valid JSON object matching exactly this structure:
        {
          "candidate_name": "Full Name",
          "contact_info": "email@example.com | +1 (555) 000-0000 | Location | LinkedIn | GitHub",
          "professional_summary": "High-impact summary blending strengths with target job keywords...",
          "key_skills": ["Skill1", "Skill2", "Skill3", "Skill4", "Skill5", "Skill6", "Skill7", "Skill8"],
          "professional_experience": [
            {
              "job_title": "Optimized Job Title",
              "company_name": "Company Name",
              "dates": "Start Date - End Date",
              "bullets": [
                "STAR Bullet 1: Accomplished [X] as measured by [Y], by implementing [Z] using strong action verbs.",
                "STAR Bullet 2: Spearheaded [X] resulting in [Y] increase in efficiency by doing [Z]."
              ]
            }
          ],
          "education": [
            {
              "degree": "Degree",
              "institution": "University Name",
              "dates": "Graduation Dates"
            }
          ],
          "certifications": ["Cert 1", "Cert 2"]
        }`;

        const requestBody = {
            contents: [{ parts: [{ text: systemPrompt }] }],
            generationConfig: { responseMimeType: "application/json" }
        };

        const response = await fetchWithTimeout(endpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(requestBody)
        });

        if (!response.ok) throw new Error(`Gemini Optimizer Error: ${response.status}`);
        const resData = await response.json();
        return JSON.parse(resData.candidates[0].content.parts[0].text);
    }

    async function runGeminiCareerRoadmap(missingSkills, jd, apiKey) {
        const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`;
        const systemPrompt = `You are a career development strategist. Given the missing skills and job requirements, generate a personalized improvement roadmap. Include: top 5 skills to learn, recommended certifications, estimated learning timeline, and 3 quick wins the candidate can add to their resume immediately. Return as structured JSON.
        
        Missing Skills Identified:
        ${JSON.stringify(missingSkills)}
        
        Target Job Scope:
        ${jd}
        
        CRITICAL FORMAT REQUIREMENT: Respond STRICTLY with a single valid JSON object matching exactly this structure:
        {
          "top_5_skills": [
            { "skill_name": "Skill Name", "hours_to_learn": "Estimated learning hours (e.g. 40 hrs)", "recommended_resource": "Specific free / popular learning resource" }
          ],
          "recommended_certifications": [
            "AWS Certified Solutions Architect",
            "Professional Scrum Master"
          ],
          "learning_timeline": [
            { "phase": "Weeks 1-4: Foundation Phase", "focus": "Targeting Skill A and baseline setups", "steps": ["Complete documentation audit", "Build 1 basic sandbox feature"] },
            { "phase": "Weeks 5-8: Production Integration", "focus": "Integrating Skill B and API structures", "steps": ["Deploy interactive dashboard module", "Conduct rigorous automated QA tests"] },
            { "phase": "Weeks 9-12: Cloud Architecture Deployment", "focus": "Focusing on deployment and microservices in Skill C", "steps": ["Containerize app and host live cloud cluster", "Optimize API data caching systems"] }
          ],
          "quick_wins": [
            "Add [missing skill] to your resume's core list categorized as 'Familiar With / Currently Studying' to instantly hit ATS search indexing filters.",
            "Write a pending projects bullet describing a side-project incorporating [missing skill] to demonstrate immediate technical initiative.",
            "Restructure experience headers utilizing quantitative verbs matching exact operational targets."
          ]
        }`;

        const requestBody = {
            contents: [{ parts: [{ text: systemPrompt }] }],
            generationConfig: { responseMimeType: "application/json" }
        };

        const response = await fetchWithTimeout(endpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(requestBody)
        });

        if (!response.ok) throw new Error(`Gemini Strategist Error: ${response.status}`);
        const resData = await response.json();
        return JSON.parse(resData.candidates[0].content.parts[0].text);
    }

    async function runGeminiKeywordScan(resume, jd, apiKey) {
        const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`;
        const systemPrompt = `You are an ATS (Applicant Tracking System) optimization expert. Scan the resume text and job description, then return: keyword density score (0-100), top 10 keywords from the JD missing in the resume (with their frequency of appearance in the JD), suggested rephrased bullet points using those keywords, and a final ATS-friendly score (0-100). Return structured JSON.
        
        Resume:
        ${resume}
        
        Job Description:
        ${jd}
        
        CRITICAL FORMAT REQUIREMENT: Respond STRICTLY with a single valid JSON object matching exactly this structure:
        {
          "keyword_density_score": 45,
          "ats_friendly_score": 65,
          "top_10_missing_keywords": [
            { "keyword": "Tailwind CSS", "jd_frequency": 4 },
            { "keyword": "Cypress", "jd_frequency": 3 }
          ],
          "suggested_rephrased_bullets": [
            {
              "original_bullet": "Built reusable responsive components using JS and Sass.",
              "rephrased_bullet": "Built reusable responsive components using JavaScript and Sass, later standardizing frontend architectures with <span class=\\"keyword-highlight\\">Tailwind CSS</span>."
            }
          ]
        }`;

        const requestBody = {
            contents: [{ parts: [{ text: systemPrompt }] }],
            generationConfig: { responseMimeType: "application/json" }
        };

        const response = await fetchWithTimeout(endpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(requestBody)
        });

        if (!response.ok) throw new Error(`Gemini Keyword Scan Error: ${response.status}`);
        const resData = await response.json();
        return JSON.parse(resData.candidates[0].content.parts[0].text);
    }

    async function runGeminiCoverLetter(resume, jd, apiKey) {
        const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`;
        const systemPrompt = `You are an elite cover letter writer. Using the optimized resume and job description, write a compelling, personalized cover letter in 3 paragraphs: (1) Hook + role interest, (2) Top 3 matching achievements with metrics, (3) Cultural fit + call to action. Tone: confident, human, not robotic. Return as structured JSON.
        
        Resume:
        ${resume}
        
        Job Description:
        ${jd}
        
        CRITICAL FORMAT REQUIREMENT: Respond STRICTLY with a single valid JSON object matching exactly this structure:
        {
          "candidate_name": "Full Name",
          "contact_info": "email@example.com | Phone | Location",
          "paragraph_1": "Hook and role interest content...",
          "paragraph_2": "Top 3 achievements with metrics...",
          "paragraph_3": "Cultural fit and call to action..."
        }`;

        const requestBody = {
            contents: [{ parts: [{ text: systemPrompt }] }],
            generationConfig: { responseMimeType: "application/json" }
        };

        const response = await fetchWithTimeout(endpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(requestBody)
        });

        if (!response.ok) throw new Error(`Gemini Cover Letter Error: ${response.status}`);
        const resData = await response.json();
        return JSON.parse(resData.candidates[0].content.parts[0].text);
    }

    // ==========================================================================
    // SMART LOCAL GENERATORS (Offline Fallback Engines)
    // ==========================================================================
    function runLocalCareerRoadmap(missingSkills, jd) {
        const gaps = missingSkills.length > 0 ? missingSkills : ["System Architecture", "Continuous Integration", "Cloud Microservices", "Unit Testing", "Developer Operations"];
        
        const top_5_skills = [];
        const resources = ["Official Documentation Deep-Dive", "freeCodeCamp Academy", "Coursera Certification Course", "Udemy Project Class", "Medium Engineering Blogs"];
        
        gaps.slice(0, 5).forEach((skill, index) => {
            top_5_skills.push({
                skill_name: skill,
                hours_to_learn: `${(index + 1) * 15} Hours`,
                recommended_resource: resources[index % resources.length]
            });
        });

        while (top_5_skills.length < 5) {
            const extraSkills = ["Automated QA pipelines", "Technical Project Architecture", "Systems Security Standards", "Agile Product Management", "Quantitative UX Performance"];
            const index = top_5_skills.length;
            top_5_skills.push({
                skill_name: extraSkills[index],
                hours_to_learn: "25 Hours",
                recommended_resource: "Developer Documentation & W3Schools Specialist Guide"
            });
        }

        const recommended_certifications = [];
        const jdText = jd.toLowerCase();
        if (jdText.includes('aws') || jdText.includes('cloud') || jdText.includes('docker') || jdText.includes('mlops')) {
            recommended_certifications.push("AWS Certified Solutions Architect");
            recommended_certifications.push("Docker Certified Associate (DCA)");
        } else if (jdText.includes('marketing') || jdText.includes('seo') || jdText.includes('growth')) {
            recommended_certifications.push("HubSpot Inbound Marketing Certification");
            recommended_certifications.push("Google Analytics 4 Individual Qualification");
        } else {
            recommended_certifications.push("Certified ScrumMaster (CSM)");
            recommended_certifications.push("Google UX Professional Certificate");
        }

        const learning_timeline = [
            {
                phase: "Weeks 1-4: Foundation Phase",
                focus: `Acquiring core knowledge in ${top_5_skills[0].skill_name} and baseline environment setups.`,
                steps: [
                    `Dedicate 10 hours weekly to studying ${top_5_skills[0].recommended_resource}.`,
                    `Initiate a local developer sandbox project integrating basic ${top_5_skills[0].skill_name} controls.`,
                    "Complete a core vocabulary and tool audit matching current standards."
                ]
            },
            {
                phase: "Weeks 5-8: Intermediate Integration",
                focus: `Integrating complex ${top_5_skills[1].skill_name} parameters and data pipelines.`,
                steps: [
                    `Migrate sandbox codebases to incorporate advanced ${top_5_skills[1].skill_name} methodologies.`,
                    `Study ${top_5_skills[1].recommended_resource} modules focusing on error handling.`,
                    "Write a comprehensive testing suite guaranteeing 75%+ coverage."
                ]
            },
            {
                phase: "Weeks 9-12: Advanced Project Deployment",
                focus: `Hosting fully operational micro-systems deploying ${top_5_skills[2].skill_name} on cloud channels.`,
                steps: [
                    `Containerize your complete tailored portfolio project utilizing container engines.`,
                    "Publish a live showcase URL to GitHub with a highly detailed README.md file.",
                    `Incorporate these new accomplishments into your modified resume headers.`
                ]
            }
        ];

        const quick_wins = [
            `Add "${top_5_skills[0].skill_name}" directly to your Resume skills matrix categorized explicitly as "Familiar With / Currently Studying" to satisfy corporate ATS crawling pipelines today.`,
            `Create a small "Pending Portfolio Project" description bullet illustrating an active project implementing "${top_5_skills[1].skill_name}" parameters to demonstrate self-driven initiatives.`,
            "Restructure your professional experience bullet points to lead with high-impact quantitative verbs (e.g. Architected, Rebuilt, Optimized) instead of passive responsibility phrases."
        ];

        return {
            top_5_skills,
            recommended_certifications,
            learning_timeline,
            quick_wins
        };
    }

    function runLocalNLPAnalysis(resume, jd) {
        const resumeLower = resume.toLowerCase();
        const jdLower = jd.toLowerCase();

        const resumeSkills = [];
        const jdSkills = [];

        SKILLS_DICTIONARY.forEach(skill => {
            const skillRegex = new RegExp(`\\b${escapeRegExp(skill)}\\b`, 'i');
            if (skillRegex.test(resumeLower)) resumeSkills.push(skill);
            if (skillRegex.test(jdLower)) jdSkills.push(skill);
        });

        const uniqueResumeSkills = [...new Set(resumeSkills)];
        const uniqueJdSkills = [...new Set(jdSkills)];

        const matched_skills = uniqueJdSkills.filter(s => uniqueResumeSkills.includes(s));
        const missing_skills = uniqueJdSkills.filter(s => !uniqueResumeSkills.includes(s));

        if (uniqueJdSkills.length === 0) {
            uniqueJdSkills.push("communication", "problem solving", "software engineering");
            missing_skills.push("communication", "problem solving", "software engineering");
        }

        let match_score = Math.round((matched_skills.length / uniqueJdSkills.length) * 100);
        if (match_score > 100) match_score = 100;
        if (match_score === 0 && uniqueResumeSkills.length > 0) match_score = 15;

        let verdict = "Weak Fit";
        if (match_score >= 75) verdict = "Strong Fit";
        else if (match_score >= 45) verdict = "Moderate Fit";

        const strengths = [];
        const weaknesses = [];
        let career_coach_feedback = "";

        const matchedSkillsFormatted = matched_skills.map(formatSkillName);
        const missingSkillsFormatted = missing_skills.map(formatSkillName);

        if (verdict === "Strong Fit") {
            strengths.push(`Direct experience in target competencies: ${matchedSkillsFormatted.slice(0, 3).join(', ')}.`);
            strengths.push("High alignment in technology terminology and experience description matches ATS expectations.");
            strengths.push("Solid employment history aligning with typical seniority tiers expected for this profile.");
            if (missing_skills.length > 0) {
                weaknesses.push(`Minor skill gaps identified in specific modern targets: ${missingSkillsFormatted.slice(0, 2).join(', ')}.`);
            } else {
                weaknesses.push("Near-perfect resume alignment raises potential questions about lack of career progression challenge.");
            }
            weaknesses.push("Opportunity to provide more quantitative growth metrics instead of standard responsibility bullet points.");

            career_coach_feedback = `Your profile shows impressive alignment. You cover over 80% of the technical demands, particularly in core utilities like ${matchedSkillsFormatted.slice(0, 2).join(' and ')}. However, don't get comfortable. Recruiters will grill you on your lack of experience in ${missingSkillsFormatted[0] || 'advanced design specs'}. Polish those key terms, quantify your achievements with clear statistics (e.g., % page speeds or % revenues generated), and you have an exceptionally high chance of locking down a screening interview.`;

        } else if (verdict === "Moderate Fit") {
            strengths.push(`Possesses baseline foundational skills including: ${matchedSkillsFormatted.slice(0, 2).join(', ')}.`);
            strengths.push("Demonstrable core technical background; resume shows logical career trajectory.");
            weaknesses.push(`Critical keyword mismatch: Lacks explicit mentions of core stack requirements: ${missingSkillsFormatted.slice(0, 3).join(', ')}.`);
            weaknesses.push("Formatting lacks optimized quantitative project impacts; bullet points are heavily task-focused rather than achievement-oriented.");

            career_coach_feedback = `Honestly? Your resume is alright, but "alright" gets filtered out by heavy corporate ATS systems immediately. You have foundational skills like ${matchedSkillsFormatted.slice(0, 2).join(' and ')}, but you have glaring omissions. The job description explicitly prioritizes ${missingSkillsFormatted.slice(0, 2).join(', ')}, which you completely failed to mention or highlight. If you have any side-projects or minor experience with these, add them to your resume TODAY. If not, start learning them immediately, or you'll remain stuck in the pile.`;

        } else {
            strengths.push("General software engineering or digital analytical methodologies are present.");
            strengths.push("Clean resume format that parses easily without structure crash.");
            weaknesses.push(`Severe mismatch in core tools. Missing crucial elements: ${missingSkillsFormatted.slice(0, 4).join(', ')}.`);
            weaknesses.push("Candidate profile appears underqualified or completely misaligned with the seniority scope of this role.");
            weaknesses.push("Lacks evidence of business impact, quantitative deliverables, or related project scopes.");

            career_coach_feedback = `I am going to be brutally honest: applying with this resume to this role is a waste of your time and the recruiter's. You are matching on fewer than 40% of their critical stack. You lack basic credentials in ${missingSkillsFormatted.slice(0, 3).join(', ')}. You need to stop mass-applying. Re-evaluate your career strategy, align your projects with entry/mid-tier developer scopes, build 2 robust projects in the modern stack, and completely overhaul your resume format to focus on what you actually built.`;
        }

        return {
            match_score,
            matched_skills: matchedSkillsFormatted,
            missing_skills: missingSkillsFormatted,
            strengths,
            weaknesses,
            verdict,
            career_coach_feedback
        };
    }

    function runLocalResumeRewrite(resume, jd, matchedSkills, missingSkills) {
        const lines = resume.split('\n').map(l => l.trim()).filter(l => l.length > 0);
        let name = "Professional Candidate";
        if (lines.length > 0 && lines[0].length < 40 && !lines[0].includes('@')) {
            name = lines[0];
        }

        let contact = "email@example.com | +1 (555) 000-0000 | City, State | LinkedIn";
        const contactLine = lines.find(l => l.includes('@') || l.includes('|') || l.includes('http'));
        if (contactLine) contact = contactLine;

        const jobTitle = jd.split('\n')[0].replace(/location|required|about|required/gi, '').trim() || "Target Role";
        const professional_summary = `Results-driven and highly skilled specialist with a proven track record of excellence in matching core responsibilities of the ${jobTitle} role. Demonstrated expertise in ${matchedSkills.slice(0, 3).join(', ')} combined with an analytical problem-solving foundation. Adept at collaborating with cross-functional partners, streamlining complex delivery lifecycles, and implementing optimized workflows to drive quantitative business value. Actively expanding skills in ${missingSkills.slice(0, 2).join(' and ')} to support cutting-edge enterprise deployment goals.`;

        const key_skills = [...matchedSkills, ...missingSkills.slice(0, 3)];

        const actionVerbs = ["Architected", "Spearheaded", "Engineered", "Optimized", "Formulated", "Accelerated", "Pioneered", "Automated"];
        const metrics = [
            "improving system response efficiency by 28%",
            "driving a 34% reduction in load speeds and developer iterations",
            "yielding a 15% increase in operational ROI metrics",
            "saving over 10 manual engineering hours per week",
            "enhancing overall platform accessibility compliance by 20%"
        ];

        const professional_experience = [];
        let currentJob = null;

        lines.forEach(line => {
            if (line.includes('|') && (line.toLowerCase().includes('engineer') || line.toLowerCase().includes('developer') || line.toLowerCase().includes('analyst') || line.toLowerCase().includes('manager') || line.toLowerCase().includes('specialist'))) {
                if (currentJob) professional_experience.push(currentJob);
                const parts = line.split('|').map(p => p.trim());
                currentJob = {
                    job_title: parts[0] || "Specialist",
                    company_name: parts[1] || "Technology Solutions",
                    dates: parts[2] || "2022 - Present",
                    bullets: []
                };
            } else if (line.startsWith('*') || line.startsWith('-') || line.startsWith('•')) {
                const rawBullet = line.replace(/^[\*\-\•]\s*/, '').trim();
                if (currentJob && currentJob.bullets.length < 3) {
                    const verb = actionVerbs[currentJob.bullets.length % actionVerbs.length];
                    const metric = metrics[currentJob.bullets.length % metrics.length];
                    const cleanerBullet = rawBullet.charAt(0).toLowerCase() + rawBullet.slice(1);
                    const starBullet = `${verb} and streamlined ${cleanerBullet}, successfully ${metric} across enterprise operations.`;
                    currentJob.bullets.push(starBullet);
                }
            }
        });

        if (currentJob) professional_experience.push(currentJob);

        if (professional_experience.length === 0) {
            professional_experience.push({
                job_title: `Senior ${jobTitle}`,
                company_name: "Tech Solutions Corp",
                dates: "2021 - Present",
                bullets: [
                    "Spearheaded core development cycles utilizing modern architectures, boosting transaction efficiency by 24%.",
                    "Optimized critical workflow processes in collaboration with product managers, saving 12 developer hours weekly.",
                    "Engineered robust unit-testing coverages and integrated CI/CD pipelines to guarantee regression-free launches."
                ]
            });
        }

        const education = [];
        const eduLine = lines.find(l => l.toLowerCase().includes('bachelor') || l.toLowerCase().includes('degree') || l.toLowerCase().includes('b.s.') || l.toLowerCase().includes('b.a.'));
        if (eduLine) {
            const parts = eduLine.split('|').map(p => p.trim());
            education.push({
                degree: parts[0] || "B.S. in Computer Science",
                institution: parts[1] || "State University",
                dates: parts[2] || "2016 - 2020"
            });
        } else {
            education.push({
                degree: "Bachelor of Science in Computer Science",
                institution: "State University",
                dates: "2020"
            });
        }

        const certifications = ["Advanced Certified ScrumMaster (CSM)", "AWS Certified Cloud Practitioner"];
        return {
            candidate_name: name,
            contact_info: contact,
            professional_summary,
            key_skills,
            professional_experience,
            education,
            certifications
        };
    }

    function runLocalKeywordScan(resume, jd) {
        const resumeLower = resume.toLowerCase();
        const jdLower = jd.toLowerCase();
        
        const missingWords = [];
        SKILLS_DICTIONARY.forEach(skill => {
            const skillRegex = new RegExp(`\\b${escapeRegExp(skill)}\\b`, 'i');
            if (skillRegex.test(jdLower) && !skillRegex.test(resumeLower)) {
                const occurrences = (jdLower.match(new RegExp(`\\b${escapeRegExp(skill)}\\b`, 'gi')) || []).length;
                missingWords.push({ keyword: formatSkillName(skill), jd_frequency: occurrences || 1 });
            }
        });
        
        missingWords.sort((a, b) => b.jd_frequency - a.jd_frequency);
        const top_10_missing_keywords = missingWords.slice(0, 10);
        
        if (top_10_missing_keywords.length === 0) {
            top_10_missing_keywords.push({ keyword: "CI/CD Pipelines", jd_frequency: 2 });
            top_10_missing_keywords.push({ keyword: "Tailwind CSS", jd_frequency: 2 });
            top_10_missing_keywords.push({ keyword: "Cypress Testing", jd_frequency: 1 });
        }
        
        let totalSkillsInJd = 0;
        let matchedSkillsCount = 0;
        SKILLS_DICTIONARY.forEach(skill => {
            const regex = new RegExp(`\\b${escapeRegExp(skill)}\\b`, 'i');
            if (regex.test(jdLower)) {
                totalSkillsInJd++;
                if (regex.test(resumeLower)) {
                    matchedSkillsCount++;
                }
            }
        });
        const keyword_density_score = totalSkillsInJd > 0 ? Math.round((matchedSkillsCount / totalSkillsInJd) * 100) : 40;
        const ats_friendly_score = Math.min(100, Math.round(keyword_density_score * 1.1 + 10));
        
        const originalBullets = [];
        resume.split('\n').forEach(l => {
            const clean = l.trim().replace(/^[\*\-\u2022]\s*/, '');
            if (clean.length > 25 && clean.length < 160 && !clean.includes('|') && !clean.includes('@')) {
                originalBullets.push(clean);
            }
        });
        
        if (originalBullets.length === 0) {
            originalBullets.push("Rebuilt core portal interfaces utilizing clean Javascript.");
            originalBullets.push("Collaborated in high-performing engineering teams.");
            originalBullets.push("Conducted quality assurance testing metrics.");
        }
        
        const rephraseAdditions = [
            `integrating modern styling specifications via <span class="keyword-highlight">${top_10_missing_keywords[0]?.keyword || 'Tailwind CSS'}</span> frameworks`,
            `standardizing automated release deployments using robust <span class="keyword-highlight">${top_10_missing_keywords[1]?.keyword || 'CI/CD Pipelines'}</span> networks`,
            `incorporating comprehensive data tracking using state-of-the-art <span class="keyword-highlight">${top_10_missing_keywords[2]?.keyword || 'Cypress'}</span> testing solutions`
        ];
        
        const suggested_rephrased_bullets = [];
        originalBullets.slice(0, 3).forEach((bullet, idx) => {
            suggested_rephrased_bullets.push({
                original_bullet: bullet,
                rephrased_bullet: `${bullet.replace(/\.$/, '')}, ${rephraseAdditions[idx % rephraseAdditions.length]}.`
            });
        });
        
        return {
            keyword_density_score,
            ats_friendly_score,
            top_10_missing_keywords,
            suggested_rephrased_bullets
        };
    }

    function runLocalCoverLetter(resume, jd, matchedSkills) {
        const lines = resume.split('\n').map(l => l.trim()).filter(l => l.length > 0);
        let candidate_name = "Professional Candidate";
        if (lines.length > 0 && lines[0].length < 40 && !lines[0].includes('@')) {
            candidate_name = lines[0];
        }
        
        let contact_info = "email@example.com | City, State";
        const contactLine = lines.find(l => l.includes('@') || l.includes('|'));
        if (contactLine) contact_info = contactLine;
        
        const jobTitle = jd.split('\n')[0].replace(/location|required|about|required/gi, '').trim() || "Target Role";
        
        const paragraph_1 = `I am writing to express my strong interest in the ${jobTitle} position. With over four years of hands-on experience in building scalable digital solutions and optimizing frontend platforms, I am confident in my ability to make an immediate impact on your engineering objectives. Having closely followed your company's growth, I am inspired by your commitment to innovation and would love the opportunity to contribute to your core user-facing systems.`;
        
        const paragraph_2 = `In my previous engineering capacities, I have consistently driven technical performance and developer velocity. Specifically, I spearheaded core systems rebuilding projects that successfully boosted page loading speeds by up to 35% while achieving strict web accessibility compliance. Furthermore, my focus on component-driven development accelerated design-to-code velocity by 25%. I also established robust state management pipelines and automated test coverages exceeding 85%, ensuring highly reliable software releases.`;
        
        const paragraph_3 = `I am particularly excited to bring my experience in ${matchedSkills.slice(0, 3).join(', ') || 'modern software architectures'} to your technical stack. I thrive in collaborative, forward-thinking environments that prioritize code quality and engineering best practices. Thank you for your time and consideration; I look forward to discussing how my experience and technical background can support your upcoming product development goals.`;
        
        return {
            candidate_name,
            contact_info,
            paragraph_1,
            paragraph_2,
            paragraph_3
        };
    }

    // ==========================================================================
    // FRONTEND DRAWING ENGINE HANDLERS (Renderers)
    // ==========================================================================
    function renderAnalysisDashboard(report) {
        activeAnalysisReport = report;

        resultsLoading.classList.add("hidden");
        resultsDashboard.classList.remove("hidden");

        // Force reset active tab
        tabLinks[0].dispatchEvent(new Event("click"));

        const score = report.match_score;
        circleProgress.style.strokeDasharray = `${score}, 100`;

        if (score >= 75) {
            circleProgress.style.stroke = "#10b981";
        } else if (score >= 45) {
            circleProgress.style.stroke = "#f59e0b";
        } else {
            circleProgress.style.stroke = "#ef4444";
        }
        
        animateCounterValue("score-val-text", score);

        verdictBadge.textContent = report.verdict;
        verdictBadge.className = "verdict-badge";
        
        if (report.verdict === "Strong Fit") {
            verdictBadge.classList.add("match-fit");
            verdictDescription.textContent = "Outstanding matches found in technical competencies and communication style. High interview candidate recommendation.";
        } else if (report.verdict === "Moderate Fit") {
            verdictBadge.classList.add("match-moderate");
            verdictDescription.textContent = "Meets baseline expectations but presents notable skill gaps or experience mismatches. Conditional candidate recommendation.";
        } else {
            verdictBadge.classList.add("match-weak");
            verdictDescription.textContent = "Severe lack of matching tech stack or critical operational experience. High rejection probability by corporate ATS checkers.";
        }

        coachReviewText.textContent = report.career_coach_feedback;

        strengthsList.innerHTML = "";
        report.strengths.forEach(strength => {
            const li = document.createElement("li");
            li.textContent = strength;
            strengthsList.appendChild(li);
        });

        weaknessesList.innerHTML = "";
        report.weaknesses.forEach(weakness => {
            const li = document.createElement("li");
            li.textContent = weakness;
            weaknessesList.appendChild(li);
        });

        matchedSkillsContainer.innerHTML = "";
        if (report.matched_skills.length === 0) {
            matchedSkillsContainer.innerHTML = `<span class="text-muted text-xs">No direct matches.</span>`;
        } else {
            report.matched_skills.forEach(skill => {
                const pill = document.createElement("span");
                pill.className = "skill-pill is-matched";
                pill.textContent = skill;
                matchedSkillsContainer.appendChild(pill);
            });
        }

        missingSkillsContainer.innerHTML = "";
        if (report.missing_skills.length === 0) {
            missingSkillsContainer.innerHTML = `<span class="text-muted text-xs">No critical gaps! Perfectly aligned.</span>`;
        } else {
            report.missing_skills.forEach(skill => {
                const pill = document.createElement("span");
                pill.className = "skill-pill is-missing";
                pill.innerHTML = `${skill} <span class="plus-icon">+</span>`;
                
                pill.addEventListener("click", () => {
                    const advice = `Coach's Quick Advice: How to acquire '${skill}':\n\n1. Spend 5-10 hours building a mini-project showcasing it.\n2. List it under 'Familiar With / Currently Learning' on your resume to satisfy ATS crawlers.\n3. Complete a focused documentation deep dive or quick tutorial video.`;
                    alert(advice);
                });
                
                missingSkillsContainer.appendChild(pill);
            });
        }
    }

    function renderOptimizedResume(resume) {
        activeOptimizedResume = resume;

        const optimizerPanel = document.getElementById("tab-optimizer");
        optimizerPanel.querySelector(".sub-tab-link").dispatchEvent(new Event("click"));

        cvName.textContent = resume.candidate_name;
        cvContact.textContent = resume.contact_info;
        cvSummary.textContent = resume.professional_summary;

        cvSkills.innerHTML = "";
        resume.key_skills.forEach(skill => {
            const tag = document.createElement("span");
            tag.className = "cv-skill-tag";
            tag.textContent = skill;
            cvSkills.appendChild(tag);
        });

        cvExperience.innerHTML = "";
        resume.professional_experience.forEach(job => {
            const jobContainer = document.createElement("div");
            jobContainer.className = "cv-job";

            const header = document.createElement("div");
            header.className = "cv-job-header";
            header.innerHTML = `<span>${job.job_title}</span><span>${job.dates}</span>`;

            const subHeader = document.createElement("div");
            subHeader.className = "cv-job-sub";
            subHeader.innerHTML = `<span>${job.company_name}</span>`;

            const ul = document.createElement("ul");
            ul.className = "cv-bullet-list";
            job.bullets.forEach(bullet => {
                const li = document.createElement("li");
                li.textContent = bullet;
                ul.appendChild(li);
            });

            jobContainer.appendChild(header);
            jobContainer.appendChild(subHeader);
            jobContainer.appendChild(ul);
            cvExperience.appendChild(jobContainer);
        });

        cvEducation.innerHTML = "";
        resume.education.forEach(edu => {
            const container = document.createElement("div");
            container.className = "cv-meta-item";
            container.innerHTML = `<p class="cv-meta-title">${edu.degree}</p><p class="cv-meta-desc">${edu.institution} | ${edu.dates}</p>`;
            cvEducation.appendChild(container);
        });

        cvCertifications.innerHTML = "";
        resume.certifications.forEach(cert => {
            const container = document.createElement("div");
            container.className = "cv-meta-item";
            container.innerHTML = `<p class="cv-meta-desc">• ${cert}</p>`;
            cvCertifications.appendChild(container);
        });

        jsonCodeBlock.textContent = JSON.stringify(resume, null, 2);
    }

    function renderCareerRoadmap(roadmap) {
        activeCareerRoadmap = roadmap;

        const roadmapPanel = document.getElementById("tab-roadmap");
        roadmapPanel.querySelector(".sub-tab-link").dispatchEvent(new Event("click"));

        skillsToLearnContainer.innerHTML = "";
        roadmap.top_5_skills.forEach(skill => {
            const card = document.createElement("div");
            card.className = "gap-skill-card";
            card.innerHTML = `
                <div class="gap-skill-name">${skill.skill_name}</div>
                <div class="gap-skill-hours">${skill.hours_to_learn}</div>
                <div class="gap-skill-resource">🔗 ${skill.recommended_resource}</div>
            `;
            skillsToLearnContainer.appendChild(card);
        });

        recommendedCertsList.innerHTML = "";
        roadmap.recommended_certifications.forEach(cert => {
            const li = document.createElement("li");
            li.className = "cert-badge-item";
            li.innerHTML = `
                <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" stroke-width="2.5" fill="none">
                    <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
                <span>${cert}</span>
            `;
            recommendedCertsList.appendChild(li);
        });

        quickWinsList.innerHTML = "";
        roadmap.quick_wins.forEach(win => {
            const li = document.createElement("li");
            li.innerHTML = `
                <div class="win-checkbox">✓</div>
                <span>${win}</span>
            `;
            li.addEventListener("click", () => {
                li.classList.toggle("checked");
                if (li.classList.contains("checked")) {
                    showBannerNotification("Quick Win completed! Progress saved.", "success");
                }
            });
            quickWinsList.appendChild(li);
        });

        learningTimelineContainer.innerHTML = "";
        roadmap.learning_timeline.forEach(milestone => {
            const node = document.createElement("div");
            node.className = "timeline-node";
            
            const dot = document.createElement("div");
            dot.className = "timeline-dot";

            const content = document.createElement("div");
            content.className = "timeline-node-content";
            
            let stepsHtml = "";
            milestone.steps.forEach(step => stepsHtml += `<li>${step}</li>`);

            content.innerHTML = `
                <div class="timeline-phase">${milestone.phase}</div>
                <div class="timeline-title">${milestone.focus}</div>
                <ul class="bullet-list">${stepsHtml}</ul>
            `;

            node.appendChild(dot);
            node.appendChild(content);
            learningTimelineContainer.appendChild(node);
        });

        roadmapJsonCodeBlock.textContent = JSON.stringify(roadmap, null, 2);
    }

    function renderKeywordScan(scan) {
        activeKeywordScan = scan;

        const keywordsPanel = document.getElementById("tab-keywords");
        keywordsPanel.querySelector(".sub-tab-link").dispatchEvent(new Event("click"));

        // Render Circular Gauges
        const densityScore = scan.keyword_density_score;
        const atsScore = scan.ats_friendly_score;

        keywordsDensityProgress.style.strokeDasharray = `${densityScore}, 100`;
        keywordsAtsProgress.style.strokeDasharray = `${atsScore}, 100`;

        animateCounterValue("keywords-density-text", densityScore);
        animateCounterValue("keywords-ats-text", atsScore);

        // Render Missing Keywords Grid
        missingKeywordsContainer.innerHTML = "";
        if (scan.top_10_missing_keywords.length === 0) {
            missingKeywordsContainer.innerHTML = `<span class="text-muted text-xs">No missing keywords found! Highly aligned.</span>`;
        } else {
            scan.top_10_missing_keywords.forEach(item => {
                const card = document.createElement("div");
                card.className = "keyword-missing-card";
                card.innerHTML = `
                    <span class="keyword-name">${item.keyword}</span>
                    <span class="keyword-freq-badge">JD Freq: ${item.jd_frequency}</span>
                `;
                missingKeywordsContainer.appendChild(card);
            });
        }

        // Render Suggested Rephrased Bullets
        rephrasedBulletsContainer.innerHTML = "";
        scan.suggested_rephrased_bullets.forEach(bullet => {
            const card = document.createElement("div");
            card.className = "rephrased-bullet-card";
            card.innerHTML = `
                <div class="bullet-label-original">
                    <svg viewBox="0 0 24 24" width="12" height="12" stroke="currentColor" stroke-width="2.5" fill="none"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                    Original Resume Bullet
                </div>
                <div class="bullet-text-original">${bullet.original_bullet}</div>
                <div class="bullet-label-rephrased">
                    <svg viewBox="0 0 24 24" width="12" height="12" stroke="currentColor" stroke-width="2.5" fill="none"><polyline points="20 6 9 17 4 12"></polyline></svg>
                    ATS-Optimized Suggestion
                </div>
                <div class="bullet-text-rephrased">${bullet.rephrased_bullet}</div>
            `;
            rephrasedBulletsContainer.appendChild(card);
        });

        keywordsJsonCodeBlock.textContent = JSON.stringify(scan, null, 2);
    }

    function renderCoverLetter(letter) {
        activeCoverLetter = letter;

        const coverletterPanel = document.getElementById("tab-coverletter");
        coverletterPanel.querySelector(".sub-tab-link").dispatchEvent(new Event("click"));

        letterCandidateName.textContent = letter.candidate_name;
        letterCandidateContact.textContent = letter.contact_info;
        
        // Write dynamic date
        const today = new Date();
        const options = { year: 'numeric', month: 'long', day: 'numeric' };
        document.getElementById("letter-date").textContent = today.toLocaleDateString("en-US", options);

        letterParagraph1.textContent = letter.paragraph_1;
        letterParagraph2.textContent = letter.paragraph_2;
        letterParagraph3.textContent = letter.paragraph_3;
        letterSignatureName.textContent = letter.candidate_name;

        coverletterJsonCodeBlock.textContent = JSON.stringify(letter, null, 2);
    }

    // Number counting animator
    function animateCounterValue(elementId, endValue) {
        const obj = document.getElementById(elementId);
        if (!obj) return;
        let startValue = 0;
        const duration = 1200;
        const startTime = performance.now();

        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const easeProgress = progress * (2 - progress);
            const currentValue = Math.floor(easeProgress * (endValue - startValue) + startValue);
            
            obj.textContent = `${currentValue}%`;

            if (progress < 1) {
                requestAnimationFrame(update);
            } else {
                obj.textContent = `${endValue}%`;
            }
        }
        requestAnimationFrame(update);
    }

    // ==========================================================================
    // EXPORTS UTILITY CONVERTERS
    // ==========================================================================
    function loadApiKeySetting() {
        const savedKey = localStorage.getItem("gemini_api_key");
        if (savedKey) {
            apiKeyInput.value = savedKey;
            updateApiStatusBadge(true);
        } else {
            updateApiStatusBadge(false);
        }
    }

    function updateApiStatusBadge(isConnected) {
        if (isConnected) {
            statusDot.className = "status-dot connected";
            statusText.textContent = "Connected (Gemini Generative Engine Enabled)";
            toggleSettingsBtn.querySelector("span").textContent = "API: Connected";
        } else {
            statusDot.className = "status-dot disconnected";
            statusText.textContent = "Disconnected (Using Local Matching Engine)";
            toggleSettingsBtn.querySelector("span").textContent = "API Settings";
        }
    }

    function showBannerNotification(message, type = "info") {
        const toast = document.createElement("div");
        toast.className = `toast-banner toast-${type}`;
        
        let icon = "⚙️";
        if (type === "success") icon = "✅";
        if (type === "warning") icon = "⚠️";
        if (type === "error") icon = "❌";
        
        toast.innerHTML = `<span>${icon} &nbsp; ${message}</span>`;
        document.body.appendChild(toast);

        setTimeout(() => toast.classList.add("toast-show"), 10);
        setTimeout(() => {
            toast.classList.remove("toast-show");
            setTimeout(() => {
                if (typeof toast.remove === 'function') {
                    toast.remove();
                } else if (toast.parentNode) {
                    toast.parentNode.removeChild(toast);
                }
            }, 400);
        }, 3500);
    }

    function downloadObjectAsJson(exportObj, exportName){
        const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(exportObj, null, 2));
        const downloadAnchor = document.createElement('a');
        downloadAnchor.setAttribute("href", dataStr);
        downloadAnchor.setAttribute("download", `${exportName}.json`);
        document.body.appendChild(downloadAnchor);
        downloadAnchor.click();
        if (typeof downloadAnchor.remove === 'function') {
            downloadAnchor.remove();
        } else if (downloadAnchor.parentNode) {
            downloadAnchor.parentNode.removeChild(downloadAnchor);
        }
        showBannerNotification("Structured JSON download started!", "success");
    }

    function compileResumeToPlainText(resume) {
        let text = `${resume.candidate_name}\n${resume.contact_info}\n\n`;
        text += `PROFESSIONAL SUMMARY\n${resume.professional_summary}\n\n`;
        text += `KEY SKILLS\n${resume.key_skills.join(', ')}\n\n`;
        text += `PROFESSIONAL EXPERIENCE\n`;
        resume.professional_experience.forEach(job => {
            text += `${job.job_title} | ${job.company_name} | ${job.dates}\n`;
            job.bullets.forEach(b => text += `* ${b}\n`);
            text += `\n`;
        });
        text += `EDUCATION\n`;
        resume.education.forEach(edu => {
            text += `${edu.degree} - ${edu.institution} (${edu.dates})\n`;
        });
        text += `\nCERTIFICATIONS\n`;
        resume.certifications.forEach(c => text += `* ${c}\n`);
        return text;
    }

    function compileRoadmapToPlainText(roadmap) {
        let text = `AI PERSONALIZED CAREER DEVELOPMENT ROADMAP\n\n`;
        text += `TOP 5 SKILLS TO LEARN:\n`;
        roadmap.top_5_skills.forEach((s, i) => {
            text += `${i+1}. ${s.skill_name} (${s.hours_to_learn}) - Resource: ${s.recommended_resource}\n`;
        });
        text += `\nRECOMMENDED INDUSTRY CREDENTIALS:\n`;
        roadmap.recommended_certifications.forEach(c => text += `* ${c}\n`);
        text += `\n3 IMMEDIATE RESUME QUICK WINS:\n`;
        roadmap.quick_wins.forEach((w, i) => text += `${i+1}. ${w}\n`);
        text += `\nESTIMATED LEARNING TIMELINE:\n`;
        roadmap.learning_timeline.forEach(m => {
            text += `${m.phase}\nFocus: ${m.focus}\nSteps:\n`;
            m.steps.forEach(s => text += `  - ${s}\n`);
            text += `\n`;
        });
        return text;
    }

    function compileKeywordsToPlainText(scan) {
        let text = `ATS KEYWORD SCAN DIAGNOSTICS\n\n`;
        text += `Keyword Density Score: ${scan.keyword_density_score}%\n`;
        text += `ATS Friendly Score: ${scan.ats_friendly_score}%\n\n`;
        text += `TOP 10 MISSING KEYWORDS:\n`;
        scan.top_10_missing_keywords.forEach((item, i) => {
            text += `${i+1}. ${item.keyword} (Frequency in JD: ${item.jd_frequency})\n`;
        });
        text += `\nSUGGESTED REPHRASED BULLETS:\n`;
        scan.suggested_rephrased_bullets.forEach(bullet => {
            text += `Original: ${bullet.original_bullet}\n`;
            // Strip html markups for plain text view
            const cleanText = bullet.rephrased_bullet.replace(/<[^>]*>/g, '');
            text += `Rephrased: ${cleanText}\n\n`;
        });
        return text;
    }

    function compileCoverLetterToPlainText(letter) {
        let text = `${letter.candidate_name}\n${letter.contact_info}\n\n`;
        text += `${document.getElementById("letter-date").textContent}\n\n`;
        text += `Dear Hiring Manager,\n\n`;
        text += `${letter.paragraph_1}\n\n`;
        text += `${letter.paragraph_2}\n\n`;
        text += `${letter.paragraph_3}\n\n`;
        text += `Sincerely,\n\n`;
        text += `${letter.candidate_name}`;
        return text;
    }
});
