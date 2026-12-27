// The cards of "Find the right reading" on the home page: name | page | icon | colour. A page is one tool or a kind of tool.
export const BROWSE = `
Love | love-horoscope | heart | #e11d48
Marriage and kundli | kundli-matching-calculator | users | #c2780c
Career | career-horoscope | briefcase | #0f9f6e
Birth chart | kundli-calculator | compass | #7c3aed
Business and money | finance-horoscope | trendingUp | #0891b2
Health and family | health-horoscope | activity | #e5484d
Planet periods | vimshottari-dasha-calculator | clock | #4f5bd5
Manglik dosha | manglik-dosha-calculator | flame | #dc2626
Birth star | nakshatra-calculator | star | #16a34a
Numerology | numerology | hash | #ea580c
Palmistry | palmistry | eye | #c026d3
Ask a question | yes-or-no-tarot | message | #2563eb
Good dates | muhurat-finder | calendar | #7e4fe0
Tarot reading | tarot | layers | #be123c
Vastu | vastu | home | #0d9488
`.trim().split("\n").map((l) => { const [name, page, icon, tone] = l.split(" | "); return { name, page, icon, tone }; });
