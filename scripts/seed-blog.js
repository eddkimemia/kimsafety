const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const posts = [
  {
    slug: 'essential-ppe-for-construction-workers-kenya',
    title: 'Essential PPE for Construction Workers in Kenya',
    category: 'PPE',
    excerpt: 'A comprehensive guide to personal protective equipment every construction worker in Kenya needs for workplace safety.',
    content: `<p>Construction sites are among the most hazardous workplaces in Kenya. From falls and falling objects to electrical hazards and harmful dust, workers face numerous risks daily. Personal Protective Equipment (PPE) is the last line of defense — and the most important one.</p>
<h2>1. Safety Helmets (Hard Hats)</h2>
<p>Head injuries are a leading cause of fatalities on construction sites. <strong>ANSI Z89.1 certified helmets</strong> are mandatory. Look for helmets with adjustable suspension systems and accessory slots for earmuffs and face shields. Replace any helmet that has been struck or shows cracks.</p>
<h2>2. High Visibility Vests</h2>
<p>ANSI Class 2 or Class 3 vests with reflective stripes ensure you are seen by equipment operators and vehicle drivers. Choose breathable mesh fabric for Kenya's warm climate. Fluorescent yellow-green or orange are the most visible colors.</p>
<h2>3. Steel Toe Safety Boots</h2>
<p><strong>ASTM F2413 certified steel or composite toe boots</strong> protect against falling objects, punctures, and crushing injuries. Slip-resistant soles are essential on wet or muddy sites. Ensure boots are water-resistant for Kenya's rainy seasons.</p>
<h2>4. Safety Goggles and Face Shields</h2>
<p>Flying debris, dust, and chemical splashes can cause permanent eye damage. Impact-rated <strong>ANSI Z87.1 goggles</strong> are essential for grinding, cutting, and demolition work. Face shields provide additional protection for high-risk tasks.</p>
<h2>5. Hearing Protection</h2>
<p>Construction sites regularly exceed <strong>85 decibels</strong> — the threshold where hearing damage begins. Use earplugs with NRR 33dB or earmuffs for consistent protection. Reusable earplugs are cost-effective for daily use.</p>
<h2>6. Hand Protection</h2>
<p>Nitrile-coated work gloves provide grip and abrasion resistance for general tasks. Cut-resistant gloves are needed for sharp materials, and insulated rubber gloves protect against electrical shocks. Inspect gloves daily for wear and tears.</p>
<h2>7. Respiratory Protection</h2>
<p>Dust from cement, wood, and demolition contains silica and other harmful particles. <strong>N95 respirators</strong> filter at least 95% of airborne particles. For paint fumes and chemical vapors, use half-face respirators with appropriate cartridges.</p>
<h2>Compliance in Kenya</h2>
<p>The <strong>Occupational Safety and Health Act (OSHA), 2007</strong> requires employers to provide appropriate PPE and ensure its use. Directorate of Occupational Safety and Health Services (DOSHS) conducts inspections and can issue penalties for non-compliance.</p>
<p class="text-sm text-muted-foreground mt-6"><em>KimSafety Kenya supplies certified construction PPE from trusted global brands. Visit us in Nairobi or order online for delivery across all 47 counties.</em></p>`,
    published: true, createdAt: '2025-07-15T00:00:00.000Z',
  },
  {
    slug: 'fire-safety-at-work-complete-guide',
    title: 'Fire Safety at Work: A Complete Guide',
    category: 'Fire Safety',
    excerpt: 'Learn essential fire prevention strategies, extinguisher types, and emergency evacuation procedures for Kenyan workplaces.',
    content: `<p>Fire is one of the most destructive hazards in any workplace. In Kenya, fire incidents in commercial and industrial buildings cause significant loss of life and property each year. Understanding fire safety is not optional — it's a legal requirement and a moral obligation.</p>
<h2>Understanding Fire Classes</h2>
<p>Different fires require different extinguishing agents:</p>
<ul>
<li><strong>Class A:</strong> Ordinary combustibles (wood, paper, fabric) — use water or dry powder</li>
<li><strong>Class B:</strong> Flammable liquids (petrol, oil, paint) — use dry powder or CO2</li>
<li><strong>Class C:</strong> Flammable gases (LPG, methane) — use dry powder</li>
<li><strong>Class D:</strong> Combustible metals — use specialist powder</li>
<li><strong>Class F:</strong> Cooking oils and fats — use wet chemical or fire blanket</li>
</ul>
<h2>Fire Extinguisher Types</h2>
<p><strong>ABC dry powder extinguishers</strong> (6kg or 9kg) are the most versatile and recommended for general workplace use. CO2 extinguishers are ideal for electrical equipment. Water extinguishers are suitable only for Class A fires. All extinguishers should be KEBS approved and serviced annually.</p>
<h2>Placement and Accessibility</h2>
<p>Extinguishers should be placed <strong>every 200 square meters</strong> and near exits, at a height of 1.5m from the floor. They must be clearly signposted and unobstructed. Staff should know the location of every extinguisher in their work area.</p>
<h2>Fire Detection Systems</h2>
<p>Every workplace needs <strong>smoke detectors</strong> with 85dB alarms in corridors, storage areas, and common spaces. Heat detectors are better for kitchens and boiler rooms. Test alarms monthly and replace batteries annually.</p>
<h2>Emergency Evacuation</h2>
<p>Every building must have a <strong>fire evacuation plan</strong> with:</p>
<ul>
<li>Clearly marked emergency exits with photoluminescent signs</li>
<li>Designated assembly points away from the building</li>
<li>Regular fire drills (at least twice per year)</li>
<li>Fire wardens trained to assist with evacuation</li>
<li>Emergency lighting that activates during power failure</li>
</ul>
<h2>Fire Prevention Tips</h2>
<ul>
<li>Do not overload electrical sockets — use surge protectors</li>
<li>Store flammable materials in approved safety cabinets</li>
<li>Keep fire exits and extinguishers unobstructed at all times</li>
<li>Maintain a clear housekeeping policy — remove combustible waste daily</li>
<li>Prohibit smoking near flammable materials</li>
</ul>
<p class="text-sm text-muted-foreground mt-6"><em>Equip your workplace with certified fire safety equipment from KimSafety. We supply extinguishers, alarms, blankets, and exit signs with installation support across Kenya.</em></p>`,
    published: true, createdAt: '2025-07-10T00:00:00.000Z',
  },
  {
    slug: 'workplace-first-aid-kit-essentials',
    title: 'Workplace First Aid Kit Essentials',
    category: 'First Aid',
    excerpt: 'What every Kenyan workplace needs in their first aid kit to comply with OSHA regulations and handle emergencies.',
    content: `<p>The Occupational Safety and Health Act (OSHA), 2007 requires all Kenyan workplaces to maintain adequate first aid provisions. A well-stocked first aid kit can save lives, reduce recovery time, and prevent minor injuries from becoming serious.</p>
<h2>Minimum Requirements for Kenyan Workplaces</h2>
<p>According to OSHA 2007, the contents depend on the number of employees and type of work. Below is the recommended minimum for workplaces with <strong>1-25 employees</strong>:</p>
<h3>Essential Wound Care</h3>
<ul>
<li><strong>Sterile gauze pads</strong> (10cm x 10cm) — 10 pieces</li>
<li><strong>Adhesive bandages/plasters</strong> (assorted sizes) — 20 pieces</li>
<li><strong>Elastic bandages</strong> (7.5cm and 10cm) — 2 each</li>
<li><strong>Triangular bandages</strong> — 2 pieces</li>
<li><strong>Medical tape</strong> — 1 roll</li>
<li><strong>Antiseptic wipes</strong> — 20 packets</li>
<li><strong>Antibiotic ointment</strong> — 1 tube</li>
</ul>
<h3>Tools and Equipment</h3>
<ul>
<li><strong>Scissors</strong> — 1 pair</li>
<li><strong>Tweezers</strong> — 1 pair</li>
<li><strong>Disposable gloves</strong> (latex-free) — 5 pairs</li>
<li><strong>CPR face shield</strong> — 1 piece</li>
<li><strong>Instant ice packs</strong> — 2 pieces</li>
<li><strong>Digital thermometer</strong> — 1 piece</li>
</ul>
<h3>Additional Items for High-Risk Workplaces</h3>
<p>Construction sites, factories, and chemical handling facilities need additional items:</p>
<ul>
<li><strong>Eye wash station</strong> with sterile saline — portable or fixed</li>
<li><strong>Burn kit</strong> with burn dressings and gel</li>
<li><strong>Emergency stretcher</strong> — foldable with carrying handles</li>
<li><strong>First aid burn cream</strong></li>
<li><strong>Oral rehydration salts</strong> for heat stress cases</li>
</ul>
<h2>First Aid Kit Maintenance</h2>
<ul>
<li>Appoint a <strong>designated first aider</strong> responsible for the kit</li>
<li>Inspect contents <strong>monthly</strong> and replace used or expired items</li>
<li>Keep a <strong>first aid log</strong> recording every use of the kit</li>
<li>Display the kit location with a <strong>clear green and white sign</strong></li>
<li>Ensure at least <strong>one trained first aider</strong> is present during all working hours</li>
</ul>
<h2>Common Workplace Injuries and Response</h2>
<h3>Cuts and Lacerations</h3>
<p>Clean with antiseptic, apply pressure to stop bleeding, cover with sterile dressing. Seek medical attention for deep wounds or those caused by rusty or contaminated objects.</p>
<h3>Burns</h3>
<p>Cool under running water for 10-15 minutes. Cover loosely with non-stick dressing. Do not apply butter, ice, or ointments. Seek medical help for burns larger than 5cm.</p>
<h3>Sprains and Fractures</h3>
<p>Immobilize the injured area, apply ice (wrapped in cloth), elevate if possible. Do not attempt to realign bones. Transport to hospital immediately.</p>
<p class="text-sm text-muted-foreground mt-6"><em>KimSafety supplies industrial-grade first aid kits for workplaces of all sizes. We offer bulk pricing for businesses and delivery across all 47 counties in Kenya.</em></p>`,
    published: true, createdAt: '2025-07-05T00:00:00.000Z',
  },
  {
    slug: 'working-at-height-fall-protection-best-practices',
    title: 'Working at Height: Fall Protection Best Practices',
    category: 'Working at Height',
    excerpt: 'Essential fall protection guidelines for workers in construction, maintenance, and other height-exposed industries in Kenya.',
    content: `<p>Falls from height are the <strong>leading cause of fatalities</strong> in the Kenyan construction industry. The Ministry of Labour reports that over 40% of workplace deaths involve falls from ladders, scaffolding, roofs, and elevated platforms. Proper fall protection equipment and training can prevent every single one of these tragedies.</p>
<h2>When Is Fall Protection Required?</h2>
<p>Kenyan OSHA regulations require fall protection when working at a height of <strong>2 meters (6 feet) or more</strong> above the ground or a lower level. This applies to construction, maintenance, window cleaning, telecommunications, and any other work at height.</p>
<h2>The Hierarchy of Fall Protection</h2>
<h3>1. Elimination</h3>
<p>The safest option is to eliminate the need to work at height entirely. Can the task be done from ground level using extended tools? Can scaffolding be replaced with elevated platforms?</p>
<h3>2. Passive Systems</h3>
<p>Guardrails, safety nets, and work platforms provide collective protection. These systems protect everyone without requiring individual training or equipment. They are the preferred solution where feasible.</p>
<h3>3. Fall Arrest Systems</h3>
<p>When elimination and passive systems are not possible, personal fall arrest systems (PFAS) are used. A complete PFAS includes:</p>
<ul>
<li><strong>Full body harness</strong> with dorsal D-ring — EN 361 certified</li>
<li><strong>Lanyard with shock absorber</strong> — EN 355 certified, maximum 1.8m length</li>
<li><strong>Anchor point</strong> rated for 5000 lbs (22kN) per worker</li>
<li><strong>Double leg lanyard</strong> for 100% tie-off when moving between anchor points</li>
</ul>
<h2>Inspection and Maintenance</h2>
<p>Fall protection equipment must be inspected <strong>before every use</strong>. Look for:</p>
<ul>
<li>Cuts, fraying, or chemical damage to webbing and straps</li>
<li>Rust, cracks, or deformation on metal components</li>
<li>Proper functioning of buckles, D-rings, and snap hooks</li>
<li>Legible labels and tags with manufacturing date and standards</li>
</ul>
<p>Equipment that has been involved in a fall must be <strong>immediately removed from service</strong> and destroyed. Never reuse fall arrest equipment after arresting a fall.</p>
<h2>Training Requirements</h2>
<p>All workers who work at height must receive <strong>competent person training</strong> covering:</p>
<ul>
<li>Hazard identification and risk assessment</li>
<li>Correct selection and fitting of equipment</li>
<li>Proper anchoring techniques</li>
<li>Rescue procedures (a rescue plan must exist before work begins)</li>
<li>Equipment inspection and care</li>
</ul>
<h2>Ladder Safety</h2>
<p>Ladders should only be used for <strong>short-duration, low-risk tasks</strong>. Ensure the ladder is on stable ground, at a 4:1 angle (1 meter out for every 4 meters up), and extends at least 1 meter above the landing point. Always maintain three points of contact.</p>
<p class="text-sm text-muted-foreground mt-6"><em>KimSafety stocks a full range of certified fall protection equipment from 3M DBI-SALA and Petzl. Contact us for bulk pricing and training referrals.</em></p>`,
    published: true, createdAt: '2025-06-25T00:00:00.000Z',
  },
  {
    slug: 'laboratory-chemical-safety-guide',
    title: 'Laboratory Chemical Safety: A Practical Guide',
    category: 'Laboratory Safety',
    excerpt: 'Essential safety practices for handling, storing, and disposing of chemicals in Kenyan laboratories.',
    content: `<p>Laboratories in Kenyan schools, universities, hospitals, and research facilities handle a wide range of chemicals daily. Without proper safety protocols, these chemicals pose serious risks including fires, explosions, toxic exposure, and environmental contamination.</p>
<h2>Chemical Storage Guidelines</h2>
<h3>Storage Cabinets</h3>
<p>Flammable liquids must be stored in <strong>approved safety cabinets</strong> — double-walled steel construction with self-closing doors and spill containment sumps. Cabinets should be ventilated and located away from exits, heat sources, and reactive chemicals.</p>
<h3>Segregation</h3>
<p>Incompatible chemicals must never be stored together. Follow these segregation rules:</p>
<ul>
<li><strong>Acids</strong> separate from bases, flammables, and cyanides</li>
<li><strong>Oxidizers</strong> separate from flammables and reducing agents</li>
<li><strong>Flammables</strong> in dedicated fire-rated cabinets</li>
<li><strong>Toxics and poisons</strong> in locked, ventilated cabinets</li>
</ul>
<h2>Personal Protective Equipment for Lab Work</h2>
<ul>
<li><strong>Lab coat</strong> — 100% cotton or flame-resistant material, buttoned at all times</li>
<li><strong>Safety goggles</strong> — chemical splash type with indirect ventilation, ANSI Z87.1</li>
<li><strong>Nitrile gloves</strong> — powder-free, appropriate thickness for the chemicals being handled</li>
<li><strong>Closed-toe shoes</strong> — no sandals or open shoes permitted in any laboratory</li>
<li><strong>Face shield</strong> — for tasks involving splashing risks, worn over goggles</li>
</ul>
<h2>Spill Response Procedures</h2>
<p>Every laboratory must have a <strong>chemical spill kit</strong> readily accessible. In case of a spill:</p>
<ol>
<li><strong>Alert</strong> everyone in the area immediately</li>
<li><strong>Evacuate</strong> if the spill is large, toxic, or involves flammable vapors</li>
<li><strong>Contain</strong> using absorbent socks around the spill perimeter</li>
<li><strong>Absorb</strong> with pads, pillows, or granular absorbent</li>
<li><strong>Dispose</strong> of contaminated materials in designated hazardous waste containers</li>
<li><strong>Report</strong> the incident to the laboratory supervisor</li>
</ol>
<h2>Waste Disposal</h2>
<p>Chemical waste must never be poured down drains or disposed of in regular trash. Follow Kenyan environmental regulations:</p>
<ul>
<li>Label all waste containers clearly with contents and hazard class</li>
<li>Use designated <strong>biohazard bags</strong> for biological waste</li>
<li>Contract with licensed <strong>hazardous waste handlers</strong> for disposal</li>
<li>Maintain a <strong>chemical waste log</strong> documenting disposal dates and quantities</li>
</ul>
<h2>Emergency Equipment</h2>
<p>Every laboratory must have: <strong>Emergency eye wash station</strong> within 10 seconds travel time (ANSI Z358.1), <strong>Safety shower</strong> accessible within 10 seconds, <strong>Fire blanket</strong> for clothing fires, <strong>First aid kit</strong> with burn supplies, <strong>Material Safety Data Sheets (MSDS)</strong> for all chemicals on site.</p>
<p class="text-sm text-muted-foreground mt-6"><em>KimSafety supplies laboratory safety equipment including chemical cabinets, spill kits, lab coats, goggles, and eye wash stations. Shop online for delivery across Kenya.</em></p>`,
    published: true, createdAt: '2025-06-20T00:00:00.000Z',
  },
  {
    slug: 'lockout-tagout-electrical-safety-procedures',
    title: 'Lockout Tagout: Essential Electrical Safety Procedures',
    category: 'Electrical Safety',
    excerpt: 'Complete guide to lockout/tagout procedures for electrical maintenance safety in Kenyan industrial workplaces.',
    content: `<p>Lockout/Tagout (LOTO) is a critical safety procedure that ensures dangerous machines and electrical systems are properly shut off and cannot be started again before maintenance or repair work is completed. Failure to follow LOTO procedures is one of the most common causes of workplace fatalities.</p>
<h2>What Is Lockout/Tagout?</h2>
<p>LOTO is a standardized procedure that involves:</p>
<ul>
<li><strong>Lockout:</strong> Using a padlock to physically secure an energy-isolating device in the OFF position</li>
<li><strong>Tagout:</strong> Attaching a warning tag to the lock indicating it should not be removed or the equipment started</li>
</ul>
<p>Only the worker who applied the lock is authorized to remove it. This creates a zero-energy state where machines cannot accidentally energize during maintenance.</p>
<h2>The 6-Step LOTO Procedure</h2>
<h3>Step 1: Notification</h3>
<p>Notify all affected employees that a LOTO procedure will be performed. Explain the scope and duration of the work.</p>
<h3>Step 2: Shutdown</h3>
<p>Shut down the equipment using normal stopping procedures (stop button, disconnect switch, etc.).</p>
<h3>Step 3: Isolation</h3>
<p>Operate all energy-isolating devices (electrical disconnects, valve handles, circuit breakers) to physically disconnect the equipment from its energy source.</p>
<h3>Step 4: Lockout and Tagout</h3>
<p>Apply a padlock to each energy-isolating device. Each worker must use their <strong>own personal lock and key</strong>. Attach a red DANGER tag with the worker's name, date, and reason for lockout.</p>
<h3>Step 5: Verification</h3>
<p>Attempt to start the equipment using normal controls to <strong>verify zero energy state</strong>. Return controls to OFF. Test for stored energy (capacitors, springs, pressure) and discharge if present.</p>
<h3>Step 6: Perform Work</h3>
<p>Only after all previous steps are completed should maintenance work begin. <strong>Never remove another person's lock.</strong></p>
<h2>Removing Locks</h2>
<p>Each worker removes their own lock after completing their work. Before removal: inspect the area, ensure all tools and guards are in place, notify affected employees, and verify that the equipment can be safely re-energized.</p>
<p>If a worker leaves without removing their lock, the lock should only be removed under the supervision of the authorized supervisor following strict procedures.</p>
<h2>Equipment Needed</h2>
<ul>
<li><strong>LOTO padlocks</strong> — heavy-duty, keyed-different, red for danger identification</li>
<li><strong>Lockout hasps</strong> — allow multiple locks on a single isolation point</li>
<li><strong>DANGER tags</strong> — weather-resistant with wire ties</li>
<li><strong>Circuit breaker lockouts</strong> — for electrical panels</li>
<li><strong>Valve lockouts</strong> — for gate, ball, and butterfly valves</li>
<li><strong>Carrying case</strong> — organize and transport LOTO equipment</li>
</ul>
<h2>Training Requirements</h2>
<p>Kenyan OSHA regulations require three levels of LOTO training:</p>
<ul>
<li><strong>Authorized employees:</strong> Full training on all procedures who perform lockout</li>
<li><strong>Affected employees:</strong> Recognition training for those who work near locked-out equipment</li>
<li><strong>Other employees:</strong> Awareness training for anyone who may encounter LOTO situations</li>
</ul>
<p class="text-sm text-muted-foreground mt-6"><em>KimSafety supplies complete lockout/tagout kits from Master Lock. Each kit includes 10 padlocks, hasps, tags, and a durable carrying case. Available for order across Kenya.</em></p>`,
    published: true, createdAt: '2025-06-15T00:00:00.000Z',
  },
];

async function main() {
  const admin = await prisma.user.findFirst({ where: { role: 'admin' } });
  if (!admin) {
    console.error('No admin user found. Run `node scripts/seed-admin.js` first.');
    process.exit(1);
  }

  await prisma.blog.deleteMany();
  console.log('Cleared existing blog posts');

  let count = 0;
  for (const post of posts) {
    await prisma.blog.create({
      data: {
        title: post.title,
        slug: post.slug,
        category: post.category,
        excerpt: post.excerpt,
        content: post.content,
        published: post.published,
        authorId: admin.id,
        createdAt: new Date(post.createdAt),
      },
    });
    count++;
    console.log(`Created "${post.title}"`);
  }

  console.log(`\nDone. ${count} post(s) created.`);
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(() => prisma.$disconnect());
