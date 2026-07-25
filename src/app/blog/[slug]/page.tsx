'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';
import { ArrowLeft, Calendar, Clock } from 'lucide-react';
import { notFound } from 'next/navigation';
import { BlogSidebar } from '@/components/blog/BlogSidebar';

const fallbackPosts: Record<string, { title: string; content: string; date?: string; category?: string; excerpt: string }> = {
  'essential-ppe-for-construction-workers-kenya': {
    title: 'Essential PPE for Construction Workers in Kenya',
    date: '2025-07-15', category: 'PPE',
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
<p>Construction sites regularly exceed <strong>85 decibels</strong> — the threshold where hearing damage begins. Use earplugs with NRR 33dB or earmuffs for consistent protection.</p>
<h2>6. Hand Protection</h2>
<p>Nitrile-coated work gloves provide grip and abrasion resistance for general tasks. Cut-resistant gloves are needed for sharp materials, and insulated rubber gloves protect against electrical shocks.</p>
<h2>7. Respiratory Protection</h2>
<p>Dust from cement, wood, and demolition contains silica and other harmful particles. <strong>N95 respirators</strong> filter at least 95% of airborne particles. For paint fumes and chemical vapors, use half-face respirators with appropriate cartridges.</p>
<h2>Compliance in Kenya</h2>
<p>The <strong>Occupational Safety and Health Act (OSHA), 2007</strong> requires employers to provide appropriate PPE and ensure its use. Directorate of Occupational Safety and Health Services (DOSHS) conducts inspections and can issue penalties for non-compliance.</p>
<p class="text-sm text-muted-foreground mt-6"><em>KimSafety Kenya supplies certified construction PPE from trusted global brands. Visit us in Nairobi or order online for delivery across all 47 counties.</em></p>`,
  },
  'fire-safety-at-work-complete-guide': {
    title: 'Fire Safety at Work: A Complete Guide',
    date: '2025-07-10', category: 'Fire Safety',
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
<p><strong>ABC dry powder extinguishers</strong> (6kg or 9kg) are the most versatile and recommended for general workplace use. CO2 extinguishers are ideal for electrical equipment. All extinguishers should be KEBS approved and serviced annually.</p>
<h2>Placement and Accessibility</h2>
<p>Extinguishers should be placed <strong>every 200 square meters</strong> and near exits, at a height of 1.5m from the floor. They must be clearly signposted and unobstructed.</p>
<h2>Fire Detection Systems</h2>
<p>Every workplace needs <strong>smoke detectors</strong> with 85dB alarms in corridors, storage areas, and common spaces. Heat detectors are better for kitchens and boiler rooms. Test alarms monthly and replace batteries annually.</p>
<h2>Emergency Evacuation</h2>
<p>Every building must have a <strong>fire evacuation plan</strong> with clearly marked emergency exits with photoluminescent signs, designated assembly points, regular fire drills (at least twice per year), trained fire wardens, and emergency lighting.</p>
<h2>Fire Prevention Tips</h2>
<ul>
<li>Do not overload electrical sockets — use surge protectors</li>
<li>Store flammable materials in approved safety cabinets</li>
<li>Keep fire exits and extinguishers unobstructed at all times</li>
<li>Maintain a clean housekeeping policy — remove combustible waste daily</li>
<li>Prohibit smoking near flammable materials</li>
</ul>
<p class="text-sm text-muted-foreground mt-6"><em>Equip your workplace with certified fire safety equipment from KimSafety. We supply extinguishers, alarms, blankets, and exit signs with installation support across Kenya.</em></p>`,
  },
  'workplace-first-aid-kit-essentials': {
    title: 'Workplace First Aid Kit Essentials',
    date: '2025-07-05', category: 'First Aid',
    excerpt: 'What every Kenyan workplace needs in their first aid kit to comply with OSHA regulations and handle emergencies.',
    content: `<p>The Occupational Safety and Health Act (OSHA), 2007 requires all Kenyan workplaces to maintain adequate first aid provisions. A well-stocked first aid kit can save lives, reduce recovery time, and prevent minor injuries from becoming serious.</p>
<h2>Essential Wound Care</h2>
<ul>
<li><strong>Sterile gauze pads</strong> (10cm x 10cm) — 10 pieces</li>
<li><strong>Adhesive bandages/plasters</strong> (assorted sizes) — 20 pieces</li>
<li><strong>Elastic bandages</strong> (7.5cm and 10cm) — 2 each</li>
<li><strong>Triangular bandages</strong> — 2 pieces</li>
<li><strong>Medical tape</strong> — 1 roll</li>
<li><strong>Antiseptic wipes</strong> — 20 packets</li>
<li><strong>Antibiotic ointment</strong> — 1 tube</li>
</ul>
<h2>Tools and Equipment</h2>
<ul>
<li><strong>Scissors</strong> — 1 pair</li>
<li><strong>Tweezers</strong> — 1 pair</li>
<li><strong>Disposable gloves</strong> (latex-free) — 5 pairs</li>
<li><strong>CPR face shield</strong> — 1 piece</li>
<li><strong>Instant ice packs</strong> — 2 pieces</li>
<li><strong>Digital thermometer</strong> — 1 piece</li>
</ul>
<h2>Additional Items for High-Risk Workplaces</h2>
<p>Construction sites, factories, and chemical handling facilities need additional items: eye wash station with sterile saline, burn kit with burn dressings and gel, emergency stretcher, first aid burn cream, and oral rehydration salts for heat stress cases.</p>
<h2>First Aid Kit Maintenance</h2>
<ul>
<li>Appoint a <strong>designated first aider</strong> responsible for the kit</li>
<li>Inspect contents <strong>monthly</strong> and replace used or expired items</li>
<li>Keep a <strong>first aid log</strong> recording every use of the kit</li>
<li>Display the kit location with a <strong>clear green and white sign</strong></li>
<li>Ensure at least <strong>one trained first aider</strong> is present during all working hours</li>
</ul>
<p class="text-sm text-muted-foreground mt-6"><em>KimSafety supplies industrial-grade first aid kits for workplaces of all sizes. We offer bulk pricing for businesses and delivery across all 47 counties.</em></p>`,
  },
  'working-at-height-fall-protection-best-practices': {
    title: 'Working at Height: Fall Protection Best Practices',
    date: '2025-06-25', category: 'Working at Height',
    excerpt: 'Essential fall protection guidelines for workers in construction, maintenance, and other height-exposed industries in Kenya.',
    content: `<p>Falls from height are the <strong>leading cause of fatalities</strong> in the Kenyan construction industry. The Ministry of Labour reports that over 40% of workplace deaths involve falls from ladders, scaffolding, roofs, and elevated platforms. Proper fall protection equipment and training can prevent every single one of these tragedies.</p>
<h2>When Is Fall Protection Required?</h2>
<p>Kenyan OSHA regulations require fall protection when working at a height of <strong>2 meters (6 feet) or more</strong> above the ground or a lower level.</p>
<h2>The Hierarchy of Fall Protection</h2>
<h3>1. Elimination</h3>
<p>The safest option is to eliminate the need to work at height entirely. Can the task be done from ground level using extended tools?</p>
<h3>2. Passive Systems</h3>
<p>Guardrails, safety nets, and work platforms provide collective protection. These systems protect everyone without requiring individual training or equipment.</p>
<h3>3. Fall Arrest Systems</h3>
<p>When elimination and passive systems are not possible, personal fall arrest systems (PFAS) are used. A complete PFAS includes a full body harness with dorsal D-ring (EN 361), lanyard with shock absorber (EN 355, max 1.8m), anchor point rated for 5000 lbs (22kN), and double leg lanyard for 100% tie-off.</p>
<h2>Inspection and Maintenance</h2>
<p>Fall protection equipment must be inspected <strong>before every use</strong>. Look for cuts, fraying, or chemical damage to webbing; rust, cracks, or deformation on metal components; proper functioning of buckles and D-rings. Equipment that has arrested a fall must be immediately removed from service and destroyed.</p>
<h2>Training Requirements</h2>
<p>All workers who work at height must receive training covering hazard identification, correct selection and fitting of equipment, proper anchoring techniques, rescue procedures, and equipment inspection and care.</p>
<h2>Ladder Safety</h2>
<p>Ladders should only be used for <strong>short-duration, low-risk tasks</strong>. Ensure the ladder is on stable ground, at a 4:1 angle, and extends at least 1 meter above the landing point. Always maintain three points of contact.</p>
<p class="text-sm text-muted-foreground mt-6"><em>KimSafety stocks a full range of certified fall protection equipment from 3M DBI-SALA and Petzl. Contact us for bulk pricing and training referrals.</em></p>`,
  },
  'laboratory-chemical-safety-guide': {
    title: 'Laboratory Chemical Safety: A Practical Guide',
    date: '2025-06-20', category: 'Laboratory Safety',
    excerpt: 'Essential safety practices for handling, storing, and disposing of chemicals in Kenyan laboratories.',
    content: `<p>Laboratories in Kenyan schools, universities, hospitals, and research facilities handle a wide range of chemicals daily. Without proper safety protocols, these chemicals pose serious risks including fires, explosions, toxic exposure, and environmental contamination.</p>
<h2>Chemical Storage Guidelines</h2>
<p>Flammable liquids must be stored in approved safety cabinets — double-walled steel with self-closing doors and spill containment sumps. Incompatible chemicals must never be stored together. Acids separate from bases, oxidizers separate from flammables, and toxics in locked ventilated cabinets.</p>
<h2>Personal Protective Equipment for Lab Work</h2>
<ul>
<li><strong>Lab coat</strong> — 100% cotton or flame-resistant material, buttoned at all times</li>
<li><strong>Safety goggles</strong> — chemical splash type with indirect ventilation, ANSI Z87.1</li>
<li><strong>Nitrile gloves</strong> — powder-free, appropriate thickness for the chemicals being handled</li>
<li><strong>Closed-toe shoes</strong> — no sandals or open shoes permitted in any laboratory</li>
<li><strong>Face shield</strong> — for tasks involving splashing risks, worn over goggles</li>
</ul>
<h2>Spill Response Procedures</h2>
<p>Every laboratory must have a <strong>chemical spill kit</strong> readily accessible. In case of a spill: alert everyone in the area, evacuate if the spill is large or toxic, contain using absorbent socks, absorb with pads, dispose of contaminated materials in designated hazardous waste containers, and report the incident.</p>
<h2>Emergency Equipment</h2>
<p>Every laboratory must have an emergency eye wash station within 10 seconds travel time (ANSI Z358.1), a safety shower accessible within 10 seconds, fire blanket for clothing fires, first aid kit with burn supplies, and Material Safety Data Sheets (MSDS) for all chemicals on site.</p>
<p class="text-sm text-muted-foreground mt-6"><em>KimSafety supplies laboratory safety equipment including chemical cabinets, spill kits, lab coats, goggles, and eye wash stations. Shop online for delivery across Kenya.</em></p>`,
  },
  'lockout-tagout-electrical-safety-procedures': {
    title: 'Lockout Tagout: Essential Electrical Safety Procedures',
    date: '2025-06-15', category: 'Electrical Safety',
    excerpt: 'Complete guide to lockout/tagout procedures for electrical maintenance safety in Kenyan industrial workplaces.',
    content: `<p>Lockout/Tagout (LOTO) is a critical safety procedure that ensures dangerous machines and electrical systems are properly shut off and cannot be started again before maintenance or repair work is completed. Failure to follow LOTO procedures is one of the most common causes of workplace fatalities.</p>
<h2>What Is Lockout/Tagout?</h2>
<p>LOTO is a standardized procedure that involves using a padlock to physically secure an energy-isolating device in the OFF position and attaching a warning tag indicating it should not be removed. Only the worker who applied the lock is authorized to remove it.</p>
<h2>The 6-Step LOTO Procedure</h2>
<p><strong>Step 1:</strong> Notify all affected employees that a LOTO procedure will be performed. <strong>Step 2:</strong> Shut down the equipment using normal stopping procedures. <strong>Step 3:</strong> Operate all energy-isolating devices to disconnect the equipment. <strong>Step 4:</strong> Apply a padlock to each device — each worker uses their own personal lock and key with a red DANGER tag. <strong>Step 5:</strong> Attempt to start the equipment to verify zero energy state. <strong>Step 6:</strong> Perform maintenance work.</p>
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
<p>Kenyan OSHA regulations require three levels of LOTO training: authorized employees receive full training on all procedures; affected employees receive recognition training; and other employees receive awareness training.</p>
<p class="text-sm text-muted-foreground mt-6"><em>KimSafety supplies complete lockout/tagout kits from Master Lock. Each kit includes 10 padlocks, hasps, tags, and a durable carrying case. Available for order across Kenya.</em></p>`,
  },
};

export default function BlogPostPage() {
  const params = useParams();
  const slug = params.slug as string;

  const { data, isLoading } = useQuery<{ post: any }>({
    queryKey: ['blog', 'post', slug],
    queryFn: () => fetch(`/api/blog/${slug}`).then(r => { if (!r.ok) throw new Error('Not found'); return r.json(); }),
  });

  const category = data?.post?.category || fallbackPosts[slug]?.category;
  const { data: relatedProducts } = useQuery<{ products: any[] }>({
    queryKey: ['blog', 'related', category],
    queryFn: () => fetch(`/api/products?search=${encodeURIComponent(category || '')}&limit=4&inStockOnly=true`).then(r => r.json()),
    enabled: !!category,
  });

  const post = data?.post || fallbackPosts[slug];

  useEffect(() => {
    if (post) document.title = `${post.title} | KimSafety Blog`;
  }, [post?.title]);

  if (!isLoading && !post) notFound();

  if (isLoading) return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:py-12">
      <div className="animate-pulse space-y-4">
        <div className="h-4 w-24 bg-muted rounded" />
        <div className="h-8 w-3/4 bg-muted rounded" />
        <div className="h-32 bg-muted rounded" />
      </div>
    </div>
  );

  if (!post) return null;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:py-12">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-8">
        <article>
          <Link href="/blog" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground mb-4">
            <ArrowLeft className="h-4 w-4" /> Back to Blog
          </Link>
          <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
            {post.category && (
              <span className="rounded-full bg-primary/10 px-2 py-0.5 font-medium text-primary">{post.category}</span>
            )}
            {post.createdAt && (
              <span className="flex items-center gap-1"><Calendar className="h-3 w-3" />{new Date(post.createdAt).toLocaleDateString('en-KE', { year: 'numeric', month: 'short', day: 'numeric' })}</span>
            )}
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold mb-6">{post.title}</h1>
          <div className="prose prose-sm max-w-none text-muted-foreground" dangerouslySetInnerHTML={{ __html: post.content }} />

          {relatedProducts?.products && relatedProducts.products.length > 0 && (
            <div className="mt-10 pt-8 border-t">
              <h2 className="text-lg font-bold mb-4">Related Products</h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {relatedProducts.products.slice(0, 4).map((product: any) => (
                  <Link key={product.id} href={`/product/${product.slug}`} className="group rounded-lg border bg-card p-3 hover:shadow-md transition-shadow">
                    <div className="aspect-square rounded-md overflow-hidden bg-muted mb-2">
                      <img src={(product.images || '').split(',')[0]?.trim() || product.image || '/placeholder.svg'} alt={product.name} className="h-full w-full object-cover group-hover:scale-105 transition-transform" />
                    </div>
                    <p className="text-xs font-medium line-clamp-2 leading-tight group-hover:text-primary transition-colors">{product.name}</p>
                    <p className="text-xs text-muted-foreground mt-1">KSh {Number(product.price).toLocaleString()}</p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </article>
        <BlogSidebar />
      </div>
    </div>
  );
}
