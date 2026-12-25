import fs from 'node:fs';

const root = process.cwd();
const base = 'https://wqwqwqwq44331100.github.io/AEON-CORE/';
const errors = [];
const required = [
    'CONTRIBUTING.md',
    'CONTRIBUTING.ru.md',
    'CODE_OF_CONDUCT.md',
    'CODE_OF_CONDUCT.ru.md',
    'SUPPORT.md',
    'SUPPORT.ru.md',
    'PRIVACY.md',
    'PRIVACY.ru.md',
    'CITATION.cff',
    'docs/README.md',
    'docs/README.ru.md',
    'docs/product/PRODUCT_BRIEF.md',
    'docs/product/PRODUCT_BRIEF.ru.md',
    'docs/operations/HOSTING_AND_DEPLOYMENT.md',
    'docs/operations/HOSTING_AND_DEPLOYMENT.ru.md',
    'docs/operations/RELEASE_RUNBOOK.md',
    'docs/operations/RELEASE_RUNBOOK.ru.md',
    'docs/quality/QUALITY_ASSURANCE.md',
    'docs/quality/QUALITY_ASSURANCE.ru.md',
    'docs/marketing/PROMOTION_KIT.md',
    'docs/marketing/PROMOTION_KIT.ru.md',
    'docs/marketing/DISTRIBUTION_CHECKLIST.md',
    'docs/marketing/DISTRIBUTION_CHECKLIST.ru.md',
    '.github/ISSUE_TEMPLATE/bug_report.yml',
    '.github/ISSUE_TEMPLATE/feature_request.yml',
    '.github/ISSUE_TEMPLATE/config.yml',
    '.github/PULL_REQUEST_TEMPLATE.md',
    'robots.txt',
    'sitemap.xml',
    'humans.txt'
];

const read = file => fs.readFileSync(root + '/' + file, 'utf8');
for (const file of required) {
    if (!fs.existsSync(root + '/' + file)) errors.push(file + ' is missing.');
}
for (const pair of [
    ['CONTRIBUTING.md', 'CONTRIBUTING.ru.md'],
    ['CODE_OF_CONDUCT.md', 'CODE_OF_CONDUCT.ru.md'],
    ['SUPPORT.md', 'SUPPORT.ru.md'],
    ['PRIVACY.md', 'PRIVACY.ru.md'],
    ['docs/README.md', 'docs/README.ru.md'],
    ['docs/product/PRODUCT_BRIEF.md', 'docs/product/PRODUCT_BRIEF.ru.md'],
    ['docs/operations/HOSTING_AND_DEPLOYMENT.md', 'docs/operations/HOSTING_AND_DEPLOYMENT.ru.md'],
    ['docs/operations/RELEASE_RUNBOOK.md', 'docs/operations/RELEASE_RUNBOOK.ru.md'],
    ['docs/quality/QUALITY_ASSURANCE.md', 'docs/quality/QUALITY_ASSURANCE.ru.md'],
    ['docs/marketing/PROMOTION_KIT.md', 'docs/marketing/PROMOTION_KIT.ru.md'],
    ['docs/marketing/DISTRIBUTION_CHECKLIST.md', 'docs/marketing/DISTRIBUTION_CHECKLIST.ru.md']
]) {
    for (const file of pair) {
        if (!fs.existsSync(root + '/' + file) || !read(file).trim()) errors.push(file + ' is missing or empty.');
    }
}

if (required.every(file => fs.existsSync(root + '/' + file))) {
    const robots = read('robots.txt');
    const sitemap = read('sitemap.xml');
    const citation = read('CITATION.cff');
    const expectedUrls = [base, base + 'ru/', base + 'en/'];
    const actualUrls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1].trim());

    if (!robots.includes('Sitemap: ' + base + 'sitemap.xml')) errors.push('robots.txt does not reference the canonical sitemap.');
    if (!sitemap.includes('<urlset') || !sitemap.includes('xmlns:xhtml=')) errors.push('sitemap.xml is missing its URL set or language-alternate namespace.');
    if (actualUrls.length !== expectedUrls.length || expectedUrls.some(url => actualUrls.filter(value => value === url).length !== 1)) {
        errors.push('sitemap.xml must contain exactly the canonical root, Russian, and English URLs.');
    }
    for (const url of actualUrls) {
        try {
            const parsed = new URL(url);
            if (parsed.protocol !== 'https:' || parsed.origin !== new URL(base).origin) errors.push('Non-canonical sitemap URL: ' + url);
        } catch {
            errors.push('Invalid sitemap URL: ' + url);
        }
    }
    if (!citation.includes('cff-version: 1.2.0') || !citation.includes('repository-code:')) errors.push('CITATION.cff metadata is incomplete.');
    if (!read('humans.txt').includes('AEON CORE')) errors.push('humans.txt is missing the project identity.');

    for (const [file, url] of [
        ['index.html', base],
        ['ru/index.html', base + 'ru/'],
        ['en/index.html', base + 'en/']
    ]) {
        const html = read(file);
        if (!html.includes('<link rel="canonical" href="' + url + '">')) errors.push(file + ' is missing its canonical URL.');
        if (!html.includes('<meta property="og:url" content="' + url + '">')) errors.push(file + ' is missing its Open Graph URL.');
        if (!html.includes('name="twitter:card"')) errors.push(file + ' is missing a social-card declaration.');
    }

    const englishReadme = read('README.md');
    const russianReadme = read('README.ru.md');
    for (const marker of ['CONTRIBUTING.md', 'PRIVACY.md', 'docs/README.md']) {
        if (!englishReadme.includes(marker)) errors.push('README.md does not link to ' + marker + '.');
    }
    for (const marker of ['CONTRIBUTING.ru.md', 'PRIVACY.ru.md', 'docs/README.ru.md']) {
        if (!russianReadme.includes(marker)) errors.push('README.ru.md does not link to ' + marker + '.');
    }
}

if (errors.length) {
    for (const error of errors) console.error('ERROR: ' + error);
    process.exitCode = 1;
} else {
    console.log('Public metadata, canonical routes, citation data, and bilingual project documents are valid.');
}
