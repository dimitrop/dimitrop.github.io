// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-publications",
          title: "publications",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-service",
          title: "service",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/service/";
          },
        },{id: "nav-honors-amp-awards",
          title: "honors &amp; awards",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/honors/";
          },
        },{id: "nav-projects",
          title: "projects",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "nav-teaching",
          title: "teaching",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/teaching/";
          },
        },{id: "nav-talks",
          title: "talks",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/talks/";
          },
        },{id: "nav-news",
          title: "news",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/news/";
          },
        },{id: "news-i-gave-an-interview-to-netweek-magazine-in-greek-on-the-cloud-first-policy-of-the-greek-state-and-the-expansion-of-grnet-s-data-centers",
          title: 'I gave an interview to Netweek magazine (in Greek) on the “cloud first”...',
          description: "",
          section: "News",},{id: "news-our-talk-an-agile-platform-for-running-digital-public-services-has-been-accepted-at-usenix-srecon24-emea-which-will-take-place-in-dublin-ireland-on-october-29-31",
          title: 'Our talk “An Agile Platform for Running Digital Public Services” has been accepted...',
          description: "",
          section: "News",},{id: "news-i-will-participate-in-the-bringing-the-public-sector-up-to-speed-with-fintech-eu-government-and-municipalities-panel-at-fintech-athens-3-0",
          title: 'I will participate in the “Bringing the Public Sector up to Speed with...',
          description: "",
          section: "News",},{id: "news-i-wrote-an-article-for-netweek-s-networks-and-connectivity-special-report-in-greek-on-the-security-and-reliability-of-grnet-s-new-100-gbps-network",
          title: 'I wrote an article for Netweek’s Networks and Connectivity special report (in Greek)...',
          description: "",
          section: "News",},{id: "news-i-will-receive-the-nkua-research-excellence-award-from-the-national-and-kapodistrian-university-of-athens-on-april-8-in-recognition-of-outstanding-internationally-acclaimed-research",
          title: 'I will receive the NKUA Research Excellence Award from the National and Kapodistrian...',
          description: "",
          section: "News",},{id: "news-i-will-serve-on-the-program-committee-for-oopsla-26",
          title: 'I will serve on the program committee for OOPSLA ‘26.',
          description: "",
          section: "News",},{id: "news-i-will-participate-in-the-panel-research-and-ai-at-beyond-2025-the-international-exhibition-and-conference-on-digital-technology-and-innovation-in-athens-as-part-of-the-session-artificial-intelligence-in-research-and-entrepreneurship-the-day-after",
          title: 'I will participate in the panel “Research and AI” at BEYOND 2025, the...',
          description: "",
          section: "News",},{id: "news-i-will-moderate-the-panel-the-security-perspective-of-qkd-at-qci-days-athens-2025-which-will-focus-on-eu-wide-standardization-certification-and-regulatory-clarity-for-interoperable-quantum-key-distribution-qkd-deployments",
          title: 'I will moderate the panel “The Security Perspective of QKD” at QCI Days...',
          description: "",
          section: "News",},{id: "news-our-paper-pyxray-practical-cross-language-call-graph-construction-through-object-layout-analysis-has-been-accepted-at-icse-26",
          title: 'Our paper “PyXray: Practical Cross-Language Call Graph Construction through Object Layout Analysis” has...',
          description: "",
          section: "News",},{id: "news-our-paper-best-of-both-worlds-effective-foreign-bridge-identification-in-v8-embedders-for-security-analysis-has-been-accepted-at-ieee-s-amp-amp-p-26",
          title: 'Our paper “Best of Both Worlds: Effective Foreign Bridge Identification in V8 Embedders...',
          description: "",
          section: "News",},{id: "news-our-demonstration-paper-pytrim-a-practical-tool-for-reducing-python-dependency-bloat-has-been-accepted-at-ase-25",
          title: 'Our demonstration paper “PyTrim: A Practical Tool for Reducing Python Dependency Bloat” has...',
          description: "",
          section: "News",},{id: "news-i-will-serve-on-the-program-committee-for-ccs-26",
          title: 'I will serve on the program committee for CCS ‘26.',
          description: "",
          section: "News",},{id: "news-i-have-been-promoted-to-associate-professor-at-the-department-of-business-administration-of-the-national-and-kapodistrian-university-of-athens",
          title: 'I have been promoted to Associate Professor at the Department of Business Administration...',
          description: "",
          section: "News",},{id: "news-i-will-participate-in-the-public-sector-2-0-accelerating-government-and-eu-adaptation-to-fintech-and-ai-innovation-panel-at-fintech-athens-4-0",
          title: 'I will participate in the “Public Sector 2.0: Accelerating Government and EU Adaptation...',
          description: "",
          section: "News",},{id: "news-our-paper-unfulfilled-promises-llm-based-detection-of-os-compatibility-issues-in-infrastructure-as-code-has-been-accepted-at-fse-26",
          title: 'Our paper “Unfulfilled Promises: LLM-Based Detection of OS Compatibility Issues in Infrastructure as...',
          description: "",
          section: "News",},{id: "news-i-will-participate-in-the-cybersecurity-round-table-at-innovation-greece-7-0",
          title: 'I will participate in the “Cybersecurity” round table at Innovation Greece 7.0.',
          description: "",
          section: "News",},{id: "news-i-will-serve-on-the-program-committee-for-icse-27",
          title: 'I will serve on the program committee for ICSE ‘27.',
          description: "",
          section: "News",},{id: "news-i-will-participate-in-the-session-innovation-and-secure-digital-systems-at-the-11th-dpo-amp-amp-ict-security-world-for-public-sector-conference",
          title: 'I will participate in the session “Innovation and Secure Digital Systems” at the...',
          description: "",
          section: "News",},{id: "news-i-will-serve-on-the-program-committee-for-raid-26",
          title: 'I will serve on the program committee for RAID ‘26.',
          description: "",
          section: "News",},{id: "news-i-will-participate-in-the-session-ai-amp-amp-ict-everywhere-data-centers-amp-amp-infrastructure-networks-at-the-27th-greek-ict-forum",
          title: 'I will participate in the session “AI &amp;amp;amp; ICT everywhere: Data Centers &amp;amp;amp;...',
          description: "",
          section: "News",},{id: "news-i-was-invited-to-speak-at-the-17th-electrical-and-computer-engineering-student-conference-of-greece",
          title: 'I was invited to speak at the 17th Electrical and Computer Engineering Student...',
          description: "",
          section: "News",},{id: "news-i-will-serve-on-the-program-committee-for-fse-27",
          title: 'I will serve on the program committee for FSE ‘27.',
          description: "",
          section: "News",},{id: "news-dimitris-kolotouros-and-marios-levogiannis-from-our-grnet-security-team-won-first-place-in-the-capture-the-flag-competition-at-géant-security-days-2026-in-utrecht",
          title: 'Dimitris Kolotouros and Marios Levogiannis from our GRNET security team won first place...',
          description: "",
          section: "News",},{id: "news-our-paper-tetris-for-gas-state-variable-mutation-for-reducing-smart-contract-deployment-costs-has-been-accepted-for-publication-in-acm-distributed-ledger-technologies-research-and-practice",
          title: 'Our paper “Tetris for Gas: State Variable Mutation for Reducing Smart Contract Deployment...',
          description: "",
          section: "News",},{id: "news-stefanos-chaliasos-and-i-have-started-work-on-sphinx-an-eu-funded-marie-skłodowska-curie-project-on-strengthening-the-security-and-privacy-of-production-zero-knowledge-systems",
          title: 'Stefanos Chaliasos and I have started work on SPHINX, an EU-funded Marie Skłodowska-Curie...',
          description: "",
          section: "News",},{id: "news-i-will-serve-on-the-program-committee-for-pldi-27",
          title: 'I will serve on the program committee for PLDI ‘27.',
          description: "",
          section: "News",},{id: "news-our-paper-when-ai-agrees-too-much-manipulating-automated-code-review-via-bias-injection-has-been-accepted-at-icse-27",
          title: 'Our paper “When AI Agrees Too Much: Manipulating Automated Code Review via Bias...',
          description: "",
          section: "News",},{id: "news-i-will-participate-in-the-redefining-fintech-growth-innovation-in-b2b-and-b2c-finance-panel-at-fintech-athens-5-0",
          title: 'I will participate in the “Redefining Fintech Growth: Innovation in B2B and B2C...',
          description: "",
          section: "News",},{id: "news-i-will-serve-on-the-program-committee-for-ccs-27",
          title: 'I will serve on the program committee for CCS ‘27.',
          description: "",
          section: "News",},{id: "news-together-with-stefanos-chaliasos-and-nikolaos-alexopoulos-i-will-be-responsible-for-the-ai-for-security-challenges-at-the-4th-student-open-innovation-competition-of-the-national-and-kapodistrian-university-of-athens",
          title: 'Together with Stefanos Chaliasos and Nikolaos Alexopoulos, I will be responsible for the...',
          description: "",
          section: "News",},{id: "news-our-paper-scythe-semantic-aware-rewriting-for-fast-effective-program-reduction-has-been-accepted-at-the-icse-27-demo-track",
          title: 'Our paper “Scythe: Semantic-Aware Rewriting for Fast, Effective Program Reduction” has been accepted...',
          description: "",
          section: "News",},{id: "news-our-paper-the-bourne-identity-provenance-aware-vulnerability-analysis-for-python-applications-has-been-accepted-at-icse-27",
          title: 'Our paper “The Bourne Identity: Provenance-Aware Vulnerability Analysis for Python Applications” has been...',
          description: "",
          section: "News",},{id: "news-i-will-present-our-paper-when-ai-agrees-too-much-manipulating-automated-code-review-via-bias-injection-at-the-24th-athens-pl-seminar-organized-by-softlab-at-ntua-on-december-30",
          title: 'I will present our paper “When AI Agrees Too Much: Manipulating Automated Code...',
          description: "",
          section: "News",},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%64%69%6D%69%74%72%69%73.%69.%6D%69%74%72%6F%70%6F%75%6C%6F%73@%67%6D%61%69%6C.%63%6F%6D", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=ryow8hIAAAAJ&hl", "_blank");
        },
      },{
        id: 'social-dblp',
        title: 'DBLP',
        section: 'Socials',
        handler: () => {
          window.open("https://dblp.org/pid/29/8061.html", "_blank");
        },
      },{
        id: 'social-orcid',
        title: 'ORCID',
        section: 'Socials',
        handler: () => {
          window.open("https://orcid.org/0000-0002-5061-9018", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/dimitrop", "_blank");
        },
      },{
        id: 'social-cv',
        title: 'CV',
        section: 'Socials',
        handler: () => {
          window.open("/assets/pdf/Mitropoulos_CV.pdf", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/dimitro", "_blank");
        },
      },{
        id: 'social-x',
        title: 'X',
        section: 'Socials',
        handler: () => {
          window.open("https://twitter.com/d1m1tr0", "_blank");
        },
      },{
        id: 'social-mastodon',
        title: 'Mastodon',
        section: 'Socials',
        handler: () => {
          window.open("https://mastodon.social/@dimitro", "_blank");
        },
      },{
        id: 'social-bluesky',
        title: 'Bluesky',
        section: 'Socials',
        handler: () => {
          window.open("https://bsky.app/profile/d1m1tr0.bsky.social", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
