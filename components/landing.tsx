import { AgentRows } from "./agent-install";

// The two ways to start, on the first screen and again in the closing section. First-screen test:
// on the first screen version A shows the agent list alone and version B adds the Dashboard sign-up
// button before it; <html data-hero> picks one (see HeroTest in app/(site)/page.tsx). The closing
// section shows both to everyone. public/landing.js opens the list, public/agent-install.js runs it.
function StartActions({ place }: { place: "hero" | "closing" }) {
  const hero = place === "hero";
  const list = hero ? "connect-list" : "connect-list-closing", hint = hero ? "connect-hint" : "connect-hint-closing";
  return (
    <>
      <div className="actions">
        <a href="https://dashboard.egbe.ai/" className={"btn btn-accent btn-lg" + (hero ? " hero-b" : "")} data-umami-event={place + "_get_credits"}>Get $10 in credits <span aria-hidden="true">→</span></a>
        {/* One message for any agent; docs.egbe.ai/start/connect-agent.md holds each agent's steps (claw-swarm public-docs). */}
        <div className="connect">
          <button type="button" className={"btn btn-lg connect-open" + (hero ? "" : " is-line")} id={hero ? "connect-open" : undefined} aria-haspopup="menu" aria-expanded="false" aria-controls={list} data-umami-event={place + "_install_with_agent"}><span className="faces" aria-hidden="true"><svg><use href="#i-claude" /></svg><svg><use href="#i-codex" /></svg><svg><use href="#i-gemini" /></svg></span>Connect your agent<svg className="connect-caret" width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><path fill="currentColor" d="M1 3h8L5 8z" /></svg></button>
          <div className="connect-list agent-rows" id={list} role="menu" aria-label="Choose your agent" data-status={hint} hidden>
            <AgentRows place={place} />
          </div>
        </div>
      </div>
      <p className="connect-hint" id={hint} role="status" aria-live="polite"></p>
    </>
  );
}

export function LandingContent() {
  return (
<main>{"\n    "}
    {/* Hero: what Egbe gives an agent in one sentence, the one action (connect your agent) and
         the owner's agent with Egbe connected and the four steps it can run, with the sun
         rising behind it. */}{"\n    "}
    <section className={"hero panel"}>{"\n        "}
        <div className={"wrap"}>{"\n            "}
            <h1><span className="dim blk">Find customers on autopilot</span><span className="blk">with the AI agent you already use.</span></h1>
            <p className="lede"><span className="lede-lead">Egbe equips your agent with marketing playbooks, ad accounts, and tools</span>{" "}to research your market, launch ads, and reach potential customers.</p>
            <StartActions place="hero" />
            {/* Under the buttons, one line: what it costs to start, a way in for visitors who have no agent yet, and the demo. */}
            <p className="hero-free"><svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 8.5 6.2 11.7 13 4.8" /></svg>Free to start, pay as you go<span aria-hidden="true">·</span><a href="#no-agent" data-umami-event="hero_no_agent">No agent yet?</a><span aria-hidden="true">·</span><a href="https://calendly.com/azamat-khalilov-egbe/30min" target="_blank" rel="noopener" data-umami-event="hero_book_demo">Book a demo</a></p>{"\n\n            "}

            <div className={"stage"}>{"\n                "}
                <div className={"scene"} aria-hidden={"true"}><div className={"sun"}></div><div className={"ridges"}><svg viewBox={"0 0 1440 400"} preserveAspectRatio={"xMidYMin slice"}><path className={"r1"} d={"M0,400 L0,150 L120,112 L250,166 L380,72 L500,136 L636,36 L724,118 L812,30 L940,104 L1070,62 L1200,140 L1320,88 L1440,120 L1440,400 Z"} /><path className={"r2"} d={"M0,400 L0,214 L150,180 L300,226 L440,150 L580,210 L700,170 L860,232 L1000,160 L1140,218 L1300,176 L1440,206 L1440,400 Z"} /><path className={"r3"} d={"M0,400 L0,268 L220,244 L440,272 L660,236 L880,266 L1100,240 L1320,268 L1440,252 L1440,400 Z"} /></svg></div></div>{"\n            "}
            <figure className={"agent"} role={"img"} aria-label={"An AI agent connected to Egbe, with the four steps it can run for your product: research (customers, competitors, their ads), prepare (a landing page for each audience), launch (ads and email outreach) and grow (what works, what to test next)."}>{"\n                "}
                <div className={"agent-bar"} aria-hidden={"true"}>{"\n                    "}
                    <span className={"agent-dots"}><i></i><i></i><i></i></span>{"\n                    "}
                    <span className={"agent-path"}>{"~/your-product"}</span>{"\n                    "}
                    <span className={"agent-status"}>{"Egbe connected"}</span>{"\n                "}
                </div>{"\n                "}
                <ol className={"cycle"} aria-hidden={"true"}>{"\n                    "}
                    <li><span className={"n"}>{"1"}</span><b>{"research"}</b><span>{"customers, competitors, their ads"}</span></li>{"\n                    "}
                    <li><span className={"n"}>{"2"}</span><b>{"prepare"}</b><span>{"a landing page for each audience"}</span></li>{"\n                    "}
                    <li><span className={"n"}>{"3"}</span><b>{"launch"}</b><span>{"ads, email outreach"}</span></li>{"\n                    "}
                    <li><span className={"n"}>{"4"}</span><b>{"grow"}</b><span>{"what works, what to test next"}</span></li>{"\n                "}
                </ol>{"\n            "}
            </figure>{"\n            "}
            </div>{"\n        "}
        </div>{"\n    "}
    </section>{"\n\n    "}

    {/* How it works: how the agent finds customers, in four steps. Each names the playbooks it uses
         and shows one example product (Sproutlog and its numbers are fictional). */}{"\n    "}
    <section className={"section"} id={"how"}>{"\n        "}
        <div className={"wrap"}>{"\n            "}
            <div className={"head is-wide"}>{"\n                "}
                <span className={"label"}>{"How it works"}</span>{"\n                "}
                <h2><span className={"dim blk"}>{"How your agent finds customers."}</span><span className={"blk"}>{"Four steps, each with its own playbooks."}</span></h2>{"\n            "}
            </div>{"\n            "}
            <div>{"\n                "}
                <article className={"chapter"}>{"\n                    "}
                    <div className={"chapter-copy"}>{"\n                        "}
                        <span className={"label"}><b>{"1.0"}</b>{" — Research"}</span>{"\n                        "}
                        <h3>{"Who to sell to, and what to say."}</h3>{"\n                        "}
                        <p>{"Customers, competitors and their ads. Then the audience and message to test first."}</p>{"\n                        "}
                        <div className={"with"}><span className={"with-k"}>{"With Egbe"}</span><span className={"chip"}>{"Market research"}</span><span className={"chip"}>{"Video & creative research"}</span><span className={"chip"}>{"Short-video research"}</span></div>{"\n                    "}
                    </div>{"\n                    "}
                    <div className={"chapter-view"} aria-hidden={"true"}>{"\n                        "}
                        <div className={"frag"}>{"\n                            "}
                            <div className={"frag-h"}><span>{"Research brief"}</span><span>{"Sproutlog · example"}</span></div>{"\n                            "}
                            <div className={"frag-row"}><b>{"Customers"}</b><span>{"People who just bought their first houseplants"}</span></div>{"\n                            "}
                            <div className={"frag-row"}><b>{"Competitors"}</b><span>{"7 apps compared. All lead with plant ID, not care."}</span></div>{"\n                            "}
                            <div className={"frag-row"}><b>{"Their ads"}</b><span>{"“Is your plant dying?” has run on Instagram for 9 months"}</span></div>{"\n                            "}
                            <div className={"frag-pick"}><b>{"Test first"}</b><span>{"Instagram ads for first-time plant owners"}</span></div>{"\n                        "}
                        </div>{"\n                    "}
                    </div>{"\n                "}
                </article>{"\n                "}
                <article className={"chapter"}>{"\n                    "}
                    <div className={"chapter-copy"}>{"\n                        "}
                        <span className={"label"}><b>{"2.0"}</b>{" — Prepare"}</span>{"\n                        "}
                        <h3>{"A page ready before the first click."}</h3>{"\n                        "}
                        <p>{"A landing page for each audience, with the path to purchase checked."}</p>{"\n                        "}
                        <div className={"with"}><span className={"with-k"}>{"With Egbe"}</span><span className={"chip"}>{"Campaign landing pages"}</span><span className={"chip"}>{"Destination readiness"}</span><span className={"chip"}>{"Quiz funnels"}</span><span className={"chip"}>{"Images"}</span></div>{"\n                    "}
                    </div>{"\n                    "}
                    <div className={"chapter-view"} aria-hidden={"true"}>{"\n                        "}
                        <div className={"frag"}>{"\n                            "}
                            <div className={"frag-h"}><span>{"Sproutlog · page check · example"}</span><span>{"12:40"}</span></div>{"\n                            "}
                            <div className={"frag-term"}>{"\n                                "}
                                <div><i>{"✓"}</i>{"landing page"}<em>{"published"}</em></div>{"\n                                "}
                                <div><i>{"✓"}</i>{"matches the ads"}<em>{"checked"}</em></div>{"\n                                "}
                                <div><i>{"✓"}</i>{"sign-up on mobile"}<em>{"works"}</em></div>{"\n                                "}
                                <div><i>{"✓"}</i>{"path to payment"}<em>{"works"}</em></div>{"\n                                "}
                                <div><i className={"is-go"}>{"→"}</i>{"ready for traffic"}<em>{"/first-plant"}</em></div>{"\n                            "}
                            </div>{"\n                        "}
                        </div>{"\n                    "}
                    </div>{"\n                "}
                </article>{"\n                "}
                <article className={"chapter"}>{"\n                    "}
                    <div className={"chapter-copy"}>{"\n                        "}
                        <span className={"label"}><b>{"3.0"}</b>{" — Launch"}</span>{"\n                        "}
                        <h3>{"Small tests on your budget."}</h3>{"\n                        "}
                        <p>{"One channel, the one research points to. Nothing starts until you approve."}</p>{"\n                        "}
                        <div className={"with"}><span className={"with-k"}>{"With Egbe"}</span><span className={"chip"}>{"Facebook & Instagram Ads"}</span><span className={"chip"}>{"Google Ads"}</span><span className={"chip"}>{"Reddit Ads"}</span><span className={"chip"}>{"Email outreach"}</span></div>{"\n                    "}
                    </div>{"\n                    "}
                    <div className={"chapter-view"} aria-hidden={"true"}>{"\n                        "}
                        <div className={"frag"}>{"\n                            "}
                            <div className={"frag-h"}><span>{"Instagram Ads · test"}</span><span className={"frag-wait"}>{"Waiting for you"}</span></div>{"\n                            "}
                            <div className={"frag-title"}>{"First-time plant owners — US"}</div>{"\n                            "}
                            <div className={"frag-row"}><b>{"Landing page"}</b><span>{"sproutlog.egbe.app/first-plant, path to purchase checked"}</span></div>{"\n                            "}
                            <div className={"frag-row"}><b>{"Ads"}</b><span>{"3 image variants of “Keep your first plant alive”"}</span></div>{"\n                            "}
                            <div className={"frag-row"}><b>{"Budget"}</b><span>{"$15 a day for 14 days, from your Wallet"}</span></div>{"\n                            "}
                            <div className={"frag-actions"}><span className={"mini-btn"}>{"Approve budget"}</span><span className={"mini-btn is-soft"}>{"Edit"}</span></div>{"\n                        "}
                        </div>{"\n                    "}
                    </div>{"\n                "}
                </article>{"\n                "}
                <article className={"chapter"}>{"\n                    "}
                    <div className={"chapter-copy"}>{"\n                        "}
                        <span className={"label"}><b>{"4.0"}</b>{" — Grow"}</span>{"\n                        "}
                        <h3>{"Keep what brings paying customers."}</h3>{"\n                        "}
                        <p>{"Each channel tracked from first click to payment. The next test is your call."}</p>{"\n                        "}
                        <div className={"with"}><span className={"with-k"}>{"With Egbe"}</span><span className={"chip"}>{"Product analytics"}</span><span className={"chip"}>{"SaaS unit economics"}</span></div>{"\n                    "}
                    </div>{"\n                    "}
                    <div className={"chapter-view"} aria-hidden={"true"}>{"\n                        "}
                        <div className={"frag"}>{"\n                            "}
                            <div className={"frag-h"}><span>{"Sproutlog · last 7 days · example"}</span><span>{"Analytics"}</span></div>{"\n                            "}
                            <div className={"kpis"}>{"\n                                "}
                                <div><span>{"Visitors"}</span><b>{"212"}</b><em>{"+38% this week"}</em></div>{"\n                                "}
                                <div><span>{"Signups"}</span><b>{"27"}</b><em>{"12.7% of visitors"}</em></div>{"\n                                "}
                                <div><span>{"Subscribers"}</span><b>{"9"}</b><em>{"1 in 3 signups"}</em></div>{"\n                            "}
                            </div>{"\n                            "}
                            <div className={"frag-row"}><b>{"Unit economics"}</b><span>{"$12 to win a subscriber who pays $40 a year"}</span></div>{"\n                            "}
                            <div className={"frag-row"}><b>{"Channels"}</b><span>{"Instagram works. Reddit: clicks, no sign-ups yet."}</span></div>{"\n                            "}
                            <div className={"frag-pick is-next"}><b>{"Next test"}</b><span>{"Reels for people moving into a new home"}</span></div>{"\n                        "}
                        </div>{"\n                    "}
                    </div>{"\n                "}
                </article>{"\n            "}
            </div>{"\n        "}
        </div>{"\n    "}
    </section>{"\n\n    "}

    {/* What your agent gets: playbooks, ready accounts, tools and business loops, on the dark panel. */}{"\n    "}
    <section className={"night panel"} id={"product"}>{"\n        "}
        <div className={"wrap"}>{"\n            "}
            <div className={"night-head"}>{"\n                "}
                <span className={"label"}>{"What your agent gets"}</span>{"\n                "}
                <h2><span className={"dim blk"}>{"One toolkit for your agent."}</span><span className={"blk"}>{"All it needs to find customers."}</span></h2>{"\n            "}
            </div>{"\n            "}
            <div className={"catalog"}>{"\n                "}
                <article className={"pillar"}>{"\n                    "}
                    <span className={"pillar-n"}>{"01"}</span>{"\n                    "}
                    <h3>{"Tested playbooks and skills"}</h3>{"\n                    "}
                    <p>{"Step-by-step guides for research, landing pages and channel tests."}</p>{"\n                    "}
                    <ul>{"\n                        "}
                        <li>{"Market research"}</li><li>{"Launch GTM insights"}</li><li>{"Short-video research"}</li><li>{"Video & creative research"}</li><li>{"Campaign landing pages"}</li><li>{"Destination readiness"}</li><li>{"Quiz funnels"}</li><li>{"SaaS unit economics"}</li>{"\n                    "}
                    </ul>{"\n                "}
                </article>{"\n                "}
                <article className={"pillar"}>{"\n                    "}
                    <span className={"pillar-n"}>{"02"}</span>{"\n                    "}
                    <h3>{"Ready accounts"}</h3>{"\n                    "}
                    <p>{"Ad accounts and outreach mailboxes, set up before your agent arrives."}</p>{"\n                    "}
                    <div className={"accounts"}>{"\n                        "}
                        <div className={"account"}><svg viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.7"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}><circle cx={"11"} cy={"11"} r={"6.5"} /><path d={"m16 16 4.5 4.5"} /></svg><b>{"Google Ads"}</b><em>{"Ready"}</em></div>{"\n                        "}
                        <div className={"account"}><svg viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.7"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}><path d={"M12 20s-7.5-4.6-7.5-10A4.2 4.2 0 0 1 12 7.6 4.2 4.2 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10Z"} /></svg><b>{"Facebook & Instagram Ads"}</b><em>{"Ready"}</em></div>{"\n                        "}
                        <div className={"account"}><svg viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.7"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}><path d={"M4 5.5h11v8H9.5l-3 2.7v-2.7H4z"} /><path d={"M17.5 9.5H20v7.5h-1.8v2.5l-2.8-2.5H12"} /></svg><b>{"Reddit Ads"}</b><em>{"Ready"}</em></div>{"\n                        "}
                        <div className={"account"}><svg viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.7"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}><rect x={"3.5"} y={"7.5"} width={"17"} height={"12"} rx={"2"} /><path d={"M9 7.5v-2h6v2M3.5 12.5h17"} /></svg><b>{"LinkedIn Ads"}</b><em>{"Ready"}</em></div>{"\n                        "}
                        <div className={"account"}><svg viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.7"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}><path d={"m11 4 1.9 5.1L18 11l-5.1 1.9L11 18l-1.9-5.1L4 11l5.1-1.9z"} /><path d={"M18.5 15.5v4M16.5 17.5h4"} /></svg><b>{"OpenAI Ads"}</b><em>{"Ready"}</em></div>{"\n                        "}
                        <div className={"account"}><svg viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.7"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}><rect x={"3.5"} y={"5.5"} width={"17"} height={"13"} rx={"2"} /><path d={"m4.5 7.5 7.5 5.5 7.5-5.5"} /></svg><b>{"Outreach mailboxes"}</b><em>{"Ready"}</em></div>{"\n                    "}
                    </div>{"\n                "}
                </article>{"\n                "}
                <article className={"pillar"}>{"\n                    "}
                    <span className={"pillar-n"}>{"03"}</span>{"\n                    "}
                    <h3>{"Tools for research and launch"}</h3>{"\n                    "}
                    <p>{"Real market data, creatives and measurement."}</p>{"\n                    "}
                    <ul>{"\n                        "}
                        <li>{"Competitor ad libraries"}</li><li>{"Search keywords"}</li><li>{"Reviews"}</li><li>{"TikTok & Reels trends"}</li><li>{"Communities"}</li><li>{"Deep research"}</li><li>{"Web data extraction"}</li><li>{"Lead discovery"}</li><li>{"Images and video"}</li><li>{"Product analytics"}</li>{"\n                    "}
                    </ul>{"\n                "}
                </article>{"\n            "}
            </div>{"\n            "}
            <div className={"loopstrip"} id={"loops"}>{"\n                "}
                <div>{"\n                    "}
                    <span className={"pillar-n"}>{"04"}</span>{"\n                    "}
                    <h3>{"Business loops"}</h3>{"\n                    "}
                    <p>{"Every test informs the next. Your agent tracks visits, sign-ups and payments, then uses the results to choose the next experiment. Hand over one task, a recurring loop or the whole cycle."}</p>{"\n                "}
                </div>{"\n                "}
                <div>{"\n                    "}
                    <ol className={"lcycle"} aria-label={"A loop: act, measure, learn, repeat"}>{"\n                        "}
                        <li>{"Act"}</li><li className={"ar"} aria-hidden={"true"}>{"→"}</li><li>{"Measure"}</li><li className={"ar"} aria-hidden={"true"}>{"→"}</li><li className={"on"}>{"Learn"}</li><li className={"ar"} aria-hidden={"true"}>{"→"}</li><li>{"Repeat ↻"}</li>{"\n                    "}
                    </ol>{"\n                    "}
                    <p className={"lcycle-cap"}><em>{"Example"}</em>{"Clicks, few sign-ups? Test a clearer offer on the page."}</p>{"\n                "}
                </div>{"\n            "}
            </div>{"\n            "}
            <p className={"catalog-note"}>{"More in the catalog"}</p>{"\n        "}
        </div>{"\n    "}
    </section>{"\n\n    "}

    {/* Why it works: the playbooks are tested, improved on real launches and kept current */}{"\n    "}
    <section className={"section"} id={"why"}>{"\n        "}
        <div className={"wrap"}>{"\n            "}
            <div className={"head is-wide"}>{"\n                "}
                <span className={"label"}>{"Why it works"}</span>{"\n                "}
                <h2><span className={"dim blk"}>{"Your agent doesn’t start from scratch."}</span><span className={"blk"}>{"Its playbooks come from hundreds of launches."}</span></h2>{"\n            "}
            </div>{"\n            "}
            <div className={"proofs"}>{"\n                "}
                <div><span>{"Tested"}</span><p>{"Every playbook and skill is tested before it reaches your agent."}</p></div>{"\n                "}
                <div><span>{"Improved"}</span><p>{"We keep improving them as new launches show what works."}</p></div>{"\n                "}
                <div><span>{"Up to date"}</span><p>{"When an ad platform changes, we update the skill and your agent installs the update."}</p></div>{"\n            "}
            </div>{"\n        "}
        </div>{"\n    "}
    </section>{"\n\n    "}

    {/* Pricing: one card. The 15% and what it applies to, then 0% of sales. Details live on /pricing/. */}
    <section className={"section"} id={"pricing"}>
        <div className={"wrap"}>
            <div className={"head"}>
                <span className={"label"}>{"Pricing"}</span>
                <h2><span className={"dim blk"}>{"Pay only for what you use."}</span><span className={"blk"}>{"Keep what you earn."}</span></h2>
            </div>
            <div className={"plan"}>
                <div className={"plan-main"}>
                    <div className={"plan-fig"}>{"15%"}<span>{"on services you buy through Egbe"}</span></div>
                    <dl className={"plan-rows"}>
                        <div><dt>{"Ads"}</dt><dd>{"Meta, Reddit, LinkedIn, OpenAI, Google"}</dd></div>
                        <div><dt>{"Research"}</dt><dd>{"Web search, market and competitor data"}</dd></div>
                        <div><dt>{"Outreach"}</dt><dd>{"Lead contacts, cold email campaigns"}</dd></div>
                        <div><dt>{"Creative"}</dt><dd>{"AI images and videos"}</dd></div>
                    </dl>
                    <p className={"plan-free"}>{"Playbooks, skills and loops are free"}</p>
                </div>
                <div className={"plan-zero"}><b>{"0%"}</b><span>{"commission on your sales"}</span></div>
            </div>
            <div className={"actions"}>
                <a href={"https://dashboard.egbe.ai/"} className={"btn btn-accent btn-lg"} data-umami-event={"pricing_get_credit"}>{"Get $10 in credits "}<span aria-hidden={"true"}>{"→"}</span></a>
                <a className={"link plan-more"} href={"/pricing/"} data-umami-event={"pricing_details"}>{"Pricing details"}</a>
            </div>
        </div>
    </section>{"\n\n    "}

    {/* Mission */}{"\n    "}
    <section className={"section mission"} id={"mission"}>{"\n        "}
        <div className={"wrap"}>{"\n            "}
            <div className={"head"}>{"\n                "}
                <span className={"label"}>{"Our mission"}</span>{"\n                "}
                <h2><span className={"dim blk"}>{"Help anyone"}</span><span className={"blk"}>{"become an entrepreneur."}</span></h2>{"\n                "}
                <p>{"Technology keeps changing every profession, but someone still has to decide what’s worth making, and for whom. Egbe lowers the barriers between an idea and a working business, so more people can do that."}</p>{"\n            "}
            </div>{"\n        "}
        </div>{"\n    "}
    </section>{"\n\n    "}

    {/* Team */}{"\n    "}
    <section className={"team panel"} id={"team"}>{"\n        "}
        <div className={"wrap"}>{"\n            "}
            <span className={"label"}>{"Team"}</span>{"\n            "}
            <h2>{"The people behind Egbe."}</h2>{"\n            "}
            <p className={"team-lead"}>{"We’re a small team building the skills, tools and infrastructure that help people run and grow real businesses with AI agents. Meet us and follow our progress on LinkedIn."}</p>{"\n            "}
            <a href={"https://www.linkedin.com/company/egbe-ai/"} target={"_blank"} rel={"noopener"} className={"btn btn-line"}><svg width={"16"} height={"16"} viewBox={"0 0 24 24"} fill={"currentColor"} aria-hidden={"true"}><path d={"M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.35V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14zM7.12 20.45H3.55V9h3.57v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"} /></svg>{" See the team on LinkedIn"}</a>{"\n            "}
            <dl className={"facts"}>{"\n                "}
                <div><dt>{"Founded"}</dt><dd>{"2026"}</dd></div>{"\n                "}
                <div><dt>{"Company"}</dt><dd>{"Egbe, Inc."}</dd></div>{"\n                "}
                <div><dt>{"Headquarters"}</dt><dd>{"USA"}</dd></div>{"\n            "}
            </dl>{"\n        "}
        </div>{"\n    "}
    </section>{"\n\n    "}

    {/* FAQ: go-to-market questions first, then agents and setup */}{"\n    "}
    <section className={"section"} id={"faq"}>{"\n        "}
        <div className={"wrap faq-grid"}>{"\n            "}
            <div><span className={"label"}>{"FAQ"}</span><h2>{"Questions, answered."}</h2></div>{"\n            "}
            <div className={"faq"}>{"\n"}
<details open>{"\n    "}
    <summary>{"My product is already live somewhere else. Can I use Egbe?"}</summary>{"\n    "}
    <p>{"Yes. Your product stays where it runs today. Your agent uses Egbe for everything around it: research, campaign pages, ads, email outreach and analytics."}</p>{"\n"}
</details>{"\n"}
<details>{"\n    "}
    <summary>{"How much does a first test cost?"}</summary>{"\n    "}
    <p>{"You set the budget. Your agent proposes a small test and you approve it. You pay the price of the ads or data plus 15%, and your first business starts with a $10 credit."}</p>{"\n"}
</details>{"\n"}
<details>{"\n    "}
    <summary>{"Will my agent spend money or publish anything without asking?"}</summary>{"\n    "}
    <p>{"No. Connecting Egbe doesn’t authorize spending, publishing, sending email or launching ads. Your agent works within the scope and budget you approve."}</p>{"\n"}
</details>{"\n"}
<details>{"\n    "}
    <summary>{"Does Egbe guarantee customers?"}</summary>{"\n    "}
    <p>{"No. Egbe gives your agent tested playbooks and working channels, and shows what each test brought. What to test next is your call."}</p>{"\n"}
</details>{"\n"}
<details>{"\n    "}
    <summary>{"Which AI agents work with Egbe?"}</summary>{"\n    "}
    <p>{"Any agent you already use. There are step-by-step guides for Claude (in the browser, the desktop app, Claude Code or Cowork), Codex, OpenCode, Hermes, OpenClaw, Devin and Gemini CLI, and one set of instructions for any other agent. Your agent runs on your own subscription with its provider; Egbe adds the playbooks, ad accounts and tools."}</p>{"\n"}
</details>{"\n"}
<details id={"no-agent"}>{"\n    "}
    <summary>{"I don’t have an AI agent yet. Where do I start?"}</summary>{"\n    "}
    <p>{"Start at "}<a href={"https://claude.ai"} target={"_blank"} rel={"noopener"}>{"claude.ai"}</a>{". In Claude’s connector settings, add "}<code>{"https://egbe.dev/mcp"}</code>{" as a custom connector. Sign in to Egbe, approve the connection and start a new Claude conversation. Ask Claude to set up Egbe."}</p>{"\n"}
    <p>{"If you use the Cowork desktop app, open your business in Egbe Dashboard and choose "}<strong>{"Connect your agent"}</strong>{", then the "}<strong>{"Claude Cowork"}</strong>{" tab. Select "}<strong>{"Add connector in Claude"}</strong>{" and approve it in Claude. Back in Dashboard, "}<strong>{"Start setup in Cowork"}</strong>{" opens the Claude desktop app with your setup message. "}<a href={"https://docs.egbe.ai/agents/claude-cowork/"}>{"Claude connection guide"}</a>{"."}</p>{"\n"}
</details>{"\n"}
<details>{"\n    "}
    <summary>{"How do I connect my agent?"}</summary>{"\n    "}
    <p>{"Choose "}<a href={"#top"} data-install-open={""}>{"Connect your agent"}</a>{", pick your agent and paste the copied message into it. Follow its sign-in instructions. Browser sign-in can create your Egbe account. For details by agent, see "}<a href={"https://docs.egbe.ai/start/connect-agent/"} target={"_blank"} rel={"noopener"}>{"how to connect"}</a>{"."}</p>{"\n"}
</details>{"\n"}
<details>{"\n    "}
    <summary>{"Do I need to be a marketer?"}</summary>{"\n    "}
    <p>{"No. You talk to your agent in plain language. Egbe’s playbooks cover the marketing steps (research, landing pages, ad setup, tracking), and your agent tells you what it did and why."}</p>{"\n"}
</details>{"\n"}
<details>{"\n    "}
    <summary>{"Does Egbe keep working when my agent is off?"}</summary>{"\n    "}
    <p>{"Campaigns you approved keep running and your pages stay online. New work, such as research, new campaigns or changes, happens when your agent runs. If your agent supports scheduled tasks, it can check in on its own."}</p>{"\n"}
</details>{"\n            "}
            </div>{"\n        "}
        </div>{"\n    "}
    </section>{"\n\n    "}

    {/* Closing */}{"\n    "}
    <section className={"closing panel"}>{"\n        "}
        <div className={"wrap"}>{"\n            "}
            <h2><span className={"dim blk"}>{"Hand over one step"}</span><span className={"blk"}>{"or the whole cycle."}</span></h2>{"\n            "}
            <p className={"closing-sub"}>{"Connect Egbe to your agent and ask it where your next customers are."}</p>{"\n            "}
            <StartActions place="closing" />
            <p className={"works"}>{"Works with any AI agent, like "}<b>{"Claude Code"}</b>{", "}<b>{"Codex"}</b>{", "}<b>{"OpenCode"}</b>{", "}<b>{"Hermes"}</b>{", "}<b>{"OpenClaw"}</b>{" and "}<b>{"Devin"}</b></p>{"\n        "}
        </div>{"\n    "}
    </section>{"\n    "}
</main>
  );
}

// The free growth scan, for visitors not yet sure Egbe is for them. public/landing.js decides when it shows.
export function ScanCard() {
  return (
    <aside className="scan-card" id="scan-card" aria-labelledby="scan-card-title" hidden>
      <div className="scan-card-h">
        <p className="scan-card-title" id="scan-card-title">Not sure how Egbe can help?</p>
        <button type="button" className="install-close" aria-label="Close" data-umami-event="scan_card_close">×</button>
      </div>
      <p>See what’s holding your product page back and how to find your next customers.</p>
      <a href="https://scan.egbe.ai/?utm_source=egbe.ai&utm_medium=referral&utm_campaign=home_scan_card" className="btn btn-accent" target="_blank" rel="noopener" data-scan-link="" data-umami-event="scan_card_open">Get a free growth scan</a>
      <p className="scan-card-note">Built on Egbe playbooks. About two minutes.</p>
    </aside>
  );
}
