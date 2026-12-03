import { researchMetadata } from './projects.mjs';
const asset = '../../assets/vla/';
const escape = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const figure = (file, alt, caption, cls = '') => `<figure class="research-figure ${cls}"><a href="${asset}${file}"><img src="${asset}${file}" alt="${alt}" loading="lazy"></a><figcaption>${caption}</figcaption></figure>`;
const chartFigure = (file, alt, caption) => `<figure class="research-figure vla-chart"><div class="vla-chart-scroll" tabindex="0" role="region" aria-label="${escape(alt)}; scroll horizontally to read the chart"><a href="${asset}${file}"><img src="${asset}${file}" alt="${alt}" loading="lazy"></a></div><figcaption>${caption}</figcaption></figure>`;

// Each bottle case is one successful, multi-camera recording. Prompts are the
// exact instruction strings used for that recording. Entries are added only
// after the media review confirms the colour, prompt and transfer window.
const bottleCases = [
 {prompt:'Put the dark blue bottle into the basket.',note:'The dark blue bottle ends inside the basket; colored blocks remain on the table.',views:[{label:'Third view',video:'case-0036-third-view.mp4',poster:'case-0036-third-view-poster.jpg'},{label:'Left eye',video:'case-0036-left-eye.mp4',poster:'case-0036-left-eye-poster.jpg'}]},
 {prompt:'Put the white bottle into the basket.',note:'The white bottle is released inside the basket with blocks and a blue bottle on the table.',views:[{label:'Third view',video:'case-0039-third-view.mp4',poster:'case-0039-third-view-poster.jpg'},{label:'Left eye',video:'case-0039-left-eye.mp4',poster:'case-0039-left-eye-poster.jpg'}]},
 {prompt:'Put the white bottle into the basket.',note:'The white bottle ends inside the basket; three containers remain in the scene.',views:[{label:'Third view',video:'case-0045-third-view.mp4',poster:'case-0045-third-view-poster.jpg'},{label:'Left eye',video:'case-0045-left-eye.mp4',poster:'case-0045-left-eye-poster.jpg'}]},
 {prompt:'Put the red bottle into the basket.',note:'The red can is released inside the basket while two blue containers remain on the table.',views:[{label:'Third view',video:'case-0046-third-view.mp4',poster:'case-0046-third-view-poster.jpg'},{label:'Left eye',video:'case-0046-left-eye.mp4',poster:'case-0046-left-eye-poster.jpg'}]}
];

function caseCard(item) {
 const views = item.views.map(view => `<figure class="vla-view"><video controls playsinline preload="none" poster="${asset}${view.poster}" aria-label="${escape(view.label)}"><source src="${asset}${view.video}" type="video/mp4">Your browser does not support embedded video. <a href="${asset}${view.video}">Download ${escape(view.label.toLowerCase())}</a>.</video><figcaption>${escape(view.label)}</figcaption></figure>`).join('');
 return `<div class="vla-case"><p class="vla-prompt"><span>Instruction</span> “${escape(item.prompt)}”</p><div class="vla-view-grid">${views}</div><p class="table-note">${escape(item.note)}</p></div>`;
}

// Media slots. To publish a confirmed clip, add one entry here:
//   {video:'file.mp4', poster:'file-poster.jpg', caption:'What the clip shows.'}
// The video and poster must then be registered in scripts/media-sizes.json.
// An empty list renders nothing: no heading, link or unfinished content.
const teleopCaptureClips = [];
const blockHardwareClips = [];

function clipSlot(clips) {
 if (!clips.length) return '';
 return clips.map(clip => `<figure class="research-figure"><video controls playsinline preload="none" poster="${asset}${escape(clip.poster)}" aria-label="${escape(clip.caption)}"><source src="${asset}${escape(clip.video)}" type="video/mp4">Your browser does not support embedded video. <a href="${asset}${escape(clip.video)}">Download video</a>.</video><figcaption>${escape(clip.caption)}</figcaption></figure>`).join('');
}

function gallery() {
 if (!bottleCases.length) return '';
 return `<section id="demo"><h2>Bottle cases across cameras</h2><p>Each case is one recording from a deployment session, shown from more than one camera view. A case is included when the target object is released and remains inside the basket at the end of the clip.</p><div class="vla-gallery"><div class="vla-gallery-track" tabindex="0" role="region" aria-label="Bottle-handover cases from multiple camera views; scroll horizontally to browse">${bottleCases.map(caseCard).join('')}</div><p class="table-note">Drag the scrollbar below the cases, swipe, or use the arrow keys to browse. Each card names the target color with the fixed task instruction; per-recording prompt logs were not retained, so the cases illustrate qualitative capability rather than scored trials. All recordings are played at their original speed.</p></div></section>`;
}

export function vlaBody(project) {
 const demoLink = bottleCases.length ? ' &nbsp;/&nbsp; <a href="#demo">Demo</a>' : '';
 return `<nav class="back-link"><a href="../../#current-work">← Back to Current Work</a> &nbsp;/&nbsp; <a href="../../files/yihuan-huang-cv.pdf">CV</a></nav>
<article class="project-detail vla-detail">
<header><h1>${project.title}</h1>
${researchMetadata(project)}
<p><a href="#overview">Overview</a>${demoLink} &nbsp;/&nbsp; <a href="#block">Block pick-and-place</a> &nbsp;/&nbsp; <a href="#bottle">Bottle handover</a> &nbsp;/&nbsp; <a href="#deployment">Deployment</a> &nbsp;/&nbsp; <a href="#results">Results</a></p></header>
<p class="project-abstract">I worked on the data, training, evaluation, and deployment path for π0.5 vision-language-action policies on a laboratory dual-arm humanoid. The work covers two tasks: language-conditioned block pick-and-place, fine-tuned with LoRA, and a two-arm bottle handover task, fine-tuned with full-parameter updates. Across both, I focused on the interface between collected demonstrations and a policy that runs on the robot: action and state contracts, offline baselines, gripper timing, and a two-host deployment loop.</p>
<p><strong>My contributions:</strong> <a href="#block">data interface and LoRA fine-tuning</a> · <a href="#bottle">full-parameter fine-tuning and grasp-timing diagnosis</a> · <a href="#deployment">deployment engineering</a></p>

<section id="overview"><h2>Overview</h2>
<p>Both tasks use the same laboratory humanoid and the same π0.5 base policy, but they are separate datasets, training runs, and validation protocols. The two 18,000-update runs below are not the same run and their numbers are not interchangeable.</p>
<table class="result-table"><caption>Two tasks at a glance</caption><thead><tr><th scope="col">Task</th><th scope="col">Data</th><th scope="col">Training</th><th scope="col">Evaluation</th></tr></thead><tbody>
<tr><th scope="row">Block pick-and-place</th><td>80 demonstrations · 36,603 frames · 24 English instructions · 32 left-arm, 32 right-arm, 16 bimanual</td><td>LoRA fine-tuning · 18,000 updates</td><td>Fixed 16-episode validation split · offline action error</td></tr>
<tr><th scope="row">Bottle handover</th><td>60 demonstrations · 43,661 frames · four placement conditions · two instructions that differ only in target color</td><td>Full-parameter fine-tuning · ≈3.35 B parameters · 18,000 updates</td><td>Fixed 102-anchor protocol from 12 validation episodes · offline action error</td></tr>
</tbody></table>
<p class="table-note">Both evaluations measure command-fitting error on recorded observations. Neither is a hardware success rate.</p>
</section>

${gallery()}

<section id="block"><h2>1. Block pick-and-place: making a new dataset trainable</h2>
<p>The first task asks the robot to pick the block of the color named in the instruction and place it into a box. I worked within the teleoperation capture workflow that records four camera streams, joint feedback, and commanded joint targets into a LeRobot v2.1 dataset. The formal set contains <strong>80 demonstrations and 36,603 frames</strong> across <strong>24 English instructions</strong>, split into 32 left-arm, 32 right-arm, and 16 bimanual episodes.</p>
${clipSlot(teleopCaptureClips)}
<p>Two interface decisions shaped the rest of the work. First, I defined the mapping between the <strong>18-dimensional</strong> training state and action, the wider inference protocol, and the <strong>21-motor</strong> hardware command, including how the two gripper slots merge into one value. Second, in response to stale joint feedback during collection, I produced a versioned <strong>estimated-state copy</strong> for training and offline validation under an explicit left/right symmetry assumption, while keeping actions, video, and language unchanged. This is estimated data, not restored hardware measurement, and the page labels results accordingly.</p>
<h3>Training and the 5,000-update control</h3>
<p>I fine-tuned π0.5 with LoRA on this dataset. After the first 5,000 updates, I introduced a reproducible sampler state so that resumed training continues from a recorded position rather than rebuilding the order from a fixed seed. I then treated the 5,000-update model as a matched control and continued to 18,000 updates.</p>
${chartFigure('block-validation.svg','Offline joint and gripper command error across training stages for the block task.','Offline command error of the LoRA policy on a fixed 16-episode validation split. (a) Joint RMSE over 16 arm and head dimensions; points are means over three fixed inference-noise draws and whiskers are episode-clustered bootstrap 95% intervals. (b) Gripper RMSE in legacy gripper coordinates. The 5,000-update model is the matched control. Proprioceptive states in this dataset are partly estimated; these are command-fitting errors, not hardware success rates.')}
<p>Joint error fell from <strong>0.0654 rad at 5,000 updates to 0.0562 rad at 18,000 updates (−14.1%)</strong>. The paired 95% interval excludes zero, and all 16 validation episodes improved. Gripper error did not follow the same trend: it stayed near <strong>17.3 mm</strong> and improved in only 9 of 16 episodes. Arm fitting and grasp timing therefore had to be judged separately.</p>
<h3>Training-throughput diagnosis</h3>
<p>While preparing three-GPU training, I found that the default sharding mesh selected a scan axis that gathered the full weight stack every iteration. Excluding that axis from the shardable candidates reduced a full-model forward/backward diagnostic from <strong>22.5 s to 1.7 s</strong> (about 13×), with a 0.12% loss difference. This was a diagnostic without optimizer updates; it is not a 13× end-to-end training speed-up.</p>
${clipSlot(blockHardwareClips)}
</section>

<section id="bottle"><h2>2. Bottle handover: full-parameter fine-tuning and grasp timing</h2>
<p>The second task asks the robot to place a bottle into a basket. It includes a direct right-arm placement and a left-to-right cross-arm handover, with two language instructions that differ only in the target color. I fine-tuned the full π0.5 model (≈3.35 B parameters) on <strong>60 demonstrations and 43,661 frames</strong>, using 48 training episodes and a 12-episode validation split.</p>
<p>On a fixed <strong>102-anchor</strong> offline protocol, arm-command RMSE fell from <strong>0.177 rad at the base model to 0.049 rad after 18,000 updates</strong> (about −72%). The same run reduced right-gripper command error from <strong>41.7 mm to 19.7 mm</strong> and left-gripper error from <strong>21.6 mm to 16.9 mm</strong> in legacy gripper coordinates.</p>
${chartFigure('bottle-validation.svg','Offline arm and gripper command error across training for the bottle task.','Offline action error of the full-parameter policy on the fixed 102-anchor protocol (12 validation episodes, 10 denoising steps, seed 42). (a) Macro-averaged RMSE over 14 arm joints. (b) Gripper RMSE in legacy gripper coordinates. Dashed lines mark 7,500 and 15,000 updates; they are not per-metric optima. Command-fitting error, not task success.')}
<h3>Where the error lives</h3>
<p>Gripper error is concentrated at grasp and release transitions: hold-state error stays below <strong>1 mm</strong>, while transition anchors dominate the summed squared gripper error. I therefore treated grasp timing as a separate engineering problem rather than more of the same training.</p>
<p>I evaluated correction strategies as <strong>controlled single-variable continuations</strong>: event-weighted sampling, a learned gripper branch, relative gripper targets, loss reweighting, and replay with arm-teacher targets. I also implemented a <strong>discrete gripper interface</strong> that reuses the same weights and changes only the output interface. On the same offline anchors, its right-gripper first-five-step error was <strong>12.7 mm</strong> versus <strong>10.7 mm</strong> for the continuous gripper-focused continuation: a deliberate trade-off between interface simplicity and continuous command accuracy, not a hardware improvement claim.</p>
${chartFigure('gripper-candidates.svg','Right-gripper first-five-step offline error for five deployment candidates.','Right-gripper error over the first five predicted steps for five policies compared on the same 102 offline anchors. Each point is one inference-noise seed, not an independent training run; horizontal bars are means. Lower offline error indicates closer command fitting and does not establish higher grasp success on hardware. The discrete-interface variant reuses the same policy weights and changes only the output interface.')}
</section>

<section id="deployment"><h2>Deployment</h2>
<p>Deployment uses a two-host loop. A GPU workstation serves action chunks; an industrial PC assembles camera and proprioceptive observations and publishes joint commands at <strong>30 Hz</strong>. The bottle deployment passes the <strong>18-dimensional model action through a 23-dimensional output adapter</strong>; the block task additionally resolves that protocol to <strong>21 motor commands</strong>. The bridge uses <strong>30-step chunks</strong>, <strong>five-step replanning</strong>, and a <strong>five-step hand-over blend</strong>, and keeps the policy disabled until it is explicitly enabled. When a new chunk is late, it holds the measured position rather than blocking the control loop.</p>
<p>I verified the path with a CPU action-transform oracle, <strong>43 unit tests</strong> for the discrete gripper variant, <strong>24–25 runtime unit tests</strong>, a static safety audit, and cross-machine smoke tests.</p>
<h3>Hardware observations</h3>
<p>In retained third-person recordings, the deployed policy selected a red can while two blue containers were present and completed placements with three containers and table clutter. These observations are qualitative: clip-level prompts and checkpoints were not recorded, so they illustrate capability rather than a success rate.</p>
</section>

<section id="results"><h2>Results and scope</h2>
<ul>
<li><strong>A trainable interface on a laboratory platform.</strong> A teleoperation pipeline, an 18-D state/action contract, and a matching deployment mapping connect demonstrations to motor commands on a dual-arm humanoid.</li>
<li><strong>Two fine-tuning studies with offline baselines.</strong> The block task reduced joint command error by 14.1% from a matched 5,000-update model; the bottle task reduced arm command error by about 72% from the π0.5 base model.</li>
<li><strong>Grasp timing judged separately.</strong> Gripper error plateaued in the block task, and in the bottle task it concentrated at grasp transitions; the bottle study therefore tested controlled grasp-timing alternatives and a discrete gripper interface.</li>
<li><strong>A deployed loop.</strong> A two-host 30 Hz path with explicit enable, chunk hand-over, and unit and smoke-test coverage ran during evaluation sessions.</li>
</ul>
<p class="table-note">Fixed offline validation protocols · qualitative hardware recordings. Quantitative values are command-fitting errors on fixed validation splits used during development, not hardware success rates; gripper values use legacy gripper coordinates, and part of the block-task proprioceptive state is estimated.</p>
</section>

<section id="resources"><h2>Context</h2>
<p><a href="../../files/yihuan-huang-cv.pdf">CV</a> &nbsp;/&nbsp; <a href="#demo">Deployment recordings</a></p>
<p>Built on π0.5 (Physical Intelligence) and the laboratory’s existing robot platform, using the publicly released π0.5 base weights. My work covers the data interface, fine-tuning, offline evaluation, grasp-timing diagnosis, and deployment engineering described above.</p>
</section>
</article>`;
}
