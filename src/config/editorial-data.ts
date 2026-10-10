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
        period: '2023 – 2026',
        location: 'Singapore',
        bullets: [
            'Graduated with a GPA of 3.55/4. Coursework focused on core computer science: data structures, computer networking, relational databases, and software design.',
            'Completed hands-on capstone projects in full-stack web engineering (React, Node.js, Express) and interactive C# simulation engines.',
        ],
    },
];

export const PROJECTS: Project[] = [
    {
        id: 'mood-palette',
        title: 'Mood Palette',
        subtitle: 'Ambient music and color palettes from written reflections',
        year: '2026',
        kind: 'software',
        role: 'Full-Stack Developer',
        summary:
            'Live web app where you write how you feel and get back a color palette and a matching track to play on Spotify, Apple Music, or YouTube Music.',
        context: 'Independent project (2026)',
        whatIBuilt:
            'I built the app on React 19 and Express 5, using Gemini to evaluate written reflections across 12 moods and generate matching color palettes. The harder problem was music: rather than manage per-service API keys, I built a keyless resolver that cross-references public iTunes and Deezer catalogues to find a single matching track across Spotify, Apple Music, and YouTube Music.',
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
            'Live in production at moodpalette.app. Guests keep their history when they sign up, because saved sessions migrate from local state into MongoDB on first login, and a Playwright suite guards that flow end to end.',
        videoPreview: '/images/projects/mood-palette-preview.mp4',
        videoCaption:
            'Typing how I feel, getting back a palette and a matching track, then playing it.',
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
        subtitle: 'A browser extension that checks if a job in Singapore fits you',
        year: '2026',
        kind: 'software',
        role: 'Developer (JavaScript)',
        summary:
            'Browser extension for job seekers in Singapore that reads each LinkedIn job post and answers one question before you apply: can I get this job? It checks your experience, education, and work pass against what the post asks for, and its pay against the MOM S Pass and Employment Pass minimums.',
        context:
            'Independent browser extension, published on the Chrome Web Store and Firefox Add-\u2060ons (2026)',
        whatIBuilt:
            'Wrote a Manifest V3 extension in plain JavaScript with no libraries and no build step, so the code Mozilla reviews is the code that runs. The core is a set of parsers that read job posts the way recruiters write them: salaries like $3,500/mo, 110K SGD/yr, or $25/hr turned into SGD a month, with other currencies skipped so they never pass an SGD minimum by accident; years of experience in digits or words, with "up to" and "preferred" read correctly; education from N Level to Degree; and the wording that rules out a work pass holder. To read a full post without touching your session, it fetches LinkedIn\'s public job page with cookies left off, one request every 1.5 seconds, and backs off for a minute when LinkedIn returns HTTP 429.',
        tools: ['JavaScript', 'Manifest V3', 'DOM APIs', 'Playwright', 'Node.js', 'HTML', 'CSS'],
        outcome:
            "One Manifest V3 codebase, published on the Chrome Web Store and Firefox Add-\u2060ons and at version 1.3.0. Every job card gets one line (Fits you, Stretch, or Can't apply, with the reason), and the open job gets a fit report whose lines jump to the sentence they came from. 202 tests guard it: parser unit tests, Playwright runs of the page script and popup, and an upgrade test that checks a new version keeps everything you saved.",
        videoPreview: '/images/projects/job-helper-preview.mp4',
        videoCaption:
            'A LinkedIn job search with a verdict on every card and a fit report on the open job.',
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
        subtitle: 'A live token and cost tracker for Claude Code',
        year: '2026',
        kind: 'software',
        role: 'Developer (Python)',
        summary:
            'Real-time per-prompt token and cost tracker for Claude Code, built to make LLM spend visible inside the terminal while the work is still running.',
        context: 'Independent open-source CLI tool (2026)',
        whatIBuilt:
            'I built an asynchronous Python CLI that parses terminal event streams in real time. It calculates live token counts and per-prompt cost directly from the stream without reading saved transcripts or slowing down the Claude Code session. I wrote it test-first, specifying each parser state and model pricing rule before writing the implementation.',
        tools: ['Python', 'pytest', 'TDD', 'CLI Architecture', 'Git'],
        outcome:
            'It shows the running cost of each prompt as it happens, so a runaway agent loop can be stopped mid-flight rather than discovered on an invoice. It is open source, with 70+ unit tests covering the parsing and pricing logic.',
        videoPreview: '/images/projects/tokey-preview.mp4',
        videoCaption:
            "Two Claude Code sessions start, and Tokey shows each one's tokens and cost as it runs.",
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
        subtitle: 'A Unity training simulation for maritime safety research',
        year: '2025 – 2026',
        kind: 'vr',
        role: 'Software Developer (C# / Unity)',
        summary:
            'Interactive VR training simulation for maritime emergency response and clean fuel handling, built with Unity for safety research at SP CEMS.',
        context:
            'Centre of Excellence in Maritime Safety (CEMS), Singapore Polytechnic (Apr 2025 – Feb 2026)',
        whatIBuilt:
            "I designed a modular C# state machine so maritime safety trainers could set up multi-step emergency drills with strict step prerequisites. I built controller interactions using Unity's XR Interaction Toolkit and OculusXR, and optimized LODs and draw-call batching to maintain a steady 90 FPS directly on Meta Quest headsets without a PC tether.",
        tools: ['C#', 'Unity 3D', 'XR Interaction Toolkit', 'OculusXR', 'Meta Quest', 'OpenXR'],
        outcome:
            'The simulation was used across 12 lab sessions over 11 months at CEMS. I also wrote setup guides and troubleshooting notes so research staff could run sessions independently without an engineer on call.',
        videoPreview: '/images/projects/methanol-bunkering-preview.mp4',
        videoCaption:
            "Connecting the bunkering hose on deck, with the trainer's scenario panel on the left.",
        links: [],
        linkNote: 'Enterprise research · no public link',
    },
    {
        id: 'jewelry-robbery-vr',
        title: 'Jewelry Shop Robbery VR',
        subtitle: 'A hand-tracked VR heist game with haptic gloves',
        year: '2025',
        kind: 'vr',
        role: 'Software Developer (C# / Unity)',
        summary:
            'A VR heist game for Meta Quest where you crack displays and pick up jewels using bare-hand tracking and bHaptics gloves instead of physical controllers.',
        context: 'Independent VR project (2025)',
        whatIBuilt:
            'I integrated the bHaptics SDK and Meta Interaction SDK over OpenXR in C#. I calibrated vibration profiles and movement thresholds so picking up small rings and jewels felt distinctly lighter than smashing display glass or grabbing heavy tools.',
        tools: [
            'C#',
            'Unity 3D',
            'Meta Interaction SDK',
            'OpenXR',
            'bHaptics SDK',
            'Meta Quest',
            'Hand Tracking',
            'Haptic Feedback',
        ],
        outcome:
            'Holds a steady 72 FPS on-device with hand tracking and bluetooth haptics running simultaneously, keeping hand interactions responsive and free of input lag.',
        videoPreview: '/images/projects/jewelry-robbery-preview.mp4',
        videoCaption:
            'Moving around the shop and its display counters with hand-tracking gestures.',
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
            'Linux CLI',
            'Playwright',
            'pytest',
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
