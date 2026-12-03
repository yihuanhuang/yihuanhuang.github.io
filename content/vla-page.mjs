import { researchMetadata } from './projects.mjs';
const asset = '../../assets/vla/';
const escape = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const figure = (file, alt, caption, cls = '') => `<figure class="research-figure ${cls}"><a href="${asset}${file}"><img src="${asset}${file}" alt="${alt}" loading="lazy"></a><figcaption>${caption}</figcaption></figure>`;
const chartFigure = (file, alt, caption) => `<figure class="research-figure vla-chart"><div class="vla-chart-scroll" tabindex="0" role="region" aria-label="${escape(alt)}; scroll horizontally to read the chart"><a href="${asset}${file}"><img src="${asset}${file}" alt="${alt}" loading="lazy"></a></div><figcaption>${caption}</figcaption></figure>`;

// Each bottle case is one successful, multi-camera recording. Prompts are
// user-supplied task labels matched to the recorded object colors. Entries are
// added only after the media review confirms the color and transfer window.
const bottleCases = [
 {prompt:'Put the dark blue bottle into the basket.',video:'case-0036-composite.mp4',poster:'case-0036-composite-poster.jpg'},
 {prompt:'Put the white bottle into the basket.',video:'case-0039-composite.mp4',poster:'case-0039-composite-poster.jpg'},
 {prompt:'Put the white bottle into the basket.',video:'case-0045-composite.mp4',poster:'case-0045-composite-poster.jpg'},
 {prompt:'Put the red bottle into the basket.',video:'case-0046-composite.mp4',poster:'case-0046-composite-poster.jpg'}
];

function caseCard(item) {
 return `<div class="vla-case"><p class="vla-prompt"><span>Task instruction</span> “${escape(item.prompt)}”</p><figure class="vla-view"><video controls playsinline preload="none" poster="${asset}${escape(item.poster)}" aria-label="${escape(item.prompt)}"><source src="${asset}${escape(item.video)}" type="video/mp4">Your browser does not support embedded video. <a href="${asset}${escape(item.video)}">Download video</a>.</video></figure></div>`;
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
 return `<section id="demo"><h2>Bottle cases across cameras</h2><p>Each case is one recording from a deployment session, shown as a composite of the third-person view with the left-eye and wrist cameras. Each card carries the task instruction used to request the target color.</p><div class="vla-gallery"><div class="vla-gallery-track" tabindex="0" role="region" aria-label="Bottle-handover cases from multiple camera views; scroll horizontally to browse">${bottleCases.map(caseCard).join('')}</div><p class="table-note">Drag the scrollbar below the cases, swipe, or use the arrow keys to browse. Per-recording prompt logs were not retained, so the cases illustrate qualitative capability rather than scored trials. All recordings are played at their original speed.</p></div></section>`;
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
${chartFigure('fig03-expanded-validation.png','Two-panel line plot from 5,000 to 18,000 updates: joint RMSE falls from about 0.065 to 0.056 rad, while gripper RMSE stays near 17 to 18 mm.','Offline command error of the LoRA policy from 5,000 to 18,000 updates on a fixed 16-episode validation split (20 observations per episode, three fixed inference-noise draws). (a) RMSE over the 16 arm and head dimensions. (b) Gripper RMSE in legacy gripper coordinates. Whiskers are episode-clustered bootstrap 95% intervals; the dashed orange line is a repeated-current-state baseline. Proprioceptive state in this dataset is partly estimated. These are command-fitting errors, not hardware success rates.')}
<p>Joint error fell from <strong>0.0654 rad at 5,000 updates to 0.0562 rad at 18,000 updates (−14.1%)</strong>. The paired 95% interval excludes zero, and all 16 validation episodes improved. Gripper error did not follow the same trend: it stayed near <strong>17.3 mm</strong> and improved in only 9 of 16 episodes. Arm fitting and grasp timing therefore had to be judged separately.</p>
<h3>Training-throughput diagnosis</h3>
<p>While preparing three-GPU training, I found that the default sharding mesh selected a scan axis that gathered the full weight stack every iteration. Excluding that axis from the shardable candidates reduced a full-model forward/backward diagnostic from <strong>22.5 s to 1.7 s</strong> (about 13×), with a 0.12% loss difference. This was a diagnostic without optimizer updates; it is not a 13× end-to-end training speed-up.</p>
${clipSlot(blockHardwareClips)}
</section>

<section id="bottle"><h2>2. Bottle handover: full-parameter fine-tuning and grasp timing</h2>
<p>The second task asks the robot to place a bottle into a basket. It includes a direct right-arm placement and a left-to-right cross-arm handover, with two language instructions that differ only in the target color. I fine-tuned the full π0.5 model (≈3.35 B parameters) on <strong>60 demonstrations and 43,661 frames</strong>, using 48 training episodes and a 12-episode validation split.</p>
<p>On a fixed <strong>102-anchor</strong> offline protocol, arm-command RMSE fell from <strong>0.177 rad at the base model to 0.049 rad after 18,000 updates</strong> (about −72%). The same run reduced right-gripper command error from <strong>41.7 mm to 19.7 mm</strong> and left-gripper error from <strong>21.6 mm to 16.9 mm</strong> in legacy gripper coordinates.</p>
${chartFigure('fig-training-rmse-18000.png','Three-panel training curve: 14-joint RMSE falls from 0.177 to 0.049 rad; the right gripper falls from 41.7 to 19.7 mm; gripper-transition error stays high throughout.','Offline command error of the full-parameter π0.5 policy from the base model to 18,000 updates, on a fixed 102-anchor protocol (12 validation episodes, 10 denoising steps, seed 42). (a) Left-arm, right-arm and 14-joint macro RMSE. (b) Left and right gripper RMSE in legacy gripper coordinates. (c) RMSE at gripper-state transitions, grouped by the dataset’s historical <code>open</code> and <code>close</code> event labels; these labels follow the numeric transition direction and are not physical opening directions. The vertical line marks the 15,000-update composite best; the grey horizontal references (0.07 rad, 3.84 mm) are annotations from the original report, not pass/fail thresholds. Command-fitting error, not task success.')}
<h3>Where the error lives</h3>
<p>Gripper error is concentrated at grasp and release transitions: hold-state error stays below <strong>1 mm</strong>, while transition anchors dominate the summed squared gripper error. I therefore treated grasp timing as a separate engineering problem rather than more of the same training.</p>
<p>I evaluated correction strategies as <strong>controlled single-variable continuations</strong>: event-weighted sampling, a learned gripper branch, relative gripper targets, loss reweighting, and replay with arm-teacher targets. I also implemented a <strong>discrete gripper interface</strong> that reuses the same weights and changes only the output interface. On the same offline anchors, its right-gripper first-five-step error was <strong>12.7 mm</strong> versus <strong>10.7 mm</strong> for the continuous gripper-focused continuation: a deliberate trade-off between interface simplicity and continuous command accuracy, not a hardware improvement claim.</p>
${chartFigure('fig-gripper-comparison.png','Dot plot of right-gripper first-five-step RMSE for five variants, ranging from about 10 to 25 mm, with the baseline 15,000-update checkpoint highest.','Offline right-gripper error over the first five predicted steps for five policy variants on the same fixed 102 anchors. Each marker is one inference-noise seed and the vertical tick is the seed mean. The y-axis labels are run names from the original report; from top to bottom they denote the baseline 15,000-update checkpoint, an early gripper candidate, the gripper-focused continuation, the discrete-gripper variant that shares the continuation’s weights and changes only the output interface, and the full-data continuation. Values are legacy gripper coordinates. No robot trial outcomes are plotted; lower offline error does not establish higher grasp success.')}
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
