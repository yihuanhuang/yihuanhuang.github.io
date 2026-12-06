import { courseNav, figure, sectionLinks, relatedCourses, courseMetadata } from './course-projects.mjs';
const slug = 'stirling-engine';
const fig = (file, alt, caption, cls) => figure(slug, file, alt, caption, cls);
export function stirlingEngineBody(project) {
 return `${courseNav()}<article class="project-detail course-detail">
<header><h1>${project.title}</h1>
${courseMetadata(project)}
<p>I developed the thermodynamic model and ADAMS–Simulink co-simulation, connecting calculated cycle behavior to the team’s prototype iterations.</p>
${sectionLinks([['demo','Demo'],['results','Results'],['implementation','Implementation']])}</header>
<section id="demo"><h2>A working thermal–mechanical prototype</h2>
<figure class="research-figure figure-medium"><video controls playsinline preload="none" poster="../../assets/course/stirling-engine/experiment-poster.jpg" aria-label="Running experiment of the revised Stirling engine"><source src="../../assets/course/stirling-engine/experiment.mp4" type="video/mp4">Your browser does not support embedded video.</video><figcaption>Original-speed, 34-second test of the horizontal prototype with circulating cooling. The team estimated approximately 540 rpm from slow-motion video.</figcaption></figure>
<div class="course-figure-pair">${fig('first-prototype.jpg','Early engine prototype with compact cylinders, a flywheel, and a black base.','Early prototype documented in the team’s assembly and startup tests.')}${fig('revised-prototype.jpg','Revised engine with a flywheel, paired gears, and cooling connections.','The revised prototype combines a rhombic drive, flywheel, and water-cooling system.')}</div>
<p>Subsequent iterations refined the transmission, supports, flywheel, and cooling. My thermodynamic model and co-simulation helped evaluate the thermal design choices.</p></section>
<section id="implementation"><h2>Connect the gas cycle to the mechanism</h2>
<p>The cycle model related piston phase and chamber volume to gas pressure. In the coupled simulation, ADAMS returned the flywheel angle; a Simulink S-Function used that state to update the pressure-derived force and torque applied to the mechanism.</p>
${fig('cosimulation-en.png','Simulink force-and-torque calculation coupled to an ADAMS model with angle feedback.','Angle feedback closes the loop between mechanical motion, chamber volumes, and pressure-derived loads.','figure-medium figure-complex read-500')}
<p>I reconciled the tools’ units at this interface and examined startup separately from settled operation. Co-simulated rotation settled around <strong>550 rpm</strong>, providing a reference for interpreting the working prototype.</p>
<table class="result-table"><caption>Model inputs and calculated outputs</caption><tbody>
<tr><th scope="row">Displacer piston</th><td>21 mm diameter, 17 mm stroke</td></tr>
<tr><th scope="row">Power piston</th><td>22 mm diameter, 17 mm stroke</td></tr>
<tr><th scope="row">Dead volume</th><td>7,602.65 mm³ baseline, reduced to 5,524 mm³ in the design iteration</td></tr>
<tr><th scope="row">Phase difference</th><td>90°</td></tr>
<tr><th scope="row">Hot / cold side</th><td>400 °C hot-side estimate from an alcohol-lamp flame; about 132 °C cold side from the thermal model</td></tr>
<tr><th scope="row">Indicated work per cycle</th><td>0.1438 J baseline; 0.2325 J with a colder cold side; 0.2056 J with reduced dead volume</td></tr>
<tr><th scope="row">0.5 W requirement</th><td>208.62 rpm calculated for the baseline cycle work</td></tr>
<tr><th scope="row">Co-simulated steady speed</th><td>About 550 rpm in the ADAMS–Simulink co-simulation</td></tr>
</tbody></table>
<p class="table-note">The thermal model set the boundary temperatures used for the cycle calculation.</p>
${fig('stirling-speed-check.webp','Three rotational speeds: 208.62 rpm calculated, about 550 rpm simulated, and about 540 rpm estimated from prototype video.','Rotational speed by evidence source. The model gives 208.62 rpm for 0.5 W of indicated power. The ADAMS–Simulink co-simulation settled near 550 rpm. Counting revolutions in 4× slow-motion video gave a prototype speed estimate of about 540 rpm.','figure-small figure-complex read-400')}
<h3>Translating requirements into a mechanism</h3>
<p>The first assembly exposed three design constraints. Machining tolerances allowed leakage, the printed flywheel supplied too little inertia, and the small gear module made the drive sensitive to shaft alignment. The next version used a heavier flywheel, a more suitable gear module, and water cooling to hold the cold-side temperature. A later layout moved the cooling into the frame and rotated the engine to vertical, reducing piston side load.</p>
<table class="result-table"><caption>Design iterations and the reason for each change</caption><thead><tr><th scope="col">Iteration</th><th scope="col">Observed problem</th><th scope="col">Change</th></tr></thead><tbody>
<tr><th scope="row">First build</th><td>Leakage, low flywheel inertia, gear wobble</td><td>Tighter tolerance plan, heavier flywheel, revised gear module</td></tr>
<tr><th scope="row">Second build</th><td>Cold–hot difference shrank during sustained heating</td><td>Water jacket and pump; shorter cylinder to cut dead volume</td></tr>
<tr><th scope="row">Third layout</th><td>Horizontal layout added friction and a bulky external cooling loop</td><td>Vertical layout with cooling integrated into the frame</td></tr>
</tbody></table>
<h3>Use the model to compare concrete design changes</h3>
<p>I evaluated cold-side cooling and reduced inactive gas volume separately. Lowering the cold-side temperature sustained a larger temperature difference; reducing dead volume increased the fraction of gas volume contributing to the working cycle. Each comparison kept the baseline explicit so its effect could guide a specific design choice.</p>
<div class="course-figure-pair">${fig('revised-cad.jpg','CAD view of the revised rhombic-drive layout and flywheel.','Revised mechanical layout developed by the team.')}${fig('vertical-prototype-en.png','A later vertical engine prototype on the workbench.','A later vertical layout addressed piston side loading.','course-portrait')}</div>
</section>
<section id="results"><h2>Calculated cycle gains and physical operation</h2>
${fig('model-comparison.webp','Calculated cycle work: baseline 0.1438 J, colder cold side 0.2325 J, reduced dead volume 0.2056 J.','Calculated indicated work per cycle. Relative to the 0.1438 J baseline, colder cold-side conditions give +61.7% and reduced dead volume gives +43.0%, evaluated as separate modifications. <a href="../../assets/course/stirling-engine/model-comparison.csv">Plot data</a>.','figure-small figure-complex read-400')}
<div class="course-figure-pair">${fig('cooling-pv-en.png','Pressure-volume curves for baseline and colder cold-side conditions.','Cooling comparison: pressure–volume cycle from the thermodynamic model.')}${fig('dead-volume-pv-en.png','Pressure-volume curves for baseline and reduced dead volume.','Dead-volume comparison: a separate model study against the same baseline.')}</div>
<p>The model studies gave the thermal changes a clear direction, while the <strong>approximately 540 rpm video-estimated prototype speed</strong> demonstrated the assembled system in operation. Connecting those results to fits, inertia, and cooling made the model useful to the team’s design process.</p>
</section></article>${relatedCourses(slug)}`;
}
