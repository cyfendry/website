/**
 * Cyfendry Insights. Every article is original Cyfendry opinion and practical
 * guidance. No statistics, studies, client stories or quotes from named people:
 * if a piece ever cites research, it must link to the published source.
 */
export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "quote"; text: string }
  | { type: "steps"; items: { title: string; text: string }[] };

export type Insight = {
  slug: string;
  title: string;
  dek: string;
  topic: string;
  date: string;
  readingTime: string;
  image: string;
  imageAlt: string;
  /** The short version, shown at the top of the article. */
  takeaways: string[];
  /** Service the sidebar call to action points to. */
  service: string;
  body: Block[];
};

const DATE = "2026-12-14";

export const insights: Insight[] = [
  {
    slug: "ai-strategy-before-tools",
    title: "Choose the problem before the platform: why AI strategy comes before AI tools",
    dek: "Buying licences is the easy part. The organizations that get value from AI start with the work they want to change, then pick the tools that fit it.",
    topic: "AI strategy",
    date: DATE,
    readingTime: "6 min read",
    image: "/images/insights/strategy-before-tools.jpg",
    imageAlt: "Two people working at laptops with handwritten notes on the desk",
    service: "ai-data",
    takeaways: [
      "Tool-first rollouts spread effort thin and make results hard to see. Problem-first programs concentrate it.",
      "A useful AI strategy fits on a page: the outcomes you want, the work that drives them, and the guardrails around both.",
      "Pick tools last, and judge them by how well they fit the work, your data and your controls.",
    ],
    body: [
      { type: "p", text: "Most organizations meet AI through a product. A licence arrives, a pilot starts, and a few enthusiastic people find clever uses for it. Some of those uses stick. Many don't, and after a while it becomes hard to say what the investment actually changed." },
      { type: "p", text: "That isn't a failure of the tools. It is what happens when the tool is the starting point. AI is general purpose by design, so it will happily do a little bit of everything. Value comes from doing a few things that matter very well, and that requires choosing them on purpose." },
      { type: "h2", text: "What goes wrong when tools lead" },
      { type: "ul", items: [
        "Effort spreads across many small, personal uses that are hard to measure and harder to scale.",
        "Teams automate the tasks that are easiest to automate rather than the ones that hold the business back.",
        "Security, privacy and data questions arrive after adoption, so the answers feel like obstacles instead of design choices.",
        "Leaders can't connect spending to outcomes, so the next budget conversation is harder than the first.",
      ] },
      { type: "quote", text: "AI will do a little bit of everything. Value comes from choosing the few things it should do very well." },
      { type: "h2", text: "What a practical AI strategy contains" },
      { type: "p", text: "A strategy doesn't need to be long. It needs to make choices. The most useful ones we see answer three questions in plain language: which outcomes matter most over the next year, which pieces of work drive those outcomes today, and what has to be true about data, risk and skills before AI can safely change that work." },
      { type: "p", text: "Answer those and the tool decision gets much easier. You are no longer asking which platform is best in general. You are asking which option fits this workflow, connects to this data and works within these controls." },
      { type: "h2", text: "Five steps to put strategy first" },
      { type: "steps", items: [
        { title: "Name the outcomes", text: "Agree on two or three business results AI should help move, such as faster response times, fewer errors or more capacity for skilled staff. Avoid outcomes that only describe activity." },
        { title: "Map the work behind them", text: "Walk through the processes that drive those outcomes. Note where time goes, where judgment is needed and where information is re-keyed, searched for or summarized." },
        { title: "Score the opportunities", text: "Rate each candidate on value, feasibility, data readiness and risk. The best first projects are valuable, achievable and low enough in risk to learn from safely." },
        { title: "Set the guardrails early", text: "Decide what data can be used, who approves new uses and how results will be checked. Guardrails agreed up front speed adoption up rather than slowing it down." },
        { title: "Then choose the tools", text: "Shortlist options against the work, the data and the controls you've defined. Prefer what your people can adopt and your teams can support." },
      ] },
      { type: "h2", text: "The takeaway" },
      { type: "p", text: "Tools change quickly. The work your organization does, and the results it needs, change slowly. Anchor your AI program to the second and you can swap the first as the market moves, without starting over." },
    ],
  },
  {
    slug: "ai-agents-need-job-descriptions",
    title: "Give your AI agents a job description",
    dek: "Agents that take actions need the same clarity we give new colleagues: a defined role, limited permissions, a manager and a way to tell when the work is good.",
    topic: "AI agents",
    date: DATE,
    readingTime: "5 min read",
    image: "/images/insights/agent-job-descriptions.jpg",
    imageAlt: "Close-up of a circuit board with processors and components",
    service: "ai-data",
    takeaways: [
      "An agent that can act on your systems is closer to a new hire than a new app. Treat its scope the same way.",
      "Write down the agent's purpose, inputs, permitted actions, escalation points and owner before it goes live.",
      "Start narrow, watch closely and widen the role only when the evidence supports it.",
    ],
    body: [
      { type: "p", text: "A chatbot answers questions. An agent does things: it reads a ticket, looks up a record, drafts a reply, updates a system or hands work to the next step. That shift from answering to acting is where much of AI's business value sits, and it is also where most of the new risk comes from." },
      { type: "p", text: "The good news is that organizations already know how to give someone responsibility safely. We do it every time we hire. The same habits translate well to agents." },
      { type: "h2", text: "Write the job description first" },
      { type: "p", text: "Before building an agent, describe its role the way you would describe a new position. If the description is hard to write, the agent isn't ready to build." },
      { type: "ul", items: [
        "Purpose: the one outcome this agent exists to deliver.",
        "Inputs: the information it may read, and the information it must never see.",
        "Actions: what it can do on its own, what it can only propose, and what is off limits.",
        "Escalation: the situations where it stops and hands over to a person.",
        "Owner: the named person accountable for its performance and changes.",
        "Measures: how you'll know the work is good, and how often you'll check.",
      ] },
      { type: "quote", text: "If the job description is hard to write, the agent isn't ready to build." },
      { type: "h2", text: "Give it the least access that works" },
      { type: "p", text: "Agents should get the minimum permissions their role needs, scoped to specific systems and records, with credentials that can be revoked quickly. Log every action so you can see what happened and why. These are familiar security principles; they simply need to be applied to a new kind of worker." },
      { type: "h2", text: "Manage it like a probation period" },
      { type: "steps", items: [
        { title: "Shadow mode", text: "Let the agent propose actions that people approve. Compare its suggestions with what your team would have done." },
        { title: "Supervised autonomy", text: "Allow it to act on low-risk cases on its own while people review a sample of its work." },
        { title: "Earned scope", text: "Widen its role only when quality holds up over time, and record the decision and who made it." },
        { title: "Regular review", text: "Revisit the job description when the process, the data or the underlying model changes." },
      ] },
      { type: "h2", text: "The takeaway" },
      { type: "p", text: "Agents work best when expectations are explicit. A clear role, tight permissions, a real owner and steady oversight turn a promising demo into a dependable member of the team." },
    ],
  },
  {
    slug: "choosing-your-first-ai-use-case",
    title: "How to choose your first AI use case",
    dek: "The first project sets the tone for everything after it. Pick one that is valuable enough to matter and contained enough to finish.",
    topic: "AI adoption",
    date: DATE,
    readingTime: "5 min read",
    image: "/images/insights/first-use-case.jpg",
    imageAlt: "Streams of light converging down a long corridor",
    service: "ai-data",
    takeaways: [
      "Your first use case is as much about building confidence and capability as it is about the result itself.",
      "Look for work that is frequent, well understood, measurable today and recoverable if the AI gets it wrong.",
      "Plan the path to production from the start. A pilot with no route to daily use teaches the wrong lesson.",
    ],
    body: [
      { type: "p", text: "Almost every organization has a long list of AI ideas. The hard part is choosing where to begin. Start too small and nobody notices. Start too big and the project stalls under its own weight, taking enthusiasm with it." },
      { type: "p", text: "A good first use case does two jobs. It delivers a result people can see, and it builds the skills, data habits and governance you'll reuse on every project that follows." },
      { type: "h2", text: "Signs of a strong first candidate" },
      { type: "ul", items: [
        "The work happens often, so small improvements add up quickly.",
        "People already understand it well enough to say what good looks like.",
        "You can measure it today, so you'll be able to show a before and after.",
        "Mistakes are visible and recoverable, so a person can catch and correct them.",
        "The data it needs exists, is reasonably clean and can be used appropriately.",
        "There is a sponsor who owns the outcome and a team who wants the help.",
      ] },
      { type: "h2", text: "Signs to wait" },
      { type: "p", text: "Be cautious with work where decisions directly affect people's rights, money or safety, where the data is scattered or sensitive, or where nobody can agree on the current process. These can be excellent AI opportunities later, once you have governance and experience in place." },
      { type: "quote", text: "A pilot with no route to daily use teaches the wrong lesson." },
      { type: "h2", text: "A simple way to decide" },
      { type: "steps", items: [
        { title: "Gather the long list", text: "Collect ideas from the people doing the work, not only from leadership. They know where the friction is." },
        { title: "Score each idea", text: "Rate value, feasibility, data readiness and risk on a simple scale. Keep the scoring visible so the choice is explainable." },
        { title: "Pick one, name one backup", text: "Commit to a single first project, with a second ready if the first hits an unexpected blocker." },
        { title: "Define done", text: "Agree on what success means, how it will be measured and what it takes to move from pilot to daily use." },
      ] },
      { type: "h2", text: "The takeaway" },
      { type: "p", text: "The right first project is rarely the most ambitious one on the list. It is the one that proves AI can work in your organization, and leaves you better equipped for the next." },
    ],
  },
  {
    slug: "ai-policy-that-keeps-up",
    title: "Write an AI policy that keeps up with the technology",
    dek: "AI changes faster than most policy cycles. A short, principle-led policy with a living set of rules underneath it gives people clarity without going stale.",
    topic: "AI governance",
    date: DATE,
    readingTime: "6 min read",
    image: "/images/insights/living-ai-policy.jpg",
    imageAlt: "Server racks with organized network cabling",
    service: "governance-risk-compliance",
    takeaways: [
      "Separate stable principles from fast-moving rules, and give each its own owner and review cycle.",
      "Make the approved path the easy path: a clear list of allowed tools and a quick way to ask about new ones.",
      "Size oversight to the risk of each use, so low-risk uses move fast and high-impact ones get proper review.",
    ],
    body: [
      { type: "p", text: "Many first AI policies were written in a hurry. Some banned everything; others allowed almost anything. Both approaches struggle as tools, models and uses keep changing. People either work around the rules or stop reading them." },
      { type: "p", text: "A policy that lasts is built in layers. The top layer changes rarely. The layers underneath are designed to change often." },
      { type: "h2", text: "Three layers that work together" },
      { type: "ul", items: [
        "Principles: a page or less on how your organization will use AI, covering accountability, transparency, privacy, security and human oversight. Reviewed annually.",
        "Standards: the rules that put the principles into practice, such as data classes that may be used, review tiers and documentation requirements. Reviewed quarterly.",
        "Guidance: approved tools, worked examples and quick answers to common questions. Updated whenever something changes.",
      ] },
      { type: "quote", text: "Make the approved path the easy path, and most people will take it." },
      { type: "h2", text: "Match oversight to risk" },
      { type: "p", text: "Not every use of AI deserves the same scrutiny. Drafting an internal email is different from informing a decision about a customer, an employee or a citizen. Define a few tiers, describe what puts a use in each one, and attach a proportionate level of review. Frameworks such as the NIST AI Risk Management Framework and ISO/IEC 42001 offer a useful structure for this." },
      { type: "h2", text: "Steps to a policy people actually use" },
      { type: "steps", items: [
        { title: "Inventory current use", text: "Find out how AI is already being used across the organization before deciding what to allow. Ask without blame so people answer honestly." },
        { title: "Draft the principles", text: "Write short commitments your leaders are willing to stand behind publicly." },
        { title: "Define risk tiers", text: "Describe low, moderate and high-impact uses with examples, and the review each requires." },
        { title: "Publish the approved path", text: "List sanctioned tools and give people a simple, fast way to request new ones." },
        { title: "Train and revisit", text: "Teach the policy with real examples, collect questions, and update the guidance layer as you learn." },
      ] },
      { type: "h2", text: "The takeaway" },
      { type: "p", text: "Good AI policy is less a rulebook than an operating system. Stable principles, practical standards and living guidance let your organization adopt new capabilities quickly without losing control." },
    ],
  },
  {
    slug: "ai-literacy-is-a-leadership-skill",
    title: "AI literacy is a leadership skill",
    dek: "Leaders don't need to build models. They do need to know what AI is good at, where it fails and which questions to ask before saying yes.",
    topic: "Workforce",
    date: DATE,
    readingTime: "5 min read",
    image: "/images/insights/ai-literacy-leadership.jpg",
    imageAlt: "People working together at laptops in a bright office",
    service: "professional-education",
    takeaways: [
      "AI decisions now land on every leader's desk, not just the technology team's.",
      "Useful literacy is practical: what AI does well, how it fails, and how to judge a proposal.",
      "Teams follow what leaders do. Leaders who use AI thoughtfully set the tone for responsible adoption.",
    ],
    body: [
      { type: "p", text: "For a long time, technology decisions could be delegated. Leaders approved budgets and the experts handled the rest. AI is different. It touches how work is done in every function, so decisions about it keep arriving on the desks of people who were never trained to make them." },
      { type: "p", text: "That doesn't mean every executive needs to become a data scientist. It means they need enough understanding to lead the conversation, ask good questions and recognize a weak answer." },
      { type: "h2", text: "What leaders need to know" },
      { type: "ul", items: [
        "What current AI systems do well, such as drafting, summarizing, classifying, searching and pattern-finding.",
        "How they fail, including confident errors, sensitivity to poor data and inconsistency between runs.",
        "Why data quality, access and ownership often matter more than the choice of model.",
        "Where human judgment must stay in the loop, and why.",
        "What their own organization's policy allows, and how to get a new use approved.",
      ] },
      { type: "quote", text: "Leaders don't need to build the model. They need to know which questions to ask before saying yes." },
      { type: "h2", text: "Questions every leader should ask" },
      { type: "steps", items: [
        { title: "What problem does this solve?", text: "Insist on a business outcome, not just a capability." },
        { title: "What data does it use?", text: "Ask where the data comes from, who owns it and whether it may be used this way." },
        { title: "How will we know it works?", text: "Look for a clear measure and a baseline to compare against." },
        { title: "What happens when it's wrong?", text: "Understand how errors are caught, who is accountable and how people can challenge an output." },
        { title: "Who will use it, and are they ready?", text: "Adoption depends on training, trust and changes to how the work is organized." },
      ] },
      { type: "h2", text: "The takeaway" },
      { type: "p", text: "AI literacy at the top of an organization shapes everything below it. Leaders who understand the technology's strengths and limits make better investment decisions, set better guardrails and give their teams permission to learn." },
    ],
  },
  {
    slug: "get-your-data-ready-for-ai",
    title: "Get your data ready before you automate",
    dek: "AI amplifies the data it is given. Fixing ownership, quality and access first is the least glamorous step in an AI program, and often the most valuable.",
    topic: "Data",
    date: DATE,
    readingTime: "5 min read",
    image: "/images/insights/data-before-automation.jpg",
    imageAlt: "Illuminated circuit pathways glowing teal in the dark",
    service: "ai-data",
    takeaways: [
      "AI systems inherit the gaps, duplicates and inconsistencies in the data behind them.",
      "Data readiness is about a specific use case, not perfecting everything at once.",
      "Clear ownership is the foundation: every important dataset needs someone accountable for it.",
    ],
    body: [
      { type: "p", text: "When an AI project disappoints, the model is often blamed. Look closer and the cause is frequently the data: records that disagree with each other, fields nobody maintains, documents that are out of date, or information people aren't allowed to use in the first place." },
      { type: "p", text: "The encouraging part is that data readiness doesn't have to mean a multi-year clean-up. It means making the data behind one valuable use case trustworthy, then extending the same discipline to the next." },
      { type: "h2", text: "Questions to answer for each use case" },
      { type: "ul", items: [
        "Which sources does this use case depend on, and which is the source of truth?",
        "Who owns each source and is accountable for its quality?",
        "Is the data complete, current and consistent enough for the decisions involved?",
        "Is it classified, and may it be used with the AI service you plan to use?",
        "How will changes and corrections flow back to the source?",
      ] },
      { type: "quote", text: "AI amplifies the data it is given, the good and the bad." },
      { type: "h2", text: "Steps to readiness" },
      { type: "steps", items: [
        { title: "Start from the use case", text: "List only the data the first AI use case needs. Resist the urge to fix everything." },
        { title: "Assign owners", text: "Name an accountable owner for each source, with authority to set standards and approve access." },
        { title: "Profile and fix", text: "Check completeness, duplicates and consistency, and correct the issues that would most affect results." },
        { title: "Classify and control", text: "Label sensitive information and set access rules before any AI system touches it." },
        { title: "Keep it healthy", text: "Put simple quality checks and a feedback route in place, so problems are caught and corrected at the source." },
      ] },
      { type: "h2", text: "The takeaway" },
      { type: "p", text: "The organizations that move fastest with AI are rarely the ones with the newest tools. They are the ones whose data they can trust, and who know exactly who looks after it." },
    ],
  },
];

export const getInsight = (slug: string) => insights.find((i) => i.slug === slug);

