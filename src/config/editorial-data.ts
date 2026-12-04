import type { Project, ExperienceItem, EducationItem, SkillGroup } from '../types';

export const EXPERIENCE: ExperienceItem[] = [
    {
        org: 'Centre of Excellence in Maritime Safety (CEMS)',
        role: 'Unity VR Developer Intern (Research Assistant)',
        period: 'Apr 2025 – Feb 2026',
        location: 'Singapore',
        bullets: [
            'Primary Unity VR developer for methanol bunkering and maritime emergency-response training: designed, built, and maintained scenarios deployed in 12 structured lab sessions over 11 months.',
            'Implemented a modular C# state machine for locomotion, grab/interact, and multi-step scenario flow, tuning LOD and draw call batching to hold 90 FPS on standalone Meta Quest.',
            'Integrated XR Interaction Toolkit and OpenXR-compatible input, keeping controller and headset behaviour stable across demo days.',
            'Wrote setup guides and known-issue notes so centre staff could reproduce demos independently.',
        ],
        stack: ['C#', 'Unity', 'Meta Quest', 'XR Interaction Toolkit', 'OpenXR'],
    },
];

export const EDUCATION: EducationItem[] = [
    {
        institution: 'Singapore Polytechnic',
        degree: 'Diploma in Information Technology',
        period: 'Mar 2023 – May 2026',
        location: 'Singapore',
        bullets: [
            'Graduated with a GPA of 3.55/4. Coursework focused on core computer science: data structures, computer networking, relational databases (SQL), Linux, and software design.',
            'Completed hands-on capstone projects in full-stack web engineering (React, Node.js, Express) and interactive C# simulation engines. Certification: AI Ethics & Governance (Associate).',
        ],
    },
];

export const PROJECTS: Project[] = [
    {
        id: 'mood-palette',
        title: 'Mood Palette',
        subtitle: 'Turn how you feel into colours and music',
        year: '2026',
        kind: 'software',
        summary:
            'Write how you feel, and Mood Palette gives you a colour palette and a matching track to play on Spotify, Apple Music or YouTube Music.',
        context: 'Independent project, 2026',
        whatIBuilt:
            "It runs on React 19 and Express 5. Gemini reads each reflection, places it among 12 moods and generates a matching palette. Music was the harder part. I didn't want to manage an API key for each service, so I wrote a keyless resolver that checks the public iTunes and Deezer catalogues to find one matching track across all three.",
        tools: [
            'React',
            'TypeScript',
            'Node.js',
            'Express',
            'MongoDB',
            'Google Gemini',
            'Canvas API',
            'Playwright',
        ],
        outcome:
            "It's live at moodpalette.app. Guests keep their history when they sign up, because saved sessions move from local state into MongoDB on first login. A Playwright suite tests that flow end to end.",
        videoPreview: '/images/projects/mood-palette-preview.mp4',
        videoAspect: '16 / 10',
        links: [
            {
                label: 'Live App',
                href: 'https://www.moodpalette.app',
            },
            {
                label: 'LinkedIn Post',
                href: 'https://www.linkedin.com/posts/sawyehtet_webdevelopment-react-typescript-ugcPost-7505191576898285568-gIRr/',
            },
        ],
    },
    {
        id: 'job-helper',
        title: 'Job Helper for LinkedIn',
        subtitle: 'Can I actually get this job?',
        year: '2026',
        kind: 'software',
        summary:
            'A browser extension for job seekers in Singapore. It reads each LinkedIn job post and checks your experience, education and work pass against what the post asks for. It also checks the pay against the MOM S Pass and Employment Pass minimums.',
        context: 'Independent project, 2026',
        whatIBuilt:
            'I wrote it in plain JavaScript on Manifest V3, with no libraries and no build step, so the code Mozilla reviews is the code that runs. The core is a set of parsers that read job posts the way recruiters write them.\n\nSalaries like $3,500/mo, 110K SGD/yr and $25/hr become SGD a month, and other currencies are skipped so they never pass an SGD minimum by accident. Years of experience can be digits or words, with "up to" and "preferred" read correctly. Education runs from N Level to Degree, and the parsers also catch the wording that rules out a work pass holder.\n\nTo read a full post without touching your session, the extension fetches LinkedIn\'s public job page with cookies left off, one request every 1.5 seconds, and backs off for a minute when LinkedIn returns HTTP 429.',
        tools: ['JavaScript', 'Manifest V3', 'Playwright', 'Node.js', 'HTML', 'CSS'],
        outcome:
            "One codebase is published on the Chrome Web Store and Firefox Add-\u2060ons, now at version 1.3.0. Every job card gets one line (Fits you, Stretch, or Can't apply, with the reason), and the open job gets a fit report whose lines jump to the sentence they came from. It has 202 tests: parser unit tests, Playwright runs of the page script and popup, and an upgrade test that checks a new version keeps everything you saved.",
        videoPreview: '/images/projects/job-helper-preview.mp4',
        links: [
            {
                label: 'Chrome Web Store',
                href: 'https://chromewebstore.google.com/detail/job-helper-for-linkedin/kjkeehlnggdaeikfplhoganclmdacgbg',
            },
            {
                label: 'Firefox Add-on',
                href: 'https://addons.mozilla.org/en-US/firefox/addon/job-helper-for-linkedin/',
            },
            {
                label: 'LinkedIn Post',
                href: 'https://www.linkedin.com/posts/sawyehtet_singapore-jobsearch-sgjobs-ugcPost-7510214667223433216-j6v0/',
            },
        ],
    },
    {
        id: 'tokey',
        title: 'Tokey',
        subtitle: 'See what each Claude Code prompt costs while it runs',
        year: '2026',
        kind: 'software',
        summary:
            'A terminal panel that shows the tokens and cost of each Claude Code prompt while the work is still running.',
        context: 'Open-source project, 2026',
        whatIBuilt:
            "Tokey is written in Python. It finds the active Claude Code session from its newest transcript file and re-reads that file on every refresh. It parses each turn's token counts and prices each turn by its own model so mixed-model sessions add up while the response streams, with spend history persisted in SQLite. Older transcripts fill in the history on a background thread, so the panel never waits on them. I wrote it test-first, specifying each parser state and pricing rule before the code.",
        tools: ['Python', 'SQLite', 'Rich', 'pytest'],
        outcome:
            'You can stop a runaway agent loop mid-flight, before it reaches your invoice. Tokey is open source under the MIT licence, with 350+ tests covering the parsing and pricing logic.',
        videoPreview: '/images/projects/tokey-preview.mp4',
        links: [
            {
                label: 'View on GitHub',
                href: 'https://github.com/sawyehtet-dev/tokey',
            },
            {
                label: 'LinkedIn Post',
                href: 'https://www.linkedin.com/posts/sawyehtet_i-made-a-small-tool-for-claude-code-cli-called-ugcPost-7472600055208865792-RM7I/',
            },
        ],
    },
    {
        id: 'maritime-vr',
        title: 'Methanol Bunkering Safety VR Training',
        subtitle: 'Emergency training for refuelling ships with methanol',
        year: '2025 – 2026',
        kind: 'vr',
        summary:
            'A VR training simulation for maritime emergency response and clean fuel handling, built in Unity for safety research at SP CEMS.',
        context:
            'Centre of Excellence in Maritime Safety (CEMS), Singapore Polytechnic, Apr 2025 – Feb 2026',
        whatIBuilt:
            "I designed a modular C# state machine so safety trainers could set up multi-step emergency drills, with strict prerequisites for each step. I built the controller interactions with Unity's XR Interaction Toolkit and OculusXR. I also tuned LODs and draw-call batching to hold a steady 90 FPS on Meta Quest headsets with no PC tether.",
        tools: ['C#', 'Unity 3D', 'XR Interaction Toolkit', 'OculusXR', 'Meta Quest', 'OpenXR'],
        outcome:
            'It ran in 12 lab sessions over 11 months at CEMS. I also wrote setup guides and troubleshooting notes, so research staff could run sessions without an engineer on call.',
        videoPreview: '/images/projects/methanol-bunkering-preview.mp4',
        links: [],
        linkNote: 'Research project, no public link',
    },
    {
        id: 'jewelry-robbery-vr',
        title: 'Jewelry Shop Robbery VR',
        subtitle: 'A hand-tracked VR heist game with haptic gloves',
        year: '2025',
        kind: 'vr',
        summary:
            'A VR heist game for Meta Quest. You crack displays and pick up jewels with bare-hand tracking and bHaptics gloves instead of controllers.',
        context: 'Independent project, 2025',
        whatIBuilt:
            'I integrated the bHaptics SDK and Meta Interaction SDK over OpenXR in C#. Then I tuned the vibration profiles and movement thresholds so picking up small rings and jewels felt lighter than smashing display glass or grabbing heavy tools.',
        tools: ['C#', 'Unity 3D', 'Meta Interaction SDK', 'OpenXR', 'bHaptics SDK', 'Meta Quest'],
        outcome:
            'It holds a steady 72 FPS on the headset with hand tracking and Bluetooth haptics running together, and hand interactions stay responsive.',
        videoPreview: '/images/projects/jewelry-robbery-preview.mp4',
        videoAspect: '776 / 364',
        links: [
            {
                label: 'View on GitHub',
                href: 'https://github.com/sawyehtet-dev/Jewelry-Shop-Robbery-game-with-Meta-Quest-hand-tracking',
            },
        ],
    },
];

export const SKILLS: SkillGroup[] = [
    {
        category: 'Full-Stack & Web',
        tools: [
            'React',
            'Node.js',
            'Express',
            'MongoDB',
            'REST APIs',
            'LLM Integration (Gemini)',
            'Browser Extensions (Manifest V3)',
        ],
    },
    {
        category: 'Programming Languages',
        tools: ['TypeScript', 'JavaScript', 'Python', 'C#', 'SQL', 'Java'],
    },
    {
        category: 'Engineering & DevOps',
        tools: [
            'Test-Driven Development (TDD)',
            'Git & GitHub',
            'Docker',
            'Vite',
            'Linux CLI',
            'Playwright',
            'pytest',
            'Postman',
        ],
    },
    {
        category: 'Interactive & Systems',
        tools: [
            'Unity 3D (C#)',
            'XR Interaction Toolkit',
            'OpenXR',
            'Meta Quest SDK',
            'bHaptics SDK',
            'Draw Call & Frame Profiling',
        ],
    },
];
