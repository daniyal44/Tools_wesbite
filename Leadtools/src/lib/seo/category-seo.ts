export interface CategorySeoEntry {
  intro: string;
  keywords: string[];
  faqs: { question: string; answer: string }[];
}

/**
 * Per-category SEO/AEO/GEO copy for the 30 active category hubs.
 * Each intro and FAQ set is unique to its category (no boilerplate blocks),
 * visible on the page, and mirrored into structured data.
 */
export const CATEGORY_SEO: Record<string, CategorySeoEntry> = {
  image: {
    intro:
      'Work with photos and graphics without an upload queue: convert between PNG, JPG, WebP, AVIF, HEIC and ICO, resize, crop, compress, compare, watermark, generate memes and extract palettes. Most image tasks run in your browser using the HTML5 Canvas API.',
    keywords: ['image tools', 'image converter', 'image compressor', 'resize image online', 'png to jpg', 'webp converter'],
    faqs: [
      { question: 'Are my images uploaded to a server?', answer: 'No. Image tools process files locally with the Canvas API unless a page states otherwise.' },
      { question: 'Which image formats are supported?', answer: 'The suite covers PNG, JPG, WebP, AVIF, HEIC, BMP, SVG, ICO and GIF, depending on the specific tool.' },
    ],
  },
  developer: {
    intro:
      'Day-to-day engineering utilities: format and validate JSON, XML, SQL and YAML, decode JWT, test regular expressions, encode Base64 and URLs, generate hashes, inspect HTTP headers and user agents, and design CSS effects. Everything runs locally in the browser.',
    keywords: ['developer tools', 'json formatter', 'regex tester', 'base64 encoder', 'sql formatter', 'css generator'],
    faqs: [
      { question: 'Do developer tools send my code anywhere?', answer: 'No. Formatting, encoding, hashing and regex testing happen in the browser tab.' },
      { question: 'Which data formats can I convert?', answer: 'JSON, YAML, XML, CSV, SQL and TypeScript are supported by dedicated converter and formatter tools.' },
    ],
  },
  calculators: {
    intro:
      'Everyday and business maths in one place: percentages, discounts, tips, loans, EMI, compound interest, SIP, GST, income tax, salary, ROI, margins, BMI, TDEE and more. Each calculator shows its formula and updates instantly.',
    keywords: ['online calculators', 'percentage calculator', 'loan emi calculator', 'bmi calculator', 'compound interest calculator', 'gst calculator'],
    faqs: [
      { question: 'Are these calculators free to use?', answer: 'Yes. All calculators are free, require no account and work in the browser.' },
      { question: 'Can I use the formulas in spreadsheets?', answer: 'Yes. Each calculator displays the formula it applies so you can verify or reuse it.' },
    ],
  },
  text: {
    intro:
      'Shape copy, notes and documents: count words and characters, change letter case, sort and deduplicate lines, compare two texts, extract text, generate lorem ipsum, build Markdown tables and apply bionic or stylish reading formats.',
    keywords: ['text tools', 'word counter', 'case converter', 'text diff', 'remove duplicate lines', 'markdown table generator'],
    faqs: [
      { question: 'Is my text stored anywhere?', answer: 'No. Text transformations run locally in the browser tab and are not sent to an application server.' },
      { question: 'Can I process large documents?', answer: 'Yes, up to your device memory. Very large inputs may be slower on low-memory devices.' },
    ],
  },
  ai: {
    intro:
      'Prompt engineering and writing utilities that run as guided templates in your browser: build better prompts, rewrite repetitive drafts, outline articles, generate bios, hooks, FAQs and SQL/regex starter queries. No model API key is required for these prompt-building tools.',
    keywords: ['ai prompt generator', 'prompt enhancer', 'ai writing tools', 'article outline generator', 'ai utility tools'],
    faqs: [
      { question: 'Do these AI tools call an external model?', answer: 'Each tool page states its executionMode. The prompt and template utilities work locally and do not call a model for you to copy output.' },
      { question: 'Can I use the output commercially?', answer: 'You are responsible for how you use generated text. Review it for accuracy, tone and any applicable policies.' },
    ],
  },
  video: {
    intro:
      'Edit and convert video in the browser: trim and cut clips, crop or rotate frames, change speed, mute or reverse videos, extract frames as images, convert video to GIF, GIF to MP4 and MP4 to MP3, and record your screen. Processing uses FFmpeg WebAssembly on supported devices.',
    keywords: ['video tools', 'video trimmer', 'video to gif', 'mp4 to mp3', 'extract video frames', 'screen recorder'],
    faqs: [
      { question: 'Are my videos uploaded?', answer: 'No. Supported video routes process files locally with FFmpeg WebAssembly.' },
      { question: 'Why is a large video slow or failing?', answer: 'Video decoding is memory heavy. Try a shorter clip or a desktop browser with more free memory.' },
    ],
  },
  seo: {
    intro:
      'Technical and on-page SEO helpers: generate meta tags and Open Graph/Twitter cards, preview SERP snippets, build robots.txt and sitemaps, analyse headings, check canonical tags, clean URLs, generate hreflang and llms.txt files, and inspect keyword density.',
    keywords: ['seo tools', 'meta tag generator', 'serp preview', 'robots txt generator', 'sitemap generator', 'llms txt generator'],
    faqs: [
      { question: 'Do these tools crawl my live website?', answer: 'Most SEO tools analyse the HTML or text you paste rather than fetching a live URL. Check each tool page for its exact behaviour.' },
      { question: 'Can SEO tools guarantee rankings?', answer: 'No. They help you implement technical best practices, but ranking depends on many factors including content and backlinks.' },
    ],
  },
  converters: {
    intro:
      'Convert values and formats quickly: units, currencies, timestamps, data sizes, number bases, Roman numerals, binary text, Morse code, Braille, ROT13, subtitles (SRT/VTT) and HTML to Markdown. Conversions run locally where the source data allows.',
    keywords: ['unit converter', 'currency converter', 'binary to text', 'roman numeral converter', 'morse code translator'],
    faqs: [
      { question: 'Are conversions exact?', answer: 'Mathematical and unit conversions follow standard definitions displayed with the result. Currency conversion depends on the rate source.' },
      { question: 'Does the currency converter need internet?', answer: 'Yes, exchange rates require a live source; other converters work offline in the browser.' },
    ],
  },
  pdf: {
    intro:
      'Manage PDF files privately: merge and split pages, rotate, crop, watermark, number pages, add metadata, compress, protect with a password, convert PDF to images or text, and create PDFs from images or text.',
    keywords: ['pdf tools', 'merge pdf', 'split pdf', 'compress pdf', 'pdf to image', 'pdf to text'],
    faqs: [
      { question: 'Are PDF files uploaded?', answer: 'No. PDF operations run in the browser using pdf-lib and PDF.js.' },
      { question: 'Can scanned PDFs be read as text?', answer: 'No OCR is included. PDF to Text reads an existing text layer in the document.' },
    ],
  },
  audio: {
    intro:
      'Work with sound in the browser: trim clips, change speed, generate tones, tap BPM, use a metronome, play virtual piano chords, convert text to speech, transcribe voice input and analyse audio.',
    keywords: ['audio tools', 'audio trimmer', 'audio speed changer', 'metronome online', 'text to speech', 'tone generator'],
    faqs: [
      { question: 'Is audio processing done locally?', answer: 'Yes. Trimming, tone generation, metronome and BPM tools use the Web Audio API in the page.' },
      { question: 'Does speech-to-text work offline?', answer: 'Voice-to-text depends on browser speech recognition support and may use a browser or provider service.' },
    ],
  },
  productivity: {
    intro:
      'Focus and workflow utilities: Pomodoro timer, stopwatch, typing-speed test, sprint retro board, coin flip, signature pad, bulk file renaming, a 3D STL viewer and an invoice generator.',
    keywords: ['productivity tools', 'pomodoro timer', 'online stopwatch', 'typing speed test', 'stl viewer', 'invoice generator'],
    faqs: [
      { question: 'Do productivity tools require an account?', answer: 'No. They open instantly and store preferences locally in your browser.' },
      { question: 'Is my typing data saved?', answer: 'No. Typing tests run in memory and results are not uploaded.' },
    ],
  },
  generators: {
    intro:
      'Generate useful assets on demand: strong passwords, UUIDs, QR codes, bulk QR codes, barcodes, random numbers and random names. Outputs can be copied or downloaded where supported.',
    keywords: ['generators', 'password generator', 'qr code generator', 'barcode generator', 'uuid generator', 'random number generator'],
    faqs: [
      { question: 'Are generated passwords cryptographically random?', answer: 'Yes. Password generation uses the Web Crypto API random source when available.' },
      { question: 'Are generated QR codes free to use?', answer: 'Yes. QR codes are generated locally with the qrcode library and can be saved as SVG or PNG.' },
    ],
  },
  'date-time': {
    intro:
      'Date and time helpers: calculate the number of days between dates, count business days, convert timestamps and time zones, set an alarm, count down to a date and check birthdays or anniversaries.',
    keywords: ['date calculator', 'days between dates', 'timestamp converter', 'timezone converter', 'alarm clock online'],
    faqs: [
      { question: 'Which time zones are supported?', answer: 'The converter uses the browser Intl API, supporting standard IANA time zones.' },
      { question: 'Are date calculations local?', answer: 'Yes. All date and time logic runs in your browser.' },
    ],
  },
  color: {
    intro:
      'Design with colour: check WCAG contrast, convert between HEX, RGB, HSL and HSV, generate palettes and harmonies, and extract a palette from any image.',
    keywords: ['color tools', 'color contrast checker', 'hex to rgb', 'color palette generator', 'palette extractor'],
    faqs: [
      { question: 'Do colour tools work offline?', answer: 'Yes. Conversion, contrast checks and palette generation run locally in the browser.' },
      { question: 'Which contrast standard is used?', answer: 'The contrast checker reports WCAG contrast ratios with AA and AAA guidance.' },
    ],
  },
  business: {
    intro:
      'Business utilities for freelancers and teams: build a resume or CV, create invoices, estimate project prices and calculate profit and losses. Exports include print-to-PDF where supported.',
    keywords: ['business tools', 'resume builder', 'invoice generator', 'price estimator', 'profit and loss calculator'],
    faqs: [
      { question: 'Is business data stored on a server?', answer: 'No. Documents and figures stay in the browser tab and are not saved to an account.' },
      { question: 'Can I export documents as PDF?', answer: 'Yes, the resume and invoice builders support print-to-PDF from the browser.' },
    ],
  },
  marketing: {
    intro:
      'Marketing helpers: build UTM campaign URLs, generate bulk email variants, create YouTube tags and prepare social video downloader helper links.',
    keywords: ['marketing tools', 'utm builder', 'youtube tag generator', 'bulk email generator', 'campaign url builder'],
    faqs: [
      { question: 'What is a UTM builder used for?', answer: 'It appends utm_source, utm_medium, utm_campaign and related parameters so analytics tools can attribute traffic to a campaign.' },
      { question: 'Do marketing tools send emails?', answer: 'No. The bulk email generator produces text lists; you send campaigns with your own email provider.' },
    ],
  },
  translation: {
    intro:
      'Language and text-direction utilities: detect the script or language of text, format right-to-left text, inspect Unicode code points and remove Arabic or Urdu diacritics. No machine translation is provided.',
    keywords: ['language detector', 'rtl text formatter', 'unicode inspector', 'arabic diacritics remover', 'urdu text tools'],
    faqs: [
      { question: 'Does this translate text?', answer: 'No. These tools detect language, inspect characters and format direction; no translation engine is connected.' },
      { question: 'Do language tools run offline?', answer: 'Yes. Detection and Unicode helpers work locally in the browser.' },
    ],
  },
  aeo_tools: {
    intro:
      'Answer Engine Optimization utilities: check whether a page is ready to be quoted as an answer, build FAQ blocks and capture direct-answer snapshots in the AEO pattern that search and AI answer engines prefer.',
    keywords: ['aeo tools', 'answer engine optimization', 'aeo checker', 'faq builder', 'direct answer snapshot'],
    faqs: [
      { question: 'What is AEO?', answer: 'Answer Engine Optimization structures content so search engines and AI answer systems can extract a direct, accurate answer.' },
      { question: 'Do AEO tools analyse live URLs?', answer: 'No. They evaluate the content you paste into the tool.' },
    ],
  },
  education: {
    intro:
      'Student and teacher utilities: calculate GPA on a 4.0 scale, get help structuring assignment writing and generate handwriting-style practice sheets.',
    keywords: ['education tools', 'gpa calculator', 'assignment writing helper', 'handwriting generator'],
    faqs: [
      { question: 'Is the GPA calculator accurate for my school?', answer: 'It uses the standard 4.0 scale with plus/minus grades; confirm grade weights with your institution.' },
      { question: 'Are education tools free?', answer: 'Yes, all tools are free and run in the browser without an account.' },
    ],
  },
  geo_tools: {
    intro:
      'Generative Engine Optimization helpers: test how prompts describe your entity and citations, and run an AI search readiness checklist so your site is easier for generative engines to reference correctly.',
    keywords: ['geo tools', 'generative engine optimization', 'ai search readiness', 'entity prompt tester', 'citation prompt tester'],
    faqs: [
      { question: 'What is GEO?', answer: 'Generative Engine Optimization improves how AI-powered search and answer engines understand, cite and recommend your site.' },
      { question: 'Can GEO guarantee AI citations?', answer: 'No. These tools help you prepare clear, consistent information; AI engines decide their own outputs.' },
    ],
  },
  website_auditing: {
    intro:
      'Check website basics from pasted markup: find broken links, trace redirect chains, verify indexability and inspect whether important pages can be discovered.',
    keywords: ['website auditing tools', 'broken link checker', 'redirect checker', 'indexability checker'],
    faqs: [
      { question: 'Do auditing tools fetch my website?', answer: 'No. The tools analyse the HTML or link list you provide.' },
      { question: 'What should I check after fixing an issue?', answer: 'Re-run the relevant auditing tool and confirm the affected URLs in Search Console.' },
    ],
  },
  keyword_research: {
    intro:
      'Keyword discovery helpers: generate keyword ideas from a seed topic and measure keyword density in a draft to spot overuse or gaps.',
    keywords: ['keyword research tools', 'keyword idea generator', 'keyword density checker', 'seo keyword tools'],
    faqs: [
      { question: 'Are search volumes included?', answer: 'No. Search volume requires a licensed data source, so these tools focus on ideas and density instead of invented numbers.' },
      { question: 'How is keyword density calculated?', answer: 'It counts single words, two-word and three-word phrases and compares them with total word count.' },
    ],
  },
  security: {
    intro:
      'Privacy and crypto helpers: check password strength against common patterns and generate HMAC signatures using the Web Crypto API.',
    keywords: ['security tools', 'password strength checker', 'hmac generator', 'crypto tools'],
    faqs: [
      { question: 'Is my password sent anywhere?', answer: 'No. Password strength checks happen locally in the browser.' },
      { question: 'Which hash algorithms are supported for HMAC?', answer: 'The HMAC generator supports common Web Crypto algorithms such as SHA-256 and SHA-512.' },
    ],
  },
  physics: {
    intro:
      'Physics calculators for mechanics and waves: kinetic energy, force from mass and acceleration, density, and wavelength-frequency relationships. Formulas are shown with each result so answers can be checked.',
    keywords: ['physics calculators', 'kinetic energy calculator', 'force calculator', 'density calculator', 'wavelength frequency calculator'],
    faqs: [
      { question: 'Are these physics calculators free?', answer: 'Yes. They run in your browser with no account required.' },
      { question: 'Which formulas are used?', answer: 'Each page shows its formula, such as KE = ½mv², F = ma, ρ = m/V and f = v/λ.' },
    ],
  },
  chemical: {
    intro:
      'Chemistry calculators for solution and gas calculations: molarity, dilution (C₁V₁ = C₂V₂), the ideal gas law (PV = nRT) and pH from hydrogen ion concentration. Educational reference tools only.',
    keywords: ['chemistry calculators', 'molarity calculator', 'dilution calculator', 'ideal gas law calculator', 'ph calculator'],
    faqs: [
      { question: 'Are these chemistry tools a substitute for lab protocols?', answer: 'No. They are educational reference calculators; follow your lab safety rules and instructor guidance.' },
      { question: 'Which temperature scale does the gas law use?', answer: 'Temperature must be in kelvin (K); add 273.15 to a Celsius value.' },
    ],
  },
  electrical_engineer: {
    intro:
      'Electrical engineering calculators: Ohm\'s law and power, two-resistor voltage dividers, 4-band resistor colour codes and LED current-limiting resistors with E12 suggestions.',
    keywords: ['electrical engineering calculators', 'ohms law calculator', 'voltage divider calculator', 'resistor color code', 'led resistor calculator'],
    faqs: [
      { question: 'Do these calculators assume ideal components?', answer: 'Yes. They use standard DC formulas and ignore tolerances, temperature effects and reactance unless stated.' },
      { question: 'Can I use them for mains wiring?', answer: 'No. Mains work must follow local electrical codes and be done by qualified persons; these are educational calculators.' },
    ],
  },
  civil_engineer: {
    intro:
      'Civil engineering estimates: concrete slab volume with cement, sand and aggregate estimates, brick counts for walls, slope percentage and angle, and steel rebar weight.',
    keywords: ['civil engineering calculators', 'concrete calculator', 'brick calculator', 'slope calculator', 'rebar weight calculator'],
    faqs: [
      { question: 'Are material estimates exact?', answer: 'No. They use standard formulas and nominal mixes; confirm quantities with a qualified engineer and supplier.' },
      { question: 'Which units are accepted?', answer: 'Most inputs use metres and millimetres; each field shows its unit.' },
    ],
  },
  real_estate: {
    intro:
      'Property investment calculators: gross and net rental yield, capitalization rate, rent-to-income ratio and compound property appreciation projections.',
    keywords: ['real estate calculators', 'rental yield calculator', 'cap rate calculator', 'rent to income ratio', 'property appreciation calculator'],
    faqs: [
      { question: 'Are these property calculators financial advice?', answer: 'No. They are what-if calculators based on the figures you enter.' },
      { question: 'What is net rental yield?', answer: 'Net rental yield subtracts annual operating expenses from annual rent before dividing by the property price.' },
    ],
  },
  mathematics: {
    intro:
      'Mathematics solvers: quadratic equations with real or complex roots, GCD and LCM, prime factorization, and standard deviation with mean and variance.',
    keywords: ['math calculators', 'quadratic equation solver', 'gcd calculator', 'lcm calculator', 'prime factorization calculator', 'standard deviation calculator'],
    faqs: [
      { question: 'Do mathematics tools show steps?', answer: 'They show the formula used and the result so you can verify the method.' },
      { question: 'Can they handle decimals?', answer: 'Yes, where the tool accepts real numbers; integer tools state that requirement.' },
    ],
  },
  physical_fitness: {
    intro:
      'Fitness calculators: estimate one-rep max, heart-rate training zones, running pace and body fat percentage using the US Navy circumference method. Informational only — not medical advice.',
    keywords: ['fitness calculators', 'one rep max calculator', 'heart rate zones calculator', 'running pace calculator', 'body fat calculator'],
    faqs: [
      { question: 'Are these fitness calculators medical advice?', answer: 'No. They provide general estimates; consult a qualified professional before changing training or health plans.' },
      { question: 'How accurate is the body fat estimate?', answer: 'The US Navy method is an estimate with typical error of a few percentage points; it is not a clinical measurement.' },
    ],
  },
};

export function getCategorySeo(slug: string): CategorySeoEntry | undefined {
  return CATEGORY_SEO[slug];
}
