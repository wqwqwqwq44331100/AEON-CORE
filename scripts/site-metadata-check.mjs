import fs from 'node:fs';

const root = process.cwd();
const base = 'https://wqwqwqwq44331100.github.io/AEON-CORE/';
const errors = [];
const required = [
    'CONTRIBUTING.md',
    'CONTRIBUTING.ru.md',
    'README.uk.md',
    '404.html',
    'uk/index.html',
    'manifest.uk.webmanifest',
    'CONTRIBUTING.uk.md',
    'CODE_OF_CONDUCT.md',
    'CODE_OF_CONDUCT.ru.md',
    'CODE_OF_CONDUCT.uk.md',
    'SUPPORT.md',
    'SUPPORT.ru.md',
    'SUPPORT.uk.md',
    'PRIVACY.md',
    'PRIVACY.ru.md',
    'PRIVACY.uk.md',
    'LICENSE.uk.md',
    'SECURITY.uk.md',
    'TERMS_OF_USE.md',
    'TERMS_OF_USE.ru.md',
    'TERMS_OF_USE.uk.md',
    'LEGAL_NOTICE.md',
    'LEGAL_NOTICE.ru.md',
    'LEGAL_NOTICE.uk.md',
    'COPYRIGHT.md',
    'COPYRIGHT.ru.md',
    'COPYRIGHT.uk.md',
    'docs/en/README.md',
    'docs/ru/README.md',
    'docs/uk/README.md',
    'docs/en/community/CONTRIBUTING.md',
    'docs/ru/community/CONTRIBUTING.md',
    'docs/uk/community/CONTRIBUTING.md',
    'docs/en/community/CODE_OF_CONDUCT.md',
    'docs/ru/community/CODE_OF_CONDUCT.md',
    'docs/uk/community/CODE_OF_CONDUCT.md',
    'docs/en/community/SUPPORT.md',
    'docs/ru/community/SUPPORT.md',
    'docs/uk/community/SUPPORT.md',
    'docs/en/legal/PRIVACY.md',
    'docs/ru/legal/PRIVACY.md',
    'docs/uk/legal/PRIVACY.md',
    'docs/en/legal/TERMS_OF_USE.md',
    'docs/ru/legal/TERMS_OF_USE.md',
    'docs/uk/legal/TERMS_OF_USE.md',
    'docs/en/legal/LEGAL_NOTICE.md',
    'docs/ru/legal/LEGAL_NOTICE.md',
    'docs/uk/legal/LEGAL_NOTICE.md',
    'docs/en/legal/COPYRIGHT.md',
    'docs/ru/legal/COPYRIGHT.md',
    'docs/uk/legal/COPYRIGHT.md',
    'docs/en/legal/LICENSE.md',
    'docs/ru/legal/LICENSE.md',
    'docs/uk/legal/LICENSE.md',
    'docs/en/legal/SECURITY.md',
    'docs/ru/legal/SECURITY.md',
    'docs/uk/legal/SECURITY.md',
    'docs/en/legal/README.md',
    'docs/ru/legal/README.md',
    'docs/uk/legal/README.md',
    'docs/en/legal/UA_COMPLIANCE_CHECKLIST.md',
    'docs/ru/legal/UA_COMPLIANCE_CHECKLIST.md',
    'docs/uk/legal/UA_COMPLIANCE_CHECKLIST.md',
    'docs/en/product/PRODUCT_BRIEF.md',
    'docs/ru/product/PRODUCT_BRIEF.md',
    'docs/uk/product/PRODUCT_BRIEF.md',
    'docs/en/operations/HOSTING_AND_DEPLOYMENT.md',
    'docs/ru/operations/HOSTING_AND_DEPLOYMENT.md',
    'docs/uk/operations/HOSTING_AND_DEPLOYMENT.md',
    'docs/en/operations/RELEASE_RUNBOOK.md',
    'docs/ru/operations/RELEASE_RUNBOOK.md',
    'docs/uk/operations/RELEASE_RUNBOOK.md',
    'docs/en/quality/QUALITY_ASSURANCE.md',
    'docs/ru/quality/QUALITY_ASSURANCE.md',
    'docs/uk/quality/QUALITY_ASSURANCE.md',
    'docs/en/marketing/PROMOTION_KIT.md',
    'docs/ru/marketing/PROMOTION_KIT.md',
    'docs/uk/marketing/PROMOTION_KIT.md',
    'docs/en/marketing/DISTRIBUTION_CHECKLIST.md',
    'docs/ru/marketing/DISTRIBUTION_CHECKLIST.md',
    'docs/uk/marketing/DISTRIBUTION_CHECKLIST.md',
    'docs/legal/README.md',
    'docs/legal/README.ru.md',
    'docs/legal/README.uk.md',
    'docs/legal/UA_COMPLIANCE_CHECKLIST.md',
    'docs/legal/UA_COMPLIANCE_CHECKLIST.ru.md',
    'docs/legal/UA_COMPLIANCE_CHECKLIST.uk.md',
    '.well-known/security.txt',
    'CITATION.cff',
    'docs/README.md',
    'docs/README.ru.md',
    'docs/README.uk.md',
    'docs/product/PRODUCT_BRIEF.md',
    'docs/product/PRODUCT_BRIEF.ru.md',
    'docs/product/PRODUCT_BRIEF.uk.md',
    'docs/operations/HOSTING_AND_DEPLOYMENT.md',
    'docs/operations/HOSTING_AND_DEPLOYMENT.ru.md',
    'docs/operations/HOSTING_AND_DEPLOYMENT.uk.md',
    'docs/operations/RELEASE_RUNBOOK.md',
    'docs/operations/RELEASE_RUNBOOK.ru.md',
    'docs/operations/RELEASE_RUNBOOK.uk.md',
    'docs/quality/QUALITY_ASSURANCE.md',
    'docs/quality/QUALITY_ASSURANCE.ru.md',
    'docs/quality/QUALITY_ASSURANCE.uk.md',
    'docs/marketing/PROMOTION_KIT.md',
    'docs/marketing/PROMOTION_KIT.ru.md',
    'docs/marketing/PROMOTION_KIT.uk.md',
    'docs/marketing/DISTRIBUTION_CHECKLIST.md',
    'docs/marketing/DISTRIBUTION_CHECKLIST.ru.md',
    'docs/marketing/DISTRIBUTION_CHECKLIST.uk.md',
    '.github/ISSUE_TEMPLATE/bug_report.yml',
    '.github/ISSUE_TEMPLATE/feature_request.yml',
    '.github/ISSUE_TEMPLATE/accessibility.yml',
    'scripts/documentation-link-check.mjs',
    'scripts/accessibility-check.mjs',
    'docs/en/quality/ACCESSIBILITY.md',
    'docs/ru/quality/ACCESSIBILITY.md',
    'docs/uk/quality/ACCESSIBILITY.md',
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
    ['docs/en/community/CONTRIBUTING.md', 'docs/ru/community/CONTRIBUTING.md', 'docs/uk/community/CONTRIBUTING.md'], 
    ['docs/en/community/CODE_OF_CONDUCT.md', 'docs/ru/community/CODE_OF_CONDUCT.md', 'docs/uk/community/CODE_OF_CONDUCT.md'], 
    ['docs/en/community/SUPPORT.md', 'docs/ru/community/SUPPORT.md', 'docs/uk/community/SUPPORT.md'], 
    ['docs/en/legal/PRIVACY.md', 'docs/ru/legal/PRIVACY.md', 'docs/uk/legal/PRIVACY.md'], 
    ['docs/en/legal/LICENSE.md', 'docs/ru/legal/LICENSE.md', 'docs/uk/legal/LICENSE.md'], 
    ['docs/en/legal/SECURITY.md', 'docs/ru/legal/SECURITY.md', 'docs/uk/legal/SECURITY.md'], 
    ['docs/en/legal/TERMS_OF_USE.md', 'docs/ru/legal/TERMS_OF_USE.md', 'docs/uk/legal/TERMS_OF_USE.md'], 
    ['docs/en/legal/LEGAL_NOTICE.md', 'docs/ru/legal/LEGAL_NOTICE.md', 'docs/uk/legal/LEGAL_NOTICE.md'], 
    ['docs/en/legal/COPYRIGHT.md', 'docs/ru/legal/COPYRIGHT.md', 'docs/uk/legal/COPYRIGHT.md'], 
    ['docs/en/legal/README.md', 'docs/ru/legal/README.md', 'docs/uk/legal/README.md'], 
    ['docs/en/legal/UA_COMPLIANCE_CHECKLIST.md', 'docs/ru/legal/UA_COMPLIANCE_CHECKLIST.md', 'docs/uk/legal/UA_COMPLIANCE_CHECKLIST.md'], 
    ['docs/README.md'], 
    ['docs/en/product/PRODUCT_BRIEF.md', 'docs/ru/product/PRODUCT_BRIEF.md', 'docs/uk/product/PRODUCT_BRIEF.md'], 
    ['docs/en/operations/HOSTING_AND_DEPLOYMENT.md', 'docs/ru/operations/HOSTING_AND_DEPLOYMENT.md', 'docs/uk/operations/HOSTING_AND_DEPLOYMENT.md'], 
    ['docs/en/operations/RELEASE_RUNBOOK.md', 'docs/ru/operations/RELEASE_RUNBOOK.md', 'docs/uk/operations/RELEASE_RUNBOOK.md'], 
    ['docs/en/quality/QUALITY_ASSURANCE.md', 'docs/ru/quality/QUALITY_ASSURANCE.md', 'docs/uk/quality/QUALITY_ASSURANCE.md'], 
    ['docs/en/marketing/PROMOTION_KIT.md', 'docs/ru/marketing/PROMOTION_KIT.md', 'docs/uk/marketing/PROMOTION_KIT.md'], 
    ['docs/en/marketing/DISTRIBUTION_CHECKLIST.md', 'docs/ru/marketing/DISTRIBUTION_CHECKLIST.md', 'docs/uk/marketing/DISTRIBUTION_CHECKLIST.md']
]) {
    for (const file of pair) {
        if (!fs.existsSync(root + '/' + file) || !read(file).trim()) errors.push(file + ' is missing or empty.');
    }
}

if (required.every(file => fs.existsSync(root + '/' + file))) {
    const robots = read('robots.txt');
    const sitemap = read('sitemap.xml');
    const citation = read('CITATION.cff');
    const expectedUrls = [base, base + 'uk/', base + 'ru/', base + 'en/'];
    const actualUrls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1].trim());

    if (!robots.includes('Sitemap: ' + base + 'sitemap.xml')) errors.push('robots.txt does not reference the canonical sitemap.');
    if (!sitemap.includes('<urlset') || !sitemap.includes('xmlns:xhtml=')) errors.push('sitemap.xml is missing its URL set or language-alternate namespace.');
    if (actualUrls.length !== expectedUrls.length || expectedUrls.some(url => actualUrls.filter(value => value === url).length !== 1)) {
        errors.push('sitemap.xml must contain exactly the canonical root, Ukrainian, Russian, and English URLs.');
    }
    for (const url of actualUrls) {
        try {
            const parsed = new URL(url);
            if (parsed.protocol !== 'https:' || parsed.origin !== new URL(base).origin) errors.push('Non-canonical sitemap URL: ' + url);
        } catch {
            errors.push('Invalid sitemap URL: ' + url);
        }
    }
    if (!citation.includes('cff-version: 1.2.0') || !citation.includes('repository-code:') || !citation.includes('family-names: "Rozumnyi"') || !citation.includes('given-names: "Ivan"')) errors.push('CITATION.cff metadata is incomplete or has the wrong public maintainer.');
    const humans = read('humans.txt');
    if (!humans.includes('AEON CORE') || !humans.includes('Project owner: Ivan Rozumnyi') || !humans.includes('Public contact: exmoril.one@gmail.com')) errors.push('humans.txt is missing the project owner or contact.');
    const securityTxt = read('.well-known/security.txt');
    if (!securityTxt.includes('Contact: mailto:exmoril.one@gmail.com') || !securityTxt.includes('Policy: ' + base + 'SECURITY.md')) errors.push('security.txt contact or policy URL is incorrect.');
    for (const legalFile of ['docs/en/legal/PRIVACY.md', 'docs/ru/legal/PRIVACY.md', 'docs/uk/legal/PRIVACY.md', 'docs/en/legal/TERMS_OF_USE.md', 'docs/ru/legal/TERMS_OF_USE.md', 'docs/uk/legal/TERMS_OF_USE.md', 'docs/en/legal/LEGAL_NOTICE.md', 'docs/ru/legal/LEGAL_NOTICE.md', 'docs/uk/legal/LEGAL_NOTICE.md', 'docs/en/legal/COPYRIGHT.md', 'docs/ru/legal/COPYRIGHT.md', 'docs/uk/legal/COPYRIGHT.md']) {
        const content = read(legalFile);
        const hasCountry = content.includes('Ukraine') || content.includes('Україна') || content.includes('Украина');
        if (!content.includes('Ivan Rozumnyi') || !content.includes('exmoril.one@gmail.com') || !hasCountry) errors.push(legalFile + ' is missing owner, contact, or country data.');
    }

    for (const [file, url] of [
        ['index.html', base],
        ['ru/index.html', base + 'ru/'],
        ['en/index.html', base + 'en/'],
        ['uk/index.html', base + 'uk/']
    ]) {
        const html = read(file);
        if (!html.includes('<link rel="canonical" href="' + url + '">')) errors.push(file + ' is missing its canonical URL.');
        if (!html.includes('<meta property="og:url" content="' + url + '">')) errors.push(file + ' is missing its Open Graph URL.');
        if (!html.includes('name="twitter:card"')) errors.push(file + ' is missing a social-card declaration.');
        for (const language of ['uk', 'ru', 'en']) if (!html.includes('hreflang="' + language + '"')) errors.push(file + ' is missing hreflang ' + language + '.');
    }

    const englishReadme = read('README.md');
    const russianReadme = read('docs/ru/README.md');
    const ukrainianReadme = read('docs/uk/README.md');
    for (const marker of ['CONTRIBUTING.md', 'PRIVACY.md', 'docs/README.md']) {
        if (!englishReadme.includes(marker)) errors.push('README.md does not link to ' + marker + '.');
    }
    for (const marker of ['community/CONTRIBUTING.md', 'legal/PRIVACY.md', 'legal/TERMS_OF_USE.md', 'legal/COPYRIGHT.md', 'legal/LEGAL_NOTICE.md']) {
        if (!russianReadme.includes(marker)) errors.push('README.ru.md does not link to ' + marker + '.');
    }
    for (const marker of ['community/CONTRIBUTING.md', 'legal/PRIVACY.md', 'legal/TERMS_OF_USE.md', 'legal/COPYRIGHT.md', 'legal/LEGAL_NOTICE.md']) {
        if (!ukrainianReadme.includes(marker)) errors.push('README.uk.md does not link to ' + marker + '.');
    }
    if (!read('docs/uk/legal/README.md').includes('UA_COMPLIANCE_CHECKLIST.md')) errors.push('Ukrainian legal index is missing the Ukraine compliance checklist.');
    for (const file of ['CODE_OF_CONDUCT.md', 'CODE_OF_CONDUCT.ru.md', 'CODE_OF_CONDUCT.uk.md']) {
        const content = read(file);
        for (const target of ['docs/ru/community/CODE_OF_CONDUCT.md', 'docs/en/community/CODE_OF_CONDUCT.md', 'docs/uk/community/CODE_OF_CONDUCT.md']) {
            if (!content.includes(target)) errors.push(file + ' is missing the canonical Code of Conduct destination ' + target + '.');
        }
    }
    const notFound = read('404.html');
    if (!notFound.includes('<html lang="uk">') || !notFound.includes('name="robots" content="noindex,follow"')) errors.push('404.html must be a Ukrainian, non-indexed recovery page.');
    if (!notFound.includes('href="./uk/"') || !notFound.includes('href="./ru/"') || !notFound.includes('href="./en/"')) errors.push('404.html must expose all supported language routes.');

}

if (errors.length) {
    for (const error of errors) console.error('ERROR: ' + error);
    process.exitCode = 1;
} else {
    console.log('Public metadata, canonical routes, citation data, and multilingual project documents are valid.');
}
