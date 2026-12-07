<script>
	import { resolve } from '$app/paths';
	import { site, programme, channels } from '#lib/config.js';
	import { fellows } from '#lib/fellows.js';
	import { posts } from '#lib/posts.js';

	const latest = posts.slice(0, 3);
	const chan = (id) => channels.find((c) => c.id === id)?.name ?? id;

	const activities = [
		{ icon: '📘', title: 'Tutorials', text: 'Turning an in-house research package into something others can learn and reuse.' },
		{ icon: '🎬', title: 'Video series', text: 'Short videos on good research software practices.' },
		{ icon: '🎤', title: 'Seminars', text: 'Inviting speakers for interactive sessions on sustainable research software.' },
		{ icon: '🛠', title: 'Hackathons', text: 'Making research code more reusable, and swapping ideas while doing it.' },
		{ icon: '🤝', title: 'Communities', text: 'Starting discipline-specific groups to share know-how on digital tools.' },
		{ icon: '💚', title: 'Recognition', text: 'Raising the visibility, appreciation and wellbeing of researchers who write code.' }
	];
</script>

<svelte:head>
	<title>{site.name} · eScience Center Fellowship {programme.round}</title>
	<meta name="description" content={site.tagline} />
</svelte:head>

<div class="landing">
	<!-- Hero 1 -->
	<section class="hero">
		<div class="dots" aria-hidden="true"></div>
		<div class="inner">
			<div class="eyebrow">Netherlands eScience Center · Fellowship Programme {programme.round}</div>
			<h1>Championing open &amp; sustainable <span>research software</span></h1>
			<p class="lead">
				{programme.fellows} {programme.callName} from across Dutch academia, each spending
				{programme.months} months making research code more visible, reusable and valued in their institute or field.
			</p>
			<div class="ctas">
				<a class="btn primary" href={resolve('/updates')}>See the latest updates →</a>
				<a class="btn ghost" href={resolve('/fellows')}>Meet the fellows</a>
			</div>
		</div>
	</section>

	<!-- Stats band -->
	<section class="stats">
		<div><strong>{programme.fellows}</strong><span>fellows this round</span></div>
		<div><strong>{programme.months}</strong><span>months per fellowship</span></div>
		<div><strong>{programme.cohorts.length}</strong><span>cohorts since {programme.since}</span></div>
		<div><strong>1</strong><span>community of research-code champions</span></div>
	</section>

	<!-- Hero 2: what it is -->
	<section class="split">
		<div>
			<div class="kicker">The programme</div>
			<h2>Ambassadors for research software</h2>
			<p>
				The eScience Center Fellowship supports people working in Dutch research who want to promote or improve the
				use of open and sustainable research software where they work. Fellows act as ambassadors for using and
				reusing research software.
			</p>
			<p>
				“Research software” is meant broadly: any script, package, tool, library or programme written for research.
				You don't have to be an expert programmer — what counts is the drive to make research code matter.
			</p>
			<p class="fine">
				The {programme.round} round is funded by {programme.funder} as part of the {programme.funderProgramme}.
				<a href={programme.url} target="_blank" rel="noopener">Official programme page ↗</a>
			</p>
		</div>
		<div class="card-code" aria-hidden="true">
			<div class="bar"><i></i><i></i><i></i></div>
			<pre><code><span class="c"># every fellowship, roughly</span>
<span class="k">for</span> idea <span class="k">in</span> fellow.ideas:
    share(idea, openly=<span class="v">True</span>)
    reuse += community.adopt(idea)

<span class="k">assert</span> research_code.is_valued()</code></pre>
		</div>
	</section>

	<!-- What fellows do -->
	<section class="block">
		<div class="kicker">What fellows do</div>
		<h2>A year to make research code count</h2>
		<p class="sub">Each fellow designs their own activities. Some examples from the programme:</p>
		<div class="grid">
			{#each activities as a (a.title)}
				<div class="act">
					<div class="ico">{a.icon}</div>
					<strong>{a.title}</strong>
					<p>{a.text}</p>
				</div>
			{/each}
		</div>
		<p class="fine center">Outcomes are shared openly, in line with Open Science principles.</p>
	</section>

	<!-- Meet the fellows -->
	<section class="block tinted">
		<div class="row-head">
			<div>
				<div class="kicker">The cohort</div>
				<h2>Meet the fellows</h2>
			</div>
			<a href={resolve('/fellows')}>All fellows →</a>
		</div>
		<div class="people">
			{#each fellows.slice(0, 8) as f (f.github)}
				<a class="person" href={resolve('/fellows/[github]', { github: f.github })}>
					<img src="https://github.com/{f.github}.png?size=120" alt="" />
					<strong>{f.name}</strong>
					<span class="gh">@{f.github}</span>
					{#if f.project}<span class="proj">{f.project}</span>{/if}
				</a>
			{/each}
			<a class="person add" href={resolve('/fellows')}>
				<div class="plus">+</div>
				<strong>Are you a fellow?</strong>
				<span class="proj">Create your page</span>
			</a>
		</div>
	</section>

	<!-- Latest -->
	<section class="block">
		<div class="row-head">
			<div>
				<div class="kicker">Hub</div>
				<h2>Latest updates</h2>
			</div>
			<a href={resolve('/updates')}>All updates →</a>
		</div>
		<div class="latest">
			{#each latest as p (p.slug)}
				<a class="post" href={resolve('/p/[slug]', { slug: p.slug })}>
					<span class="chan">#{chan(p.channel)}</span>
					<strong>{p.title}</strong>
					<span class="by">{p.author} · {p.date}</span>
				</a>
			{/each}
		</div>
	</section>

	<footer>
		<p>
			<strong>{site.name}</strong> is a community space run by the fellows to keep each other up to date. It is not an
			official eScience Center website — for official information see the
			<a href={programme.url} target="_blank" rel="noopener">Fellowship Programme page</a>.
		</p>
	</footer>
</div>

<style>
	.landing { --teal: #1f6f78; --deep: #10343a; }
	section { padding: 56px clamp(20px, 5vw, 64px); }
	h2 { font-size: clamp(24px, 3vw, 32px); margin: 4px 0 12px; line-height: 1.2; }
	.kicker { font-size: 12px; font-weight: 800; letter-spacing: 0.08em; text-transform: uppercase; color: var(--teal); }
	.fine { font-size: 13px; color: var(--muted); }
	.center { text-align: center; }

	/* Hero */
	.hero {
		position: relative; overflow: hidden; color: #fff;
		background: radial-gradient(1200px 500px at 85% -10%, #2a8f99 0%, transparent 60%), linear-gradient(135deg, var(--deep), var(--teal));
		padding-top: 88px; padding-bottom: 88px;
	}
	.dots {
		position: absolute; inset: 0; opacity: 0.18;
		background-image: radial-gradient(#fff 1.2px, transparent 1.2px); background-size: 22px 22px;
		mask-image: linear-gradient(90deg, transparent 30%, #000);
	}
	.inner { position: relative; max-width: 780px; }
	.eyebrow {
		display: inline-block; font-size: 13px; font-weight: 600; padding: 4px 12px; border-radius: 20px;
		background: #ffffff1f; border: 1px solid #ffffff33;
	}
	h1 { font-size: clamp(34px, 5vw, 56px); line-height: 1.08; margin: 18px 0 16px; letter-spacing: -0.02em; }
	h1 span { color: var(--accent); }
	.lead { font-size: clamp(16px, 1.6vw, 19px); line-height: 1.6; color: #e3f1f2; max-width: 640px; margin: 0; }
	.ctas { display: flex; gap: 12px; flex-wrap: wrap; margin-top: 28px; }
	.btn { padding: 12px 20px; border-radius: 8px; font-weight: 700; font-size: 15px; }
	.btn:hover { text-decoration: none; filter: brightness(1.06); }
	.btn.primary { background: var(--accent); color: #2a2100; }
	.btn.ghost { color: #fff; border: 1px solid #ffffff66; }

	/* Stats */
	.stats {
		display: grid; grid-template-columns: repeat(4, 1fr); gap: 0; padding-top: 0; padding-bottom: 0;
		border-bottom: 1px solid var(--line);
	}
	.stats div { padding: 26px 12px; text-align: center; border-right: 1px solid var(--line); }
	.stats div:last-child { border-right: 0; }
	.stats strong { display: block; font-size: 34px; color: var(--teal); line-height: 1; }
	.stats span { font-size: 13px; color: var(--muted); }

	/* Split */
	.split { display: grid; grid-template-columns: 1.2fr 1fr; gap: 48px; align-items: center; }
	.split p { line-height: 1.7; }
	.card-code { background: #0f1f22; border-radius: 12px; box-shadow: 0 20px 40px #0003; overflow: hidden; }
	.bar { display: flex; gap: 6px; padding: 10px 12px; background: #162b2f; }
	.bar i { width: 10px; height: 10px; border-radius: 50%; background: #ffffff33; }
	.card-code pre { margin: 0; border: 0; background: none; color: #cfe3e5; padding: 18px 20px; font-size: 14px; line-height: 1.7; }
	.c { color: #6f9499; } .k { color: var(--accent); } .v { color: #7fd1b9; }

	/* Activities */
	.block .sub { color: var(--muted); margin: 0 0 22px; }
	.grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 16px; }
	.act { border: 1px solid var(--line); border-radius: 12px; padding: 18px; background: var(--bg); }
	.act:hover { border-color: var(--teal); }
	.ico { font-size: 26px; margin-bottom: 6px; }
	.act p { margin: 4px 0 0; color: var(--muted); font-size: 14px; line-height: 1.55; }

	/* People */
	.tinted { background: var(--hover); border-top: 1px solid var(--line); border-bottom: 1px solid var(--line); }
	.row-head { display: flex; justify-content: space-between; align-items: flex-end; gap: 12px; margin-bottom: 18px; }
	.people { display: grid; grid-template-columns: repeat(auto-fill, minmax(180px, 1fr)); gap: 16px; }
	.person {
		display: flex; flex-direction: column; align-items: center; text-align: center; gap: 2px;
		background: var(--bg); border: 1px solid var(--line); border-radius: 12px; padding: 20px 14px; color: var(--fg);
	}
	.person:hover { text-decoration: none; border-color: var(--teal); }
	.person img { width: 76px; height: 76px; border-radius: 50%; margin-bottom: 8px; object-fit: cover; }
	.gh { color: #2e7d32; font-weight: 800; font-size: 13px; }
	.proj { font-size: 13px; color: var(--muted); margin-top: 4px; }
	.add { border-style: dashed; justify-content: center; }
	.plus { width: 76px; height: 76px; border-radius: 50%; border: 2px dashed var(--line); display: grid; place-items: center; font-size: 30px; color: var(--muted); margin-bottom: 8px; }

	/* Latest */
	.latest { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 16px; }
	.post { display: flex; flex-direction: column; gap: 4px; border: 1px solid var(--line); border-radius: 12px; padding: 16px; color: var(--fg); }
	.post:hover { text-decoration: none; border-color: var(--teal); }
	.chan { font-size: 12px; color: var(--teal); font-weight: 700; }
	.by { font-size: 13px; color: var(--muted); }

	footer { padding: 28px clamp(20px, 5vw, 64px) 40px; border-top: 1px solid var(--line); color: var(--muted); font-size: 13px; }
	footer p { max-width: 720px; margin: 0; }

	@media (max-width: 900px) {
		.split { grid-template-columns: 1fr; }
		.stats { grid-template-columns: repeat(2, 1fr); }
		.stats div:nth-child(2) { border-right: 0; }
		.stats div:nth-child(-n + 2) { border-bottom: 1px solid var(--line); }
	}
	@media (prefers-color-scheme: dark) {
		.kicker, .stats strong, .chan { color: #5fc3cc; }
	}
</style>
