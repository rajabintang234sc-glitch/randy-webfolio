"""Uji browser opsional. Jalankan server lebih dulu, lalu: python tests/browser-smoke.py.
Tidak mengirim data pribadi atau mengunjungi profil sosial; example.com hanya fixture lokal.
"""
from pathlib import Path
from datetime import datetime, timezone
import argparse
import json
import re
from playwright.sync_api import sync_playwright

parser = argparse.ArgumentParser()
parser.add_argument('--url', default='http://127.0.0.1:3000')
parser.add_argument('--screenshots', action='store_true')
args = parser.parse_args()
root = Path(__file__).resolve().parents[1]
checks = root / 'checks'
checks.mkdir(exist_ok=True)
report = {'testedAt': datetime.now(timezone.utc).isoformat(), 'browser': 'Chromium / Playwright', 'copyRevision': 'english-events-and-interface-systems', 'tests': []}

# Check the rendered English copy as well as hidden scene text and accessible labels.
def assert_english_copy(page):
    assert page.get_attribute('html', 'lang') == 'en'
    assert page.title() == 'Randy’s Webfolio — Good ideas. Go live.'
    assert 'event management' in page.locator('meta[name="description"]').get_attribute('content')
    assert page.locator('#heroTitle > span').all_text_contents() == ['Good ideas.', 'Go live.']
    assert page.locator('#mobileTitle > span').all_text_contents() == ['Good ideas.', 'Go live.']
    assert page.locator('#nativeJourneyTitle > span').all_text_contents() == ['Live moments.', 'Fresh thinking.']
    assert page.locator('.ftr__title > span').all_text_contents() == ['got ideas?', 'let’s', 'talk.']
    assert page.locator('#nativeContactTitle > span').all_text_contents() == ['got ideas?', 'let’s', 'talk.']
    assert page.locator('#contactTitle').text_content() == 'Got ideas? Let’s talk.'
    assert page.locator('.contact-channel__status').all_text_contents() == ['Link not added yet'] * 3
    rendered_text = page.evaluate('''() => {
        const text = [];
        const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        while (walker.nextNode()) {
            const node = walker.currentNode;
            if (!node.parentElement.closest('script,style')) text.push(node.nodeValue);
        }
        document.querySelectorAll('[alt],[aria-label]').forEach(node => {
            text.push(node.getAttribute('alt') || '', node.getAttribute('aria-label') || '');
        });
        return text.join(' ');
    }''')
    leftovers = re.findall(r'\b(?:ngobrol|kita|perjalanan|tautan|belum|salin|tutup|kolaborasi|percakapan|berlanjut|bertumbuh|kenal|gagasan|sudut|dipublikasikan|potret)\b', rendered_text, flags=re.I)
    assert not leftovers, leftovers


with sync_playwright() as p:
    browser = p.chromium.launch(headless=True, args=['--no-sandbox', '--enable-unsafe-swiftshader', '--use-gl=angle', '--use-angle=swiftshader'])
    page = browser.new_page(viewport={'width': 1440, 'height': 900}, device_scale_factor=1)
    errors, missing, external = [], [], []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.on('response', lambda r: missing.append({'url': r.url, 'status': r.status}) if r.status >= 400 else None)
    page.on('request', lambda r: external.append(r.url) if r.url.startswith('http') and not r.url.startswith(args.url) else None)
    page.goto(args.url + '/?skip', wait_until='load', timeout=60000)
    page.wait_for_function('document.documentElement.dataset.ready === "desktop"', timeout=60000)
    assert page.locator('#heroTitle').is_visible()
    assert_english_copy(page)
    assert page.evaluate('document.documentElement.scrollWidth === innerWidth')
    page.locator('.randy-intro [data-contact]').click()
    assert page.locator('#contactDialog').evaluate('(d) => d.open')
    assert page.locator('.contact-channel.is-unconfigured').count() == 3
    page.keyboard.press('Escape')
    page.wait_for_function('!document.querySelector("#contactDialog").open')
    assert page.locator('.randy-intro [data-contact]').evaluate('(a) => a === document.activeElement')
    if args.screenshots:
        page.screenshot(path=str(checks / 'desktop.png'))
    report['tests'].append({'name': 'desktop-1440x900-home-contact-focus-escape', 'passed': True})

    page.locator('.bar__btn[data-scene="journey"]').click()
    page.wait_for_function('document.querySelector(".randy-intro").inert === true')
    assert page.evaluate('ABOUTTEXT.travel > 0')
    page.locator('.bar__btn[data-scene="nomina"]').click()
    page.wait_for_function('MASKSCROLL.progress() > .98')
    assert page.locator('.randy-nomina').is_visible()
    page.locator('.bar__btn[data-scene="contact"]').click()
    page.wait_for_function('document.querySelector(".ftr").classList.contains("is-open")', timeout=45000)
    page.locator('button.ftr__bar[data-contact]').click(timeout=15000)
    assert page.locator('#contactDialog').evaluate('(d) => d.open')
    page.keyboard.press('Escape')
    if args.screenshots:
        page.screenshot(path=str(checks / 'footer.png'))
    report['tests'].append({'name': 'desktop-journey-nomina-red-footer-contact', 'passed': True})
    assert not errors, errors
    assert not missing, missing
    assert not external, external
    report['desktop'] = {'javascriptErrors': errors, 'httpErrors': missing, 'externalRuntimeRequests': external}
    page.close()

    for width, height, touch in [(320, 740, True), (390, 844, True), (720, 1024, True), (844, 390, True)]:
        mobile = browser.new_page(viewport={'width': width, 'height': height}, is_mobile=touch, has_touch=touch)
        mobile_errors, mesh_requests = [], []
        mobile.on('pageerror', lambda e: mobile_errors.append(str(e)))
        mobile.on('request', lambda r: mesh_requests.append(r.url) if '/assets/about/' in r.url or '/vendor/' in r.url else None)
        mobile.goto(args.url + '/', wait_until='load')
        mobile.wait_for_function('document.documentElement.dataset.ready === "native"')
        assert mobile.evaluate('document.documentElement.scrollWidth === innerWidth'), f'Overflow at {width}'
        assert not mesh_requests, mesh_requests
        assert mobile.locator('#mobileTitle').is_visible()
        assert_english_copy(mobile)
        mobile.locator('.native-bar button').click()
        assert mobile.locator('#contactDialog').evaluate('(d) => d.open')
        mobile.keyboard.press('Escape')
        assert not mobile_errors, mobile_errors
        if args.screenshots and width == 390:
            mobile.screenshot(path=str(checks / 'mobile.png'))
        report['tests'].append({'name': f'native-{width}x{height}-no-overflow-no-mesh-contact', 'passed': True})
        mobile.close()

    reduced = browser.new_page(viewport={'width': 1440, 'height': 900}, reduced_motion='reduce')
    reduced.goto(args.url + '/', wait_until='load')
    assert reduced.get_attribute('html', 'data-ready') == 'native'
    assert reduced.evaluate('document.documentElement.scrollWidth === innerWidth')
    report['tests'].append({'name': 'reduced-motion-native', 'passed': True})
    reduced.close()

    # Static fallback also stays in English when the content scripts are disabled.
    nojs_context = browser.new_context(viewport={'width': 390, 'height': 844}, java_script_enabled=False)
    nojs = nojs_context.new_page()
    nojs.goto(args.url + '/', wait_until='load')
    assert nojs.get_attribute('html', 'lang') == 'en'
    assert nojs.locator('#mobileSite').is_visible()
    assert nojs.locator('#mobileTitle > span').all_text_contents() == ['Good ideas.', 'Go live.']
    assert 'interface and system technology' in nojs.locator('#m-journey').inner_text()
    assert 'JavaScript is off.' in nojs.locator('.noscript-note').inner_text()
    report['tests'].append({'name': 'english-native-no-javascript-fallback', 'passed': True})
    nojs_context.close()

    # Konfigurasi ditimpa hanya pada response test, bukan file proyek atau akun asli.
    configured = browser.new_page(viewport={'width': 390, 'height': 844}, is_mobile=True, has_touch=True)
    source_config = (root / 'src' / 'site.config.js').read_text()
    fixture_config = source_config.replace("linkedin: ''", "linkedin: 'https://example.com/randy'")
    configured.route('**/site.config.js', lambda route: route.fulfill(status=200, content_type='text/javascript', body=fixture_config))
    configured.goto(args.url + '/', wait_until='load')
    assert configured.locator('.native-hero a[data-contact]').get_attribute('href') == 'https://example.com/randy'
    assert configured.locator('a.contact-channel').count() == 1
    report['tests'].append({'name': 'configured-social-cta-binding-without-external-navigation', 'passed': True})
    configured.close()
    browser.close()

report['passed'] = all(test['passed'] for test in report['tests'])
(checks / 'browser-report.json').write_text(json.dumps(report, ensure_ascii=False, indent=2) + '\n')
print(json.dumps(report, ensure_ascii=False, indent=2))
