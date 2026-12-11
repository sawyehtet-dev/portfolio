import type { Project, ExperienceItem, EducationItem, SkillGroup } from '../types';

export const EXPERIENCE: ExperienceItem[] = [
    {
        org: 'Centre of Excellence in Maritime Safety (CEMS)',
        role: 'Unity VR Developer Intern (Research Assistant)',
        period: 'Apr 2025 – Feb 2026',
        about: "I was the main Unity developer for the centre's VR training in methanol bunkering (refuelling ships with methanol) and maritime emergency response. I designed, built and maintained the scenarios, which ran in 12 structured lab sessions over 11 months.\n\nI wrote a modular C# state machine for moving, grabbing and multi-step drills, and tuned level of detail and draw-call batching to hold 90 FPS on a standalone Meta Quest. Input runs on the XR Interaction Toolkit and OpenXR, which kept controllers and headsets stable across demo days. I also wrote setup guides and known-issue notes, so centre staff could run demos without me.",
    },
];

export const EDUCATION: EducationItem[] = [
    {
        institution: 'Singapore Polytechnic',
        degree: 'Diploma in Information Technology',
        period: 'Mar 2023 – May 2026',
        about: 'I graduated with a GPA of 3.55 out of 4. My coursework covered data structures, computer networking, relational databases (SQL), Linux and software design.\n\nMy capstone projects covered full-stack web engineering (React, Node.js and Express) and interactive simulation engines in C#. I also earned the AI Ethics & Governance (Associate) certification.',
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
            'You type a line like “late night rain against the wind”. It answers with a colour palette and one song, ready to play on Spotify, Apple Music or YouTube Music.',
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
            'Anyone can try it without an account, and nothing is lost on sign-up: saved sessions move from local state into MongoDB on first login. A Playwright suite tests that flow end to end.',
        videoPreview: '/images/projects/mood-palette-preview.mp4',
        videoAspect: '16 / 10',
        links: [
            {
                label: 'Open the live app',
                href: 'https://www.moodpalette.app',
            },
            {
                label: 'LinkedIn post',
                secondary: true,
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
            "One codebase is published on the Chrome Web Store and Firefox Add-\u2060ons, now at version 1.3.0. Every job card gets one line (Fits you, Stretch or Can't apply, with the reason), and the open job gets a fit report whose lines jump to the sentence they came from. It has 202 tests: parser unit tests, Playwright runs of the page script and popup, and an upgrade test that checks a new version keeps everything you saved.",
        videoPreview: '/images/projects/job-helper-preview.mp4',
        links: [
            {
                label: 'Add to Chrome',
                href: 'https://chromewebstore.google.com/detail/job-helper-for-linkedin/kjkeehlnggdaeikfplhoganclmdacgbg',
            },
            {
                label: 'Add to Firefox',
                href: 'https://addons.mozilla.org/en-US/firefox/addon/job-helper-for-linkedin/',
            },
            {
                label: 'LinkedIn post',
                secondary: true,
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
            'A panel that sits in a terminal beside Claude Code. It shows how close you are to your session and weekly limits, and the tokens and dollars of the last prompt in every open session.',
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
                label: 'LinkedIn post',
                secondary: true,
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
            "Trainees practise multi-step emergency drills on a ship's deck in a Meta Quest headset. I built it in Unity for safety research at Singapore Polytechnic's Centre of Excellence in Maritime Safety (CEMS).",
        context: 'Research project, 2025 – 2026',
        whatIBuilt:
            "I designed a modular C# state machine so safety trainers could set up multi-step emergency drills, with strict prerequisites for each step. I built the controller interactions with Unity's XR Interaction Toolkit and OculusXR. I also tuned LODs and draw-call batching to hold a steady 90 FPS on Meta Quest headsets with no PC tether.",
        tools: ['C#', 'Unity 3D', 'XR Interaction Toolkit', 'OculusXR', 'Meta Quest', 'OpenXR'],
        outcome:
            'It ran in 12 lab sessions over 11 months at CEMS. I also wrote setup guides and troubleshooting notes, so research staff could run sessions without an engineer on call.',
        videoPreview: '/images/projects/methanol-bunkering-preview.mp4',
        links: [],
    },
    {
        id: 'jewelry-robbery-vr',
        title: 'Jewelry Shop Robbery VR',
        subtitle: 'A hand-tracked VR heist game with haptic gloves',
        year: '2025',
        kind: 'vr',
        summary:
            'It runs on a Meta Quest. You crack display cases and lift jewels with your own hands instead of controllers, and bHaptics gloves let you feel each grab and each hit.',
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
        category: 'Full-stack and web',
        tools: [
            'React',
            'Node.js',
            'Express',
            'MongoDB',
            'REST APIs',
            'the Gemini API',
            'browser extensions (Manifest V3)',
        ],
    },
    {
        category: 'Languages',
        tools: ['TypeScript', 'JavaScript', 'Python', 'C#', 'SQL', 'Java'],
    },
    {
        category: 'Testing and tooling',
        tools: [
            'Test-driven development',
            'Playwright',
            'pytest',
            'Git and GitHub',
            'Docker',
            'Vite',
            'the Linux command line',
            'Postman',
        ],
    },
    {
        category: 'VR',
        tools: [
            'Unity (C#)',
            'XR Interaction Toolkit',
            'OpenXR',
            'Meta Quest SDK',
            'bHaptics SDK',
            'frame-rate profiling',
        ],
    },
];
