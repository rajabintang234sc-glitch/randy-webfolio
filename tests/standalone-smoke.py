"""Offline and sandbox smoke checks. Build first, then run this file with Python/Playwright."""
from pathlib import Path
from datetime import datetime, timezone
import argparse
import json
import re
from playwright.sync_api import sync_playwright

# Resolve the project from this file so the checks also work in an extracted ZIP.
parser = argparse.ArgumentParser()
parser.add_argument('--screenshots', action='store_true')
args = parser.parse_args()
root = Path(__file__).resolve().parents[1]
preview = root / 'releases' / 'Randy-Webfolio-preview.html'
html = preview.read_text()
report = {
    'testedAt': datetime.now(timezone.utc).isoformat(),
    'copyRevision': 'english-events-and-interface-systems',
    'tests': []
}

# Guard against string-replacement tokens corrupting embedded vendor or mesh scripts.
match = re.search(r'window\.WEBFOLIO_SCRIPTS=(\{.*?\});</script>', html, re.S)
assert match, 'Embedded dependency map is missing.'
payload = json.loads(match.group(1))
assert len(payload) == 9
for relative, source in payload.items():
    assert source == (root / 'dist' / relative).read_text(), relative
report['embeddedDependenciesVerified'] = len(payload)

with sync_playwright() as p:
    browser = p.chromium.launch(headless=True, args=[
        '--no-sandbox', '--enable-unsafe-swiftshader',
        '--use-gl=angle', '--use-angle=swiftshader'
    ])

    # The viewer uses an opaque-origin, script-enabled sandbox with no network access.
    context = browser.new_context(viewport={'width': 1440, 'height': 900}, offline=True)
    page = context.new_page()
    errors, network, failed = [], [], []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.on('request', lambda r: network.append(r.url) if r.url.startswith(('http://', 'https://')) else None)
    page.on('requestfailed', lambda r: failed.append(r.url[:150]))
    page.set_content('<html><body style="margin:0"><iframe id="demo" sandbox="allow-scripts" style="width:100%;height:100vh;border:0;display:block"></iframe></body></html>')
    page.locator('#demo').evaluate('(el, html) => el.srcdoc = html', html)
    frame = page.locator('#demo').element_handle().content_frame()
    frame.wait_for_selector('#heroTitle', state='attached', timeout=45000)
    frame.wait_for_function('document.documentElement.dataset.ready === "desktop"', timeout=60000)
    frame.wait_for_function('!document.documentElement.classList.contains("is-loading") && !document.querySelector(".sheetfx")?.classList.contains("is-on")', timeout=60000)
    assert frame.get_attribute('html', 'lang') == 'en'
    assert frame.locator('#heroTitle > span').all_text_contents() == ['Good ideas.', 'Go live.']
    report['tests'].append({'name': 'standalone-desktop-opaque-sandbox-offline-including-loader', 'passed': True})

    # Real navigation and Escape exercise the sandbox-safe history and contact behavior.
    frame.locator('.bar__btn[data-scene="journey"]').click()
    frame.wait_for_function('ABOUTTEXT.travel > 0 && document.querySelector(".randy-intro").inert')
    frame.locator('.bar__mail').click()
    assert frame.locator('#contactDialog').evaluate('(d) => d.open')
    assert frame.locator('#contactTitle').text_content() == 'Got ideas? Let’s talk.'
    page.keyboard.press('Escape')
    frame.wait_for_function('!document.querySelector("#contactDialog").open')
    frame.evaluate('RANDY_UI.goScene("home")')
    page.mouse.move(1439, 2)
    frame.wait_for_function('document.querySelector(".randy-cta [data-label]").textContent.trim() === "Contact Me"', timeout=15000)
    if args.screenshots:
        page.screenshot(path=str(root / 'checks' / 'standalone-desktop.png'))
    assert not errors, errors
    assert not network, network
    assert not failed, failed
    report['tests'].append({'name': 'standalone-sandbox-navigation-dialog-no-history-security-error', 'passed': True})
    report['desktop'] = {'javascriptErrors': errors, 'httpRequests': network, 'failedRequests': failed}
    context.close()

    # The same single file must work locally on a phone-sized, fully offline viewport.
    mobile_context = browser.new_context(viewport={'width': 390, 'height': 844}, offline=True, is_mobile=True, has_touch=True)
    mobile = mobile_context.new_page()
    mobile_errors = []
    mobile.on('pageerror', lambda e: mobile_errors.append(str(e)))
    mobile.goto(preview.as_uri(), wait_until='load', timeout=30000)
    mobile.wait_for_function('document.documentElement.dataset.ready === "native"')
    assert mobile.evaluate('innerWidth === document.documentElement.scrollWidth')
    assert mobile.get_attribute('html', 'lang') == 'en'
    assert mobile.locator('#mobileTitle > span').all_text_contents() == ['Good ideas.', 'Go live.']
    mobile.locator('.native-bar button').click()
    assert mobile.locator('#contactDialog').evaluate('(d) => d.open')
    assert mobile.locator('.contact-channel__status').all_text_contents() == ['Link not added yet'] * 3
    assert not mobile_errors, mobile_errors
    report['tests'].append({'name': 'standalone-file-offline-mobile-contact', 'passed': True})
    mobile_context.close()
    browser.close()

# Keep the report beside the source smoke report; no personal profiles are visited.
report['passed'] = all(test['passed'] for test in report['tests'])
(root / 'checks' / 'preview-report.json').write_text(json.dumps(report, indent=2) + '\n')
print(json.dumps(report, indent=2))
