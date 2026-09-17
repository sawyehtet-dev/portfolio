import type { Project, ExperienceItem, EducationItem, SkillGroup } from '../types';

export const EXPERIENCE: ExperienceItem[] = [
    {
        org: 'Centre of Excellence in Maritime Safety (CEMS)',
        role: 'Software Developer (XR Systems), Research Assistant',
        period: 'Apr 2025 – Feb 2026',
        location: 'Singapore',
        bullets: [
            "Architected and maintained modular C# simulation systems and runtime environments used across the centre's maritime safety research programmes on Meta Quest hardware.",
            'Owned the delivery loop end to end: translated domain requirements into configurable state-machine scenario flows, shipped standalone builds, and ran iterative user testing with trainees.',
            'Authored reproducible developer setup and troubleshooting guides that ensured codebase and lab continuity, enabling non-technical staff to run sessions independently.',
        ],
        stack: ['C#', 'Unity', 'Modular Architecture', 'Meta Quest', 'XR Interaction Toolkit'],
    },
];

export const EDUCATION: EducationItem[] = [
    {
        institution: 'Singapore Polytechnic',
        degree: 'Diploma in Information Technology',
        period: '2023 – 2026',
        location: 'Singapore',
        bullets: [
            'Graduated with a GPA of 3.55/4, building a solid foundation in full-stack software development, data structures, and computer networking.',
            'Focused coursework and projects on full-stack web applications, REST APIs, relational databases, and interactive C# simulation engines.',
        ],
    },
];

export const PROJECTS: Project[] = [
    {
        id: 'mood-palette',
        title: 'Mood Palette: Ambient Music & Color Curator',
        role: 'Full-Stack Developer',
        summary:
            'Ambient web app that translates personal reflections into curated musical soundscapes and generative color palettes using Google Gemini, React 19, and multi-platform streaming playback.',
        context: 'Independent full-stack web application (2026)',
        whatIBuilt:
            'Architected a full-stack platform on React 19 and Express 5, with a Gemini pipeline that scores a written reflection across 12 moods and grounds the result before it reaches the user. The harder problem was music: rather than hold per-service API keys, I built a keyless resolver that cross-references the public iTunes and Deezer catalogues to find one track across Spotify, Apple Music, and YouTube Music.',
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
        metric: {
            value: '3 platforms',
            label: 'Spotify, Apple Music and YouTube Music resolved from one keyless lookup.',
        },
        videoPreview: '/images/projects/mood-palette-preview.mp4',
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
        id: 'maritime-vr',
        title: 'Methanol Bunkering Safety VR Training',
        role: 'Software Developer (C# / Unity)',
        summary:
            'Interactive VR training simulation for maritime emergency response and clean fuel handling, built with Unity for safety research at SP CEMS.',
        context:
            'Centre of Excellence in Maritime Safety (CEMS), Singapore Polytechnic (Apr 2025 – Feb 2026)',
        whatIBuilt:
            'Designed a modular C# state-machine architecture with explicit step preconditions for configurable training scenarios, integrating OculusXR and XR Interaction Toolkit for reliable operator-facing interactions on Quest controllers. Tuned dynamic LOD and draw call batching to maintain 90 FPS on standalone hardware.',
        tools: [
            'C#',
            'Unity 3D',
            'Modular Architecture',
            'XR Interaction Toolkit',
            'OculusXR',
            'Meta Quest',
        ],
        outcome:
            'Deployed in 12 structured lab sessions over 11 months, giving researchers consistent simulation data and staff documentation to run sessions independently.',
        metric: {
            value: '90 FPS',
            label: 'held on standalone Quest hardware across 12 structured lab sessions.',
        },
        videoPreview: '/images/projects/methanol-bunkering-preview.mp4',
        links: [],
        linkNote: 'Enterprise research · no public link',
    },
    {
        id: 'jewelry-robbery-vr',
        title: 'Jewelry Shop Robbery VR',
        role: 'Software Developer (C# / Unity)',
        summary:
            'Immersive VR heist game built for Meta Quest featuring bHaptics haptic feedback gloves and hand tracking mechanics.',
        context: 'Independent VR project focused on haptic feedback & hand tracking (2025)',
        whatIBuilt:
            'Integrated bHaptics haptic gloves SDK and Meta Interaction SDK over OpenXR in C#, calibrating per-finger actuation profiles and velocity thresholds to differentiate delicate object grasping from high-impact physical interactions.',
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
            'Haptic response lands in the same frame as the grab that caused it, holding a stable 72/90 FPS on-device so what the player feels never drifts from what they see.',
        metric: {
            value: 'Same frame',
            label: 'haptic response lands with the grab that caused it, at a stable 72/90 FPS.',
        },
        videoPreview: '/images/projects/jewelry-robbery-preview.mp4',
        links: [
            {
                label: 'View on GitHub',
                href: 'https://github.com/sawyehtet-dev/Jewelry-Shop-Robbery-game-with-Meta-Quest-hand-tracking',
            },
        ],
    },
    {
        id: 'tokey',
        title: 'Tokey: Token & Cost Tracker for Claude Code',
        role: 'Developer (Python)',
        summary:
            'Real-time per-prompt token and cost tracker for Claude Code, built to make LLM spend visible inside the terminal while the work is still running.',
        context: 'Independent open-source CLI tool (2026)',
        whatIBuilt:
            'Built an asynchronous Python CLI that parses terminal event streams in real time to calculate live token usage and per-prompt cost, without scraping external transcripts or adding latency to the session. Developed test-first: every parser branch and pricing rule was specified as a failing test before it was written.',
        tools: ['Python', 'pytest', 'TDD', 'CLI Architecture', 'Git'],
        outcome:
            'Surfaces the running cost of a session as it happens, so an expensive agent run can be stopped mid-flight instead of discovered on the invoice. Open source, with a 293-test suite guarding the parsing and pricing paths.',
        metric: {
            value: '293 tests',
            label: 'written test-first over every parser branch and pricing rule.',
        },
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
];

export const SKILLS: SkillGroup[] = [
    {
        category: 'Full-Stack & Web',
        tools: ['React', 'Node.js', 'Express', 'MongoDB', 'REST APIs', 'LLM Integration (Gemini)'],
    },
    {
        category: 'Programming Languages',
        tools: ['Java', 'TypeScript', 'JavaScript', 'Python', 'C#', 'SQL'],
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
            'Modular Architecture',
            'Performance Optimization',
            'Meta Quest / OpenXR',
        ],
    },
];
