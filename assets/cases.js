/* Invisible Hand: Business cases.
   Short consulting-style cases you play through step by step:
   the brief, an exhibit (chart), YOUR CALL (pick an answer, get instant feedback),
   what really happened, the consultant's tool behind it, and takeaways.
   Real cases use widely reported facts; practice cases say clearly that their numbers are invented.
   Step types: brief, exhibit, call, reveal, tool, takeaway, sizing (calculator), tree (profit detective). */
(function () {
  'use strict';

  /* ---------- small SVG helpers (colours come from the Laws section's lw-* classes) ---------- */
  function T(x, y, t, o) { o = o || {}; return '<text x="' + x + '" y="' + y + '" class="lw-t ' + (o.cls || '') + '" font-size="' + (o.size || 12) + '" text-anchor="' + (o.anchor || 'middle') + '"' + (o.w ? ' font-weight="' + o.w + '"' : '') + '>' + t + '</text>'; }
  function A(cls, d, inner) { return '<g class="' + cls + '" style="--d:' + (d || 0) + 's">' + inner + '</g>'; }
  function svg(inner) { return '<svg class="lw-svg cs-svg" viewBox="0 0 400 220" role="img">' + inner + '</svg>'; }
  // simple bar chart: values with labels; highlight index gets the gold colour
  function bars(spec) {
    var max = Math.max.apply(null, spec.values.map(Math.abs)), n = spec.values.length, w = Math.min(60, 280 / n), gap = (320 - w * n) / (n + 1), base = 175, s = '';
    s += '<line x1="40" y1="' + base + '" x2="370" y2="' + base + '" class="lw-stroke-ink" stroke-width="1.5"/>';
    spec.values.forEach(function (v, i) {
      var h = Math.abs(v) / max * 120, x = 40 + gap + i * (w + gap), cls = spec.hi === i ? 'lw-gold' : (spec.colors && spec.colors[i]) || 'lw-note';
      s += A('a-grow', 0.15 * i, '<rect x="' + x + '" y="' + (base - h) + '" width="' + w + '" height="' + h + '" rx="3" class="' + cls + '"/>');
      s += A('a-fade', 0.15 * i + 0.4, T(x + w / 2, base - h - 6, (spec.fmt ? spec.fmt(v) : v), { size: 12, w: 700 }));
      s += T(x + w / 2, base + 16, spec.labels[i], { size: 11, cls: 'lw-t-muted' });
    });
    if (spec.title) s += T(205, 22, spec.title, { size: 13, w: 700 });
    return svg(s);
  }
  function line(spec) {
    var vs = spec.values, max = Math.max.apply(null, vs), min = Math.min.apply(null, vs), lo = min - (max - min) * 0.25, hi = max + (max - min) * 0.15, n = vs.length;
    var X = function (i) { return 50 + i * (300 / (n - 1)); }, Y = function (v) { return 175 - (v - lo) / (hi - lo) * 130; };
    var d = vs.map(function (v, i) { return (i ? 'L' : 'M') + X(i).toFixed(1) + ' ' + Y(v).toFixed(1); }).join(' ');
    var s = '<line x1="40" y1="175" x2="370" y2="175" class="lw-stroke-ink" stroke-width="1.5"/>' + '<path d="' + d + '" class="lw-stroke-note a-draw" stroke-width="3" fill="none" pathLength="100"/>';
    vs.forEach(function (v, i) { s += A('a-pop', 0.2 + i * 0.15, '<circle cx="' + X(i) + '" cy="' + Y(v) + '" r="4.5" class="' + (spec.hi === i ? 'lw-gold' : 'lw-note') + '"/>' + T(X(i), Y(v) - 10, spec.fmt ? spec.fmt(v) : v, { size: 11, w: 700 })) + T(X(i), 192, spec.labels[i], { size: 10.5, cls: 'lw-t-muted' }); });
    if (spec.title) s += T(205, 22, spec.title, { size: 13, w: 700 });
    return svg(s);
  }
  function boxes(items, title) { // a little framework diagram: boxes joined left to right
    var w = 330 / items.length, s = title ? T(205, 24, title, { size: 13, w: 700 }) : '';
    items.forEach(function (it, i) {
      var x = 35 + i * w;
      s += A('a-up', i * 0.2, '<rect x="' + (x + 4) + '" y="60" width="' + (w - 18) + '" height="100" rx="10" class="' + (i === items.length - 1 ? 'lw-goldsoft' : 'lw-soft') + ' lw-outline"/>' + T(x + w / 2 - 5, 100, it[0], { size: 13, w: 800 }) + T(x + w / 2 - 5, 122, it[1], { size: 10.5, cls: 'lw-t-muted' }) + (it[2] ? T(x + w / 2 - 5, 138, it[2], { size: 10.5, cls: 'lw-t-muted' }) : ''));
      if (i < items.length - 1) s += '<path d="M' + (x + w - 12) + ' 110 h12" class="lw-stroke-ink" stroke-width="2"/>';
    });
    return svg(s);
  }
  function sCurves() { // innovator's dilemma: the old technology tops out, the new one starts low and overtakes
    return svg('<line x1="40" y1="180" x2="370" y2="180" class="lw-stroke-ink" stroke-width="1.5"/><line x1="40" y1="180" x2="40" y2="30" class="lw-stroke-ink" stroke-width="1.5"/>' +
      T(205, 205, 'Time', { size: 11, cls: 'lw-t-muted' }) + T(22, 105, 'Quality', { size: 11, cls: 'lw-t-muted' }) +
      '<path d="M45 170 C110 165 140 70 230 62 S330 58 365 57" class="lw-stroke-note a-draw" stroke-width="3" fill="none" pathLength="100"/>' +
      '<path d="M150 178 C230 176 260 110 300 60 S350 30 368 28" class="lw-stroke-gold a-draw" stroke-width="3" fill="none" pathLength="100" style="--d:.6s;animation-delay:.6s"/>' +
      A('a-fade', 0.5, T(120, 150, 'Old technology', { size: 11, w: 700 })) + A('a-fade', 1.2, T(320, 110, 'New technology', { size: 11, w: 700, cls: 'lw-t-gold' })) +
      A('a-pop', 1.6, '<circle cx="290" cy="68" r="7" class="lw-red"/>' + T(290, 50, 'they cross', { size: 10.5, w: 700, cls: 'lw-t-red' })));
  }

  /* ---------- the cases ---------- */
  var CASES = [
  {
    id: 'blockbuster', title: 'Blockbuster and the $50 million offer', company: 'Blockbuster vs Netflix', year: '2000', kind: 'real', level: 'Beginner', minutes: 6, topic: 'growth',
    hook: 'A tiny, loss-making DVD-by-mail start-up asks the video-rental giant to buy it. Would you?',
    hookGz: 'Small start-up: "buy us for $50M?" Giant: "lol no." Was that smart?',
    steps: [
      { t: 'brief', h: 'The situation', body: 'It\'s 2000. Blockbuster is the giant of home entertainment, with thousands of video stores across the world and a big business in late fees. Netflix is a small start-up that posts DVDs to people\'s homes. It is losing money. Its founders fly to Dallas and offer to sell Netflix to Blockbuster for $50 million.',
        facts: ['Blockbuster: thousands of stores, profitable, famous brand', 'Netflix: a few hundred thousand subscribers, losing money', 'The internet is growing fast, but broadband is still rare'] },
      { t: 'exhibit', h: 'Exhibit: two very different businesses', chart: function () { return boxes([['Blockbuster', 'stores + late fees', 'pay per rental'], ['Netflix', 'mail + website', 'monthly subscription, no late fees']], 'Two business models'); },
        note: 'Late fees were a big money-maker for Blockbuster, and the thing customers disliked most. Netflix\'s pitch was "no late fees, ever".' },
      { t: 'call', h: 'Your call: you are Blockbuster\'s CEO', q: 'What do you do with the $50 million offer?',
        options: [
          { text: 'Buy Netflix and let it run the online side of the business', correct: true, why: 'A cheap option on the future. Even if most bets like this fail, the cost was tiny next to Blockbuster\'s size, and it protected against a business model that attacked its weak spot (late fees).' },
          { text: 'Pass: it\'s a small, loss-making niche business', correct: false, why: 'This is what Blockbuster did. It looked sensible at the time, which is exactly why this case is famous.' },
          { text: 'Pass, and copy the idea later if it ever takes off', correct: false, why: 'Blockbuster did try this (Blockbuster Online, 2004), but by then Netflix had years of lead, data and loyal subscribers. Copying late is much harder than it looks.' }
        ] },
      { t: 'reveal', h: 'What really happened', body: 'Blockbuster turned the offer down. It launched its own online service in 2004 and dropped late fees in 2005, but Netflix kept growing and moved into streaming in 2007. Blockbuster filed for bankruptcy in 2010. Netflix went on to be worth hundreds of billions of dollars.',
        timeline: [['2000', 'Netflix offered for $50M; Blockbuster says no'], ['2004', 'Blockbuster Online launches'], ['2007', 'Netflix starts streaming'], ['2010', 'Blockbuster files for bankruptcy']] },
      { t: 'tool', h: 'Consultant\'s toolkit: disruptive innovation', diagram: sCurves,
        body: 'Clayton Christensen called this the "innovator\'s dilemma". New technology often starts worse and serves a small niche, so market leaders sensibly ignore it, until it improves and overtakes them. The leader\'s best customers and profits are exactly what make it slow to switch.' },
      { t: 'takeaway', h: 'Takeaways', points: ['A cheap bet on a threatening business model can be worth more than it looks', 'Profits you depend on (like late fees) can blind you to what customers hate', 'Ask: "What would put us out of business?", and look at small, odd competitors'],
        further: [{ t: 'Bower & Christensen (1995), Disruptive Technologies: Catching the Wave, HBR', u: 'https://hbr.org/1995/01/disruptive-technologies-catching-the-wave' }] }
    ]
  },
  {
    id: 'netflix-price', title: 'Netflix\'s 60% price rise', company: 'Netflix', year: '2011', kind: 'real', level: 'Intermediate', minutes: 6, topic: 'supply-demand',
    hook: 'Netflix splits DVDs and streaming into two plans. For many customers, the price jumps 60% overnight.',
    hookGz: 'Netflix raised prices 60% overnight. Guess how that went.',
    steps: [
      { t: 'brief', h: 'The situation', body: 'In 2011 Netflix wants to move customers from DVDs by mail to streaming, which is cheaper to run and is the future. Until now, one plan at $9.99 a month gave you both. In July it announces two separate plans of $7.99 each. Anyone who wants both now pays $15.98.',
        facts: ['About 24.6 million US subscribers', 'Streaming is growing fast; DVDs are costly to post', 'Customers love the old all-in-one plan'] },
      { t: 'exhibit', h: 'Exhibit: price for DVDs + streaming', chart: function () { return bars({ labels: ['Before (2011)', 'After the change'], values: [9.99, 15.98], hi: 1, fmt: function (v) { return '$' + v.toFixed(2); }, title: 'Monthly price, US' }); },
        note: 'An increase of 60% for anyone who kept both services.' },
      { t: 'call', h: 'Your call: predict the reaction', q: 'What happens to US subscribers in the next quarter?',
        options: [
          { text: 'Almost nobody leaves: Netflix is too good to quit', correct: false, why: 'Customers had cheaper alternatives (and piracy). A sudden, large rise invites people to check them.' },
          { text: 'A big backlash: subscribers leave and the share price falls sharply', correct: true, why: 'Price matters, but so does how a change feels. A sudden 60% rise, badly explained, made loyal customers angry.' },
          { text: 'Subscribers grow faster, because people like the choice', correct: false, why: 'More choice helped a few, but most customers just saw a higher bill for the same thing.' }
        ] },
      { t: 'exhibit', h: 'Exhibit: what followed', chart: function () { return line({ labels: ['Jun 2011', 'Sep 2011'], values: [24.6, 23.8], hi: 1, fmt: function (v) { return v + 'M'; }, title: 'US subscribers (millions)' }); },
        note: 'About 800,000 US subscribers left in one quarter, and the share price fell by roughly three quarters from its July high. Netflix then announced it would rename the DVD service "Qwikster", and dropped the plan within weeks after more anger.' },
      { t: 'reveal', h: 'What really happened', body: 'Netflix\'s CEO apologised publicly. The split stayed, but Qwikster was cancelled. In the long run the bet on streaming paid off: subscribers came back and grew enormously. The lesson was not "never raise prices", it was "how you do it matters".',
        timeline: [['Jul 2011', 'Price split announced'], ['Sep 2011', '"Qwikster" announced'], ['Oct 2011', 'Qwikster cancelled; ~800k US subscribers lost'], ['2012+', 'Streaming grows; subscribers recover']] },
      { t: 'tool', h: 'Consultant\'s toolkit: price elasticity', diagram: function () { return boxes([['Elastic', 'big drop in demand', 'when prices rise'], ['Inelastic', 'demand barely moves', 'essentials, no substitutes']], 'How much do people react to price?'); },
        body: 'Price elasticity measures how strongly demand reacts to price. It\'s higher when there are substitutes, when the product is a big part of the budget, and when a rise feels unfair. Phasing changes in and explaining them well lowers the reaction.' },
      { t: 'takeaway', h: 'Takeaways', points: ['Customers react to how a price change feels, not just the number', 'Big moves are safer phased in and clearly explained', 'A painful short-term change can still be right for the long term'] }
    ]
  },
  {
    id: 'lego', title: 'How LEGO was saved', company: 'LEGO Group', year: '2004', kind: 'real', level: 'Beginner', minutes: 5, topic: 'corporate',
    hook: 'The world\'s favourite toy brick is losing money fast. Do you grow into new things, or shrink back to basics?',
    hookGz: 'LEGO was nearly broke. Expand into everything, or get back to bricks?',
    steps: [
      { t: 'brief', h: 'The situation', body: 'By 2003 LEGO is in serious trouble. It has expanded into theme parks, clothing, video games and TV, and makes thousands of different brick shapes. Sales are falling, it\'s losing large amounts of money, and there are fears the family-owned company could be sold.',
        facts: ['Thousands of unique brick shapes, many used in just one set', 'Theme parks, clothes and games far from the core product', 'A young new CEO, Jørgen Vig Knudstorp, takes over in 2004'] },
      { t: 'exhibit', h: 'Exhibit: too many different pieces', chart: function () { return bars({ labels: ['Before the turnaround', 'After'], values: [12900, 7000], hi: 1, fmt: function (v) { return v.toLocaleString('en-US'); }, title: 'Unique brick shapes, roughly' }); },
        note: 'Every new shape needs its own mould and stock. Complexity was quietly eating the profits.' },
      { t: 'call', h: 'Your call: you are the new CEO', q: 'What is your strategy?',
        options: [
          { text: 'Expand further: more theme parks, clothing and games', correct: false, why: 'More side businesses meant more complexity and cash drain, which was the problem in the first place.' },
          { text: 'Cut complexity and focus on the core brick', correct: true, why: 'LEGO sold control of its theme parks, cut the number of pieces roughly in half, and refocused on what made it special.' },
          { text: 'Sell the company to a bigger toy maker', correct: false, why: 'This was discussed, but the owners chose a turnaround instead, and it worked.' }
        ] },
      { t: 'reveal', h: 'What really happened', body: 'LEGO sold control of Legoland to Merlin Entertainments in 2005, cut costs and pieces, and listened closely to its fans. Within a decade it had become one of the world\'s largest and most profitable toy companies, overtaking Mattel by revenue in 2014.',
        timeline: [['2003–04', 'Heavy losses'], ['2004', 'Knudstorp becomes CEO'], ['2005', 'Theme parks sold to Merlin'], ['2014', 'Overtakes Mattel by revenue']] },
      { t: 'tool', h: 'Consultant\'s toolkit: focus and the 80/20 rule', diagram: function () { return bars({ labels: ['Top 20% of products', 'Other 80%'], values: [80, 20], hi: 0, fmt: function (v) { return v + '% of profit'; }, title: 'A typical pattern (Pareto)' }); },
        body: 'In many firms a small share of products makes most of the profit (the Pareto principle). Mapping which products, customers and activities really make money often shows that cutting is the fastest route back to health.' },
      { t: 'takeaway', h: 'Takeaways', points: ['Growth into unrelated areas can hide a weak core', 'Complexity has costs that rarely show up on one line of the accounts', 'Know what makes you special, and protect it'] }
    ]
  },
  {
    id: 'kodak', title: 'Kodak invented the digital camera', company: 'Kodak', year: '1975', kind: 'real', level: 'Intermediate', minutes: 5, topic: 'corporate',
    hook: 'Your engineer builds the first digital camera. It could destroy your hugely profitable film business. What now?',
    hookGz: 'Kodak literally invented digital cameras... and then went bankrupt. How?',
    steps: [
      { t: 'brief', h: 'The situation', body: 'In 1975 Kodak engineer Steven Sasson builds the first digital camera. It weighs about 4 kg and takes 23 seconds to record one black-and-white photo. Meanwhile Kodak dominates film, selling the large majority of film used in the US and earning big profits on every roll developed.',
        facts: ['Film and processing are hugely profitable', 'Early digital photos are poor quality', 'Digital needs no film, the very thing Kodak makes money on'] },
      { t: 'call', h: 'Your call: it\'s 1975', q: 'What do you do with the invention?',
        options: [
          { text: 'Back digital hard, even though it will eat into film sales', correct: true, why: 'Hard to do and costly at first, but someone was going to make film obsolete. Better that it\'s you.' },
          { text: 'Protect film: digital is too poor to matter for years', correct: false, why: 'Roughly what Kodak did. It was true for a long time, until suddenly it wasn\'t.' },
          { text: 'Shelve the patent and hope no one else gets there', correct: false, why: 'Technology rarely waits. Others developed digital photography anyway.' }
        ] },
      { t: 'tool', h: 'Consultant\'s toolkit: cannibalisation', diagram: sCurves,
        body: 'Cannibalisation is when a new product eats the sales of your existing one. Firms resist it because the old business is still profitable. But if a better technology is coming anyway, it\'s usually wiser to cannibalise yourself than let a competitor do it.' },
      { t: 'reveal', h: 'What really happened', body: 'Kodak did develop digital products and held key patents, but it kept its focus on film. When digital cameras and then smartphones took over in the 2000s, film sales collapsed. Kodak filed for bankruptcy in January 2012 and later re-emerged as a much smaller company.',
        timeline: [['1975', 'First digital camera built at Kodak'], ['2000s', 'Digital cameras, then phones, replace film'], ['2012', 'Kodak files for bankruptcy']] },
      { t: 'takeaway', h: 'Takeaways', points: ['Inventing something isn\'t enough: you have to be willing to bet on it', 'Today\'s profits can be the reason you miss tomorrow\'s market', 'Ask "if we weren\'t already in this business, would we enter it now?"'] }
    ]
  },
  {
    id: 'coffee-tashkent', title: 'How much coffee does Tashkent drink?', company: 'Market sizing', year: 'Practice', kind: 'practice', level: 'Beginner', minutes: 5, topic: 'scarcity',
    hook: 'A classic consulting interview question. No internet, just logic. Estimate the market for takeaway coffee in Tashkent.',
    hookGz: 'The classic interview question. Estimate it with logic, no Googling.',
    steps: [
      { t: 'brief', h: 'The question', body: 'A coffee chain is thinking of opening in Tashkent and asks you: "How big is the market for café and takeaway coffee?" In a real interview you can\'t look it up. You build an estimate step by step, out loud, and check that it makes sense.',
        facts: ['Tashkent has about 3 million people', 'There is no single right answer', 'Clear logic matters more than the final number'] },
      { t: 'call', h: 'Your call: how do you start?', q: 'Which first step is best?',
        options: [
          { text: 'Start with the population and break it down into coffee drinkers', correct: true, why: 'That\'s a top-down estimate: start big and narrow down with clear assumptions you can explain and adjust.' },
          { text: 'Guess a number that feels right', correct: false, why: 'Interviewers want to see your reasoning, not a lucky guess.' },
          { text: 'Say it can\'t be done without data', correct: false, why: 'Estimating under uncertainty is exactly the skill being tested.' }
        ] },
      { t: 'sizing', h: 'Build your estimate', body: 'Move the sliders to set your assumptions. The estimate updates as you go. Then ask yourself: does the answer make sense?' },
      { t: 'tool', h: 'Consultant\'s toolkit: top-down vs bottom-up', diagram: function () { return boxes([['Top-down', 'start from', 'the population'], ['Bottom-up', 'cafés × cups', 'per café per day'], ['Sense-check', 'do both', 'roughly agree?']], 'Two routes to an estimate'); },
        body: 'Top-down starts from the whole population and narrows it. Bottom-up counts the supply: how many cafés, and how many cups each sells a day. Good consultants do both and check they roughly match.' },
      { t: 'takeaway', h: 'Takeaways', points: ['Break a big unknown into small, sensible guesses', 'State your assumptions so others can challenge them', 'Always sense-check the final number'] }
    ]
  },
  {
    id: 'bakery', title: 'The Samarkand bakery profit puzzle', company: 'Profitability case', year: 'Practice', kind: 'practice', level: 'Intermediate', minutes: 6, topic: 'corporate',
    hook: 'A family bakery\'s profit has fallen 60% in a year. Be the detective: find out why.',
    hookGz: 'Bakery profits crashed 60%. Play detective and find the culprit.',
    steps: [
      { t: 'brief', h: 'The situation', body: 'A family bakery in Samarkand made a profit of 100 million so\'m last year. This year it made only 40 million. The owners are worried and ask you to find out why, and what to do. (This is a practice case: the bakery and numbers are invented.)',
        facts: ['Profit fell from 100M to 40M so\'m', 'The owners think "customers must be leaving"', 'You have their accounts for both years'] },
      { t: 'tool', h: 'Consultant\'s toolkit: the profitability tree', diagram: function () { return svg(
          A('a-pop', 0, '<rect x="150" y="20" width="100" height="34" rx="8" class="lw-gold"/>' + T(200, 42, 'Profit', { size: 13, w: 800, cls: 'lw-t-paper' })) +
          '<path d="M200 54 v14 M110 68 h180 M110 68 v12 M290 68 v12" class="lw-stroke-ink" stroke-width="1.5" fill="none"/>' +
          A('a-up', 0.3, '<rect x="60" y="80" width="100" height="32" rx="8" class="lw-note"/>' + T(110, 101, 'Revenue', { size: 12, w: 700, cls: 'lw-t-paper' }) + '<rect x="240" y="80" width="100" height="32" rx="8" class="lw-red"/>' + T(290, 101, 'Costs', { size: 12, w: 700, cls: 'lw-t-paper' })) +
          '<path d="M110 112 v12 M70 124 h80 M70 124 v10 M150 124 v10 M290 112 v12 M250 124 h80 M250 124 v10 M330 124 v10" class="lw-stroke-ink" stroke-width="1.5" fill="none"/>' +
          A('a-up', 0.6, ['Price', 'Volume'].map(function (t, i) { return '<rect x="' + (40 + i * 80) + '" y="134" width="64" height="28" rx="7" class="lw-soft lw-outline"/>' + T(72 + i * 80, 152, t, { size: 11, w: 700 }); }).join('') +
            ['Variable', 'Fixed'].map(function (t, i) { return '<rect x="' + (220 + i * 80) + '" y="134" width="64" height="28" rx="7" class="lw-soft lw-outline"/>' + T(252 + i * 80, 152, t, { size: 11, w: 700 }); }).join('')) +
          A('a-fade', 1, T(200, 195, 'Profit = (Price × Volume) − (Variable costs + Fixed costs)', { size: 11, cls: 'lw-t-muted' }))); },
        body: 'Don\'t guess: split the problem into parts that don\'t overlap and together cover everything. Profit is revenue minus costs. Revenue is price times volume; costs are variable (per loaf) and fixed (rent, salaries). Check each branch with data.' },
      { t: 'tree', h: 'Investigate: click each branch', body: 'Click a box to see what the accounts say. Find the branch that explains most of the fall.' },
      { t: 'call', h: 'Your call: what do you recommend?', q: 'Flour (the biggest variable cost) has gone up 40%. What should the bakery do first?',
        options: [
          { text: 'Spend on advertising to win customers back', correct: false, why: 'Volume barely fell. Customers weren\'t really the problem, so this treats the wrong branch.' },
          { text: 'Lock in a flour supply contract and raise bread prices a little', correct: true, why: 'This targets the real cause: variable cost per loaf. A fixed-price contract cuts the risk, and a small price rise passes on part of the cost.' },
          { text: 'Move to a cheaper shop to cut rent', correct: false, why: 'Fixed costs didn\'t change, and moving could lose loyal customers.' }
        ] },
      { t: 'takeaway', h: 'Takeaways', points: ['Structure the problem before you jump to an answer', 'The owner\'s first guess ("customers are leaving") was wrong: always check the data', 'Fix the cause, not the symptom'] }
    ]
  }
  ];

  /* ---------- the bakery's (invented) accounts for the profit tree ---------- */
  var TREE = [
    { k: 'price', label: 'Price', last: '5,000 so\'m a loaf', now: '5,000 so\'m a loaf', verdict: 'No change.', culprit: false },
    { k: 'volume', label: 'Volume', last: '200,000 loaves', now: '195,000 loaves', verdict: 'Down only 2.5%, which costs about 12M so\'m of profit. Customers aren\'t really leaving.', culprit: false },
    { k: 'variable', label: 'Variable costs', last: '2,500 so\'m a loaf (flour, energy)', now: '2,740 so\'m a loaf', verdict: 'Up almost 10% per loaf, mainly because flour prices rose about 40%. That alone costs about 47M so\'m a year, most of the 60M fall. Found it!', culprit: true },
    { k: 'fixed', label: 'Fixed costs', last: '400M so\'m (rent, staff)', now: '400M so\'m', verdict: 'No change.', culprit: false }
  ];

  /* ---------- rendering ---------- */
  var BY = {}; CASES.forEach(function (c) { BY[c.id] = c; });
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function store(k, v) { try { if (v === undefined) return JSON.parse(localStorage.getItem('ih:cases:' + k) || 'null'); localStorage.setItem('ih:cases:' + k, JSON.stringify(v)); } catch (e) { return null; } }
  function track(name, once) { try { document.dispatchEvent(new CustomEvent('ih:track', { detail: { name: name, once: once } })); } catch (e) { /* old browser */ } }
  var STEP_NAMES = { brief: 'Brief', exhibit: 'Data', call: 'Your call', reveal: 'What happened', tool: 'Toolkit', takeaway: 'Takeaways', sizing: 'Estimate', tree: 'Investigate' };

  function renderList(el, ctx) {
    var L = ctx.L, done = store('done') || {};
    var html = '<div class="section-head" style="margin-top:8px"><div><span class="eyebrow">' + esc(L('Business cases', 'Business cases')) + '</span>' +
      '<h1 style="font-size:clamp(34px,5vw,56px);font-weight:800;letter-spacing:-.035em;margin-top:8px">' + esc(L('You\'re the consultant', 'You\'re the consultant')) + '</h1>' +
      '<p>' + esc(L('Real business decisions and classic interview cases. Read the brief, study the data, make your call, then see what really happened and the tool consultants use.', 'Real business drama + interview classics. Make the call, then see what actually happened.')) + '</p></div>' +
      '<span class="pill gold">' + Object.keys(done).filter(function (k) { return BY[k]; }).length + ' / ' + CASES.length + ' ' + esc(L('solved', 'solved')) + '</span></div><div class="cs-grid">';
    CASES.forEach(function (c, i) {
      var d = done[c.id];
      html += '<a class="cs-card" href="#case-' + c.id + '"><div class="cs-cardtop"><span class="cs-num">' + String(i + 1).padStart(2, '0') + '</span><span class="pill ' + (c.kind === 'real' ? 'note' : 'gold') + '">' + esc(c.kind === 'real' ? L('Real case', 'Real case') : L('Practice case', 'Practice case')) + '</span></div>' +
        '<span class="cs-co">' + esc(c.company) + ' · ' + esc(c.year) + '</span><h3>' + esc(c.title) + '</h3><p>' + esc(L(c.hook, c.hookGz)) + '</p>' +
        '<div class="cs-meta"><span>' + esc(c.level) + '</span><span>~' + c.minutes + ' min</span>' + (d ? '<span class="cs-done">✓ ' + esc(L('solved', 'solved')) + (d.right != null ? ' · ' + d.right + '/' + d.calls + ' ' + esc(L('calls right', 'right')) : '') + '</span>' : '') + '</div></a>';
    });
    html += '</div>' + communityBlock(L);
    el.innerHTML = html;
  }

  function communityBlock(L) {
    var clubs = (window.IH_COMMUNITY && window.IH_COMMUNITY.clubs) || [];
    if (!clubs.length) return '';
    return '<div class="section"><div class="section-head"><div><h2>' + esc(L('Practise with others', 'Find your people')) + '</h2><p>' + esc(L('Student clubs that run case competitions, workshops and events.', 'Clubs doing case comps and events. Join in.')) + '</p></div></div><div class="cs-clubs">' +
      clubs.map(function (c) {
        return '<div class="cs-club"><b>' + esc(c.name) + '</b><span>' + esc(c.about || '') + '</span><div class="cs-clublinks">' +
          (c.links || []).map(function (l) { return '<a href="' + esc(l.u) + '" target="_blank" rel="noopener">' + esc(l.t) + ' ↗</a>'; }).join('') + '</div></div>';
      }).join('') + '</div></div>';
  }

  function renderCase(el, id, ctx) {
    var c = BY[id], L = ctx.L; if (!c) { location.hash = '#cases'; return; }
    var i = 0, answers = {}, idx = CASES.indexOf(c), next = CASES[(idx + 1) % CASES.length];
    var topic = ctx.topics[c.topic];
    el.innerHTML = '<div class="crumbs"><a href="#cases">' + esc(L('Cases', 'Cases')) + '</a><span>/</span><span>' + esc(c.company) + '</span></div>' +
      '<div class="cs-head"><div><span class="cs-co">' + esc(c.company) + ' · ' + esc(c.year) + '</span><h1 class="lw-title">' + esc(c.title) + '</h1><p class="tldr lw-def">' + esc(L(c.hook, c.hookGz)) + '</p></div></div>' +
      '<ol class="cs-steps" id="csSteps">' + c.steps.map(function (s, k) { return '<li data-k="' + k + '"><span>' + (k + 1) + '</span>' + esc(STEP_NAMES[s.t]) + '</li>'; }).join('') + '</ol>' +
      '<div class="cs-card-step" id="csBody" aria-live="polite"></div>' +
      '<div class="lw-controls cs-controls"><button type="button" class="btn" id="csPrev">← ' + esc(L('Back', 'Back')) + '</button><button type="button" class="btn primary" id="csNext">' + esc(L('Next', 'Next')) + ' →</button></div>' +
      '<div class="cs-after" id="csAfter" hidden><div class="panel"><span class="eyebrow">' + esc(L('Keep going', 'Next up')) + '</span>' +
        (topic ? '<a class="link-btn" href="#topic-' + c.topic + '">' + esc(L('Related topic', 'Related topic')) + ': ' + esc(topic.title) + ' →</a>' : '') +
        '<a class="link-btn" href="#case-' + next.id + '">' + esc(L('Next case', 'Next case')) + ': ' + esc(next.title) + ' →</a></div></div>';

    var body = el.querySelector('#csBody');
    function stepHTML(s) {
      var h = '<span class="eyebrow">' + esc(STEP_NAMES[s.t]) + '</span><h2>' + esc(s.h) + '</h2>';
      if (s.t === 'brief') h += '<p class="cs-text">' + esc(s.body) + '</p><ul class="cs-facts">' + s.facts.map(function (f) { return '<li>' + esc(f) + '</li>'; }).join('') + '</ul>';
      if (s.t === 'exhibit') h += '<div class="cs-exhibit">' + s.chart() + '</div><p class="cs-note">' + esc(s.note) + '</p>';
      if (s.t === 'call') h += '<p class="cs-q">' + esc(s.q) + '</p><div class="cs-options">' + s.options.map(function (o, k) { return '<button type="button" class="cs-opt" data-o="' + k + '"><span>' + String.fromCharCode(65 + k) + '</span>' + esc(o.text) + '</button>'; }).join('') + '</div><div class="cs-why" id="csWhy" hidden></div>';
      if (s.t === 'reveal') h += '<p class="cs-text">' + esc(s.body) + '</p><div class="cs-timeline">' + s.timeline.map(function (t) { return '<div><b>' + esc(t[0]) + '</b><span>' + esc(t[1]) + '</span></div>'; }).join('') + '</div>';
      if (s.t === 'tool') h += '<div class="cs-exhibit">' + s.diagram() + '</div><p class="cs-text">' + esc(s.body) + '</p>';
      if (s.t === 'takeaway') h += '<ul class="cs-take">' + s.points.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ul>' + (s.further ? '<p class="cs-note">' + s.further.map(function (f) { return '<a class="link-btn" href="' + esc(f.u) + '" target="_blank" rel="noopener">' + esc(f.t) + ' ↗</a>'; }).join('') + '</p>' : '');
      if (s.t === 'sizing') h += '<p class="cs-text">' + esc(s.body) + '</p>' + sizingHTML();
      if (s.t === 'tree') h += '<p class="cs-text">' + esc(s.body) + '</p><div class="cs-tree">' + TREE.map(function (n) { return '<button type="button" class="cs-node" data-n="' + n.k + '"><b>' + esc(n.label) + '</b><span>' + esc(L('Click to check', 'Tap to check')) + '</span></button>'; }).join('') + '</div><div class="cs-why" id="csTreeOut" hidden></div>';
      return h;
    }
    function show(k) {
      i = Math.max(0, Math.min(c.steps.length - 1, k));
      var s = c.steps[i];
      body.innerHTML = stepHTML(s);
      Array.prototype.forEach.call(el.querySelectorAll('#csSteps li'), function (li, j) { li.className = j < i ? 'done' : j === i ? 'on' : ''; });
      el.querySelector('#csPrev').disabled = i === 0;
      var last = i === c.steps.length - 1;
      el.querySelector('#csNext').textContent = last ? L('Finish', 'Done') + ' ✓' : L('Next', 'Next') + ' →';
      // a decision must be made before moving on
      el.querySelector('#csNext').disabled = s.t === 'call' && answers[i] == null;
      if (s.t === 'call') wireCall(s);
      if (s.t === 'sizing') wireSizing();
      if (s.t === 'tree') wireTree();
      if (answers[i] != null && s.t === 'call') revealCall(s, answers[i]);
      try { document.dispatchEvent(new CustomEvent('ih:chain', { detail: { idx: i, n: 9999, id: 'case-' + c.id, title: c.title } })); } catch (e) { /* old browser */ }
    }
    function revealCall(s, k) {
      var o = s.options[k], why = el.querySelector('#csWhy');
      Array.prototype.forEach.call(el.querySelectorAll('.cs-opt'), function (b, j) { b.disabled = true; if (s.options[j].correct) b.classList.add('right'); if (j === k && !o.correct) b.classList.add('wrong'); });
      why.hidden = false;
      why.innerHTML = '<b>' + esc(o.correct ? L('Good call.', 'W call.') : L('Not quite.', 'Not quite.')) + '</b> ' + esc(o.why);
      el.querySelector('#csNext').disabled = false;
    }
    function wireCall(s) {
      Array.prototype.forEach.call(el.querySelectorAll('.cs-opt'), function (b) {
        b.onclick = function () {
          var k = +b.dataset.o; answers[i] = k; revealCall(s, k);
          try { document.dispatchEvent(new CustomEvent('ih:quiz', { detail: { correct: s.options[k].correct, answered: 1, right: s.options[k].correct ? 1 : 0, total: 2, title: c.title, id: 'case-' + c.id } })); } catch (e) { /* old browser */ }
        };
      });
    }
    function wireTree() {
      var out = el.querySelector('#csTreeOut'), found = false;
      Array.prototype.forEach.call(el.querySelectorAll('.cs-node'), function (b) {
        b.onclick = function () {
          var n = TREE.filter(function (x) { return x.k === b.dataset.n; })[0];
          b.classList.add(n.culprit ? 'culprit' : 'checked');
          b.querySelector('span').textContent = n.culprit ? L('The culprit!', 'Found it!') : L('Checked', 'Checked');
          out.hidden = false;
          out.innerHTML = '<b>' + esc(n.label) + ':</b> ' + esc(L('last year', 'last year')) + ' ' + esc(n.last) + ' → ' + esc(L('this year', 'this year')) + ' ' + esc(n.now) + '. ' + esc(n.verdict);
          if (n.culprit && !found) { found = true; try { document.dispatchEvent(new CustomEvent('ih:quiz', { detail: { correct: true, answered: 1, right: 1, total: 2 } })); } catch (e) { /* ignore */ } }
        };
      });
    }
    el.querySelector('#csPrev').onclick = function () { show(i - 1); };
    el.querySelector('#csNext').onclick = function () {
      if (i < c.steps.length - 1) { show(i + 1); window.scrollTo({ top: el.querySelector('#csSteps').getBoundingClientRect().top + window.scrollY - 90, behavior: 'smooth' }); return; }
      // finished: remember it and show what's next
      var calls = 0, right = 0;
      c.steps.forEach(function (s, k) { if (s.t === 'call') { calls++; if (answers[k] != null && s.options[answers[k]].correct) right++; } });
      var done = store('done') || {}; done[c.id] = { right: right, calls: calls }; store('done', done);
      track('case-finished/' + c.id, true);
      el.querySelector('#csAfter').hidden = false;
      el.querySelector('#csNext').textContent = L('Solved', 'Solved') + ' ✓'; el.querySelector('#csNext').disabled = true;
      body.insertAdjacentHTML('beforeend', '<div class="cs-score">' + esc(L('Case solved!', 'Case closed!')) + ' ' + right + ' / ' + calls + ' ' + esc(L('calls right', 'calls right')) + '</div>');
      try { document.dispatchEvent(new CustomEvent('ih:quiz', { detail: { correct: true, answered: 2, right: 2, total: 2, title: c.title, id: 'case-' + c.id } })); } catch (e) { /* ignore */ }
    };
    show(0);
  }

  /* ---------- market sizing calculator ---------- */
  var SZ = [
    { k: 'pop', label: 'People in Tashkent', min: 2.5, max: 3.5, step: 0.1, v: 3.0, fmt: function (v) { return v.toFixed(1) + ' million'; } },
    { k: 'adults', label: 'Share who are adults (15+)', min: 50, max: 85, step: 1, v: 70, fmt: function (v) { return v + '%'; } },
    { k: 'drink', label: 'Adults who buy café coffee', min: 5, max: 50, step: 1, v: 20, fmt: function (v) { return v + '%'; } },
    { k: 'cups', label: 'Cups each per week', min: 1, max: 10, step: 0.5, v: 3, fmt: function (v) { return v + ' cups'; } },
    { k: 'price', label: 'Average price per cup', min: 10000, max: 45000, step: 1000, v: 25000, fmt: function (v) { return v.toLocaleString('en-US') + ' so\'m'; } }
  ];
  function sizingHTML() {
    return '<div class="cs-sizing"><div class="cs-sliders">' + SZ.map(function (s) {
      return '<label for="sz-' + s.k + '"><span class="lrow">' + esc(s.label) + '<b id="szv-' + s.k + '">' + esc(s.fmt(s.v)) + '</b></span><input type="range" id="sz-' + s.k + '" min="' + s.min + '" max="' + s.max + '" step="' + s.step + '" value="' + s.v + '"></label>';
    }).join('') + '</div><div class="cs-result" id="szOut"></div></div>';
  }
  function wireSizing() {
    function upd() {
      var v = {}; SZ.forEach(function (s) { v[s.k] = +document.getElementById('sz-' + s.k).value; s.v = v[s.k]; document.getElementById('szv-' + s.k).textContent = s.fmt(v[s.k]); });
      var drinkers = v.pop * 1e6 * v.adults / 100 * v.drink / 100, perDay = drinkers * v.cups / 7, yearSom = perDay * 365 * v.price;
      var fx = window.IH_COUNTRIES && window.IH_COUNTRIES.countries && window.IH_COUNTRIES.countries.UZB && window.IH_COUNTRIES.countries.UZB.fxNow;
      var usd = fx && fx.r ? yearSom / fx.r : null;
      var big = function (n) { return n >= 1e12 ? (n / 1e12).toFixed(2) + ' trillion' : n >= 1e9 ? (n / 1e9).toFixed(1) + ' billion' : n >= 1e6 ? (n / 1e6).toFixed(1) + ' million' : Math.round(n).toLocaleString('en-US'); };
      document.getElementById('szOut').innerHTML =
        '<div><span>Coffee drinkers</span><b>' + Math.round(drinkers).toLocaleString('en-US') + '</b></div>' +
        '<div><span>Cups a day</span><b>' + Math.round(perDay).toLocaleString('en-US') + '</b></div>' +
        '<div class="cs-big"><span>Market a year</span><b>' + big(yearSom) + ' so\'m</b>' + (usd ? '<em>≈ $' + big(usd) + ' at today\'s rate</em>' : '') + '</div>' +
        '<p class="cs-note">Sense-check: ' + Math.round(perDay).toLocaleString('en-US') + ' cups a day across, say, 600 cafés is about ' + Math.round(perDay / 600) + ' cups per café per day. Does that sound realistic for a busy café?</p>';
    }
    SZ.forEach(function (s) { document.getElementById('sz-' + s.k).addEventListener('input', upd); });
    upd();
  }

  window.IH_CASES = { list: CASES, renderList: renderList, renderCase: renderCase };
})();
