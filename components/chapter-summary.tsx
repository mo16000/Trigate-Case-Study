import type { ReactNode } from 'react';

const summaries: Record<string, ReactNode> = {
  'where-it-started': <>
    <p>Chapter 01 details the foundational research and lean validation phase that turned fragmented internal accelerator workflows into a scalable platform product through user research and rapid prototyping. In 2021, TrigUP struggled to scale its programs due to manual data tracking across disconnected spreadsheets and chat tools.</p>
    <p>I interviewed key stakeholders across management, staff, startups, and coaches to pinpoint core data fragmentation and reporting bottlenecks. Then, the Product Manager and I launched a rapid, low-cost WordPress MVP to test broader market demand and whether other innovation hubs shared these pain points. Covering <strong>five</strong> essentials: education, exercises, supplements, coaching logs, and startup management.</p>
    <p>The pilot onboarded over <strong>500</strong> users, processed <strong>140+</strong> startup applications, and expanded to <strong>5</strong> other innovation institutes within <strong>six months</strong>, proving market demand and securing the green light and architectural blueprint for developing the full platform.</p>
  </>,
  'the-main-version': <>
    <p>Scaled from a rigid MVP prototype into an enterprise multi-role SaaS, Chapter 02 highlights how I restructured Trigate’s information architecture around four distinct user groups: startup teams, innovation institutes, coaches, and administrators.</p>
    <p>When early B2B sales stagnated, targeted customer discovery revealed that enterprise clients rejected third-party data hosting and rigid workflows. In response, I architected a dynamic, step-by-step Modular Program Builder and introduced a high-tier White-Label Model that granted institutions complete data sovereignty, custom domains, and standalone brand identity control.</p>
    <p>This strategic product pivot eliminated our largest sales bottlenecks, successfully growing active innovation institutes from <strong>22</strong> to <strong>42</strong>, expanding managed programs to <strong>60</strong>, and scaling the total user base from <strong>1,600</strong> to over <strong>7,000</strong> active startup founders.</p>
  </>,
  'removing-the-drop-off': <>
    <p>Chapter 03 highlights how I optimized Trigate's user acquisition and accelerated time-to-value by restructuring a high-friction onboarding funnel. Microsoft Clarity data revealed that forcing founders through an exhaustive, multi-step application form immediately after registration caused a massive <strong>21.16%</strong> user drop-off rate before they could even access the dashboard.</p>
    <p>To eliminate this bottleneck, I removed the initial role selection and granted all users immediate dashboard access as "viewers" by default so they could freely explore educational modules and filter accelerator programs. Furthermore, I decoupled team onboarding, allowing founders to apply solo and invite team members post-application via unique invitation codes.</p>
    <p>This value-first redesign completely removed the application barrier, successfully plunging the onboarding drop-off rate from <strong>21.16%</strong> to <strong>zero</strong> while empowering users to confidently evaluate and compare programs before committing.</p>
  </>,
  'coaching-report-workflow': <>
    <p>Chapter 04 demonstrates how I resolved low post-session reporting compliance by simplifying administrative workflows and meeting users within their existing daily habits. User interviews revealed that coaches frequently abandoned mandatory progress reports because the forms were overly complex and required them to remember to log back into Trigate after busy sessions.</p>
    <p>To fix this two-layered problem, I first unbundled task management into its own dedicated module, reducing the in-app report to just <strong>three</strong> essential inputs: a brief summary, the meeting topic, and a <strong>5-level</strong> startup overall rating. Second, I introduced an automated Telegram bot that prompts coaches immediately after sessions, allowing them to submit a quick voice note that the system transcribes, structures, and syncs directly to the Trigate database.</p>
    <p>This omni-channel intervention eliminated manual data entry friction and achieved adoption across all active TrigUP coaches while ensuring managers retained real-time visibility into cohort progress.</p>
  </>,
  'co-founder-matching': <>
    <p>Chapter 05 highlights how I applied platform design theory to strategically sequence product development and avoid building a low-value feature prematurely. When exploring a co-founder matching experience, competitive benchmarking and platform mechanics analysis revealed a critical dilemma: launching an open directory would attract users but degrade profile quality and trust, while launching a gated matching tool too early would fail due to low network density.</p>
    <p>To solve this, I proposed a phased product roadmap, prioritizing Trigate's core educational, coaching, and program utilities first to organically pull qualified founders into the ecosystem and capture behavioral qualification data.</p>
    <p>By deferring the matching feature until the network reached critical mass, we ensured that when matching launched as a gated experience, it was backed by rich user profiles, strong filtering integrity, and high-trust connections.</p>
  </>,
};

export function ChapterSummary({ chapter }: { chapter: string }) {
  const summary = summaries[chapter];
  if (!summary) return null;
  return (
    <section className="chapter-summary" aria-labelledby="chapter-summary-title">
      <h2 id="chapter-summary-title">Chapter summary</h2>
      {summary}
    </section>
  );
}
