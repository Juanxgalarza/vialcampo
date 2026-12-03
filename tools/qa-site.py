from pathlib import Path
import sys
from urllib.parse import parse_qs, urlparse
from playwright.sync_api import sync_playwright


BASE_URL = sys.argv[1] if len(sys.argv) > 1 else "http://127.0.0.1:3000"
WHATSAPP_E164 = "5492212233676"
PHONE_DISPLAY = "221 223-3676"
OPENING_HOURS = "Lunes a viernes: 8:30–18:00 hs. · Sábados: 8:30–12:30 hs."
ARTIFACTS = Path("artifacts/qa")
ARTIFACTS.mkdir(parents=True, exist_ok=True)
AXE_SOURCE = Path("node_modules/axe-core/axe.min.js").read_text(encoding="utf-8")


def assert_no_horizontal_overflow(page, label: str) -> None:
    overflow = page.evaluate(
        "() => document.documentElement.scrollWidth - document.documentElement.clientWidth"
    )
    offenders = page.evaluate(
        """() => Array.from(document.querySelectorAll('body *'))
        .map(el => ({ tag: el.tagName, cls: el.className?.toString?.() || '', rect: el.getBoundingClientRect() }))
        .filter(item => item.rect.right > document.documentElement.clientWidth + 1 || item.rect.left < -1)
        .slice(0, 12)
        .map(item => ({ tag: item.tag, cls: item.cls, left: item.rect.left, right: item.rect.right, width: item.rect.width }))"""
    )
    assert overflow <= 1, f"{label}: horizontal overflow of {overflow}px; offenders: {offenders}"


def assert_images_loaded(page, label: str) -> None:
    broken = page.locator("img").evaluate_all(
        "imgs => imgs.filter(img => !img.complete || img.naturalWidth === 0).map(img => img.src)"
    )
    assert not broken, f"{label}: broken images: {broken}"


def assert_visible_images_loaded(page, label: str) -> None:
    broken = page.locator("img").evaluate_all(
        """imgs => imgs.filter(img => {
          const rect = img.getBoundingClientRect();
          const visible = rect.bottom > 0 && rect.top < innerHeight && rect.right > 0 && rect.left < innerWidth;
          return visible && (!img.complete || img.naturalWidth === 0);
        }).map(img => img.src)"""
    )
    assert not broken, f"{label}: broken visible images: {broken}"


def load_lazy_images(page) -> None:
    height = page.evaluate("() => document.documentElement.scrollHeight")
    for y in range(0, height, 650):
        page.evaluate("position => window.scrollTo(0, position)", y)
        page.wait_for_timeout(60)
    page.evaluate("() => window.scrollTo(0, 0)")
    page.wait_for_timeout(120)


def assert_touch_targets(page, label: str) -> None:
    too_small = page.locator(
        ".button, .mobile-menu summary, input, select, .product-action, .product-card-button, .service-card, .clear-filters, .contact-channel, .contact-toast-close, .contact-toast-actions a, .inquiry-modal-close, .inquiry-modal-actions a"
    ).evaluate_all(
        """elements => elements
        .filter(el => {
          const style = getComputedStyle(el);
          const rect = el.getBoundingClientRect();
          return style.display !== 'none' && style.visibility !== 'hidden' && rect.width > 0 && rect.height > 0;
        })
        .map(el => {
          const rect = el.getBoundingClientRect();
          return { text: (el.textContent || el.getAttribute('aria-label') || '').trim().slice(0, 50), width: rect.width, height: rect.height };
        })
        .filter(item => item.width < 44 || item.height < 44)"""
    )
    assert not too_small, f"{label}: touch targets below 44px: {too_small}"


def assert_navigation_breakpoint(page, width: int, label: str) -> None:
    mobile_menu = page.locator(".mobile-menu")
    desktop_nav = page.locator(".desktop-nav")
    if width <= 900:
        assert mobile_menu.is_visible(), f"{label}: mobile menu is hidden"
        assert not desktop_nav.is_visible(), f"{label}: desktop navigation should be hidden"
    else:
        assert not mobile_menu.is_visible(), f"{label}: mobile menu should be hidden"
        assert desktop_nav.is_visible(), f"{label}: desktop navigation is hidden"


def assert_wcag_aa(page, label: str) -> None:
    page.add_script_tag(content=AXE_SOURCE)
    results = page.evaluate(
        """async () => await axe.run(document, {
          runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'] }
        })"""
    )
    violations = [
        {
            "id": item["id"],
            "impact": item["impact"],
            "nodes": [node["target"] for node in item["nodes"][:5]],
        }
        for item in results["violations"]
    ]
    assert not violations, f"{label}: WCAG violations: {violations}"


with sync_playwright() as playwright:
    browser = playwright.chromium.launch(headless=True)
    console_errors: list[str] = []

    desktop = browser.new_page(viewport={"width": 1440, "height": 1000})
    desktop.on(
        "console",
        lambda message: console_errors.append(message.text)
        if message.type == "error"
        else None,
    )
    desktop.goto(BASE_URL)
    desktop.wait_for_load_state("networkidle")
    assert desktop.title() == "VIALCAMPO 44 | Servicio Oficial VIGIA"
    assert desktop.get_by_role("heading", name="Mecánica para seguir trabajando.").is_visible()
    assert desktop.get_by_text("Servicio oficial VIGIA", exact=True).is_visible()
    service_cards = desktop.locator("button.service-card")
    assert service_cards.count() == 3
    service_cards.first.click()
    service_modal = desktop.get_by_role("dialog", name="Diagnóstico y mecánica")
    assert service_modal.is_visible()
    service_whatsapp_href = service_modal.get_by_role("link", name="WhatsApp").get_attribute("href")
    service_email_href = service_modal.get_by_role("link", name="Email").get_attribute("href")
    service_message = "Hola, vengo del sitio web, quiero hacer una consulta. Me interesa consultar por Diagnóstico y mecánica."
    assert parse_qs(urlparse(service_whatsapp_href).query)["text"] == [service_message]
    assert parse_qs(urlparse(service_email_href).query)["body"] == [service_message]
    desktop.keyboard.press("Escape")
    assert service_modal.count() == 0
    assert desktop.locator(".product-card").count() == 4
    assert desktop.locator(".product-action").first.get_attribute("href").startswith(f"https://wa.me/{WHATSAPP_E164}?")
    assert "PENDIENTE_DE_CONTENIDO" not in desktop.locator("#contacto").inner_text()
    assert desktop.locator(".map-live iframe").is_visible()
    contact_email_action = desktop.locator(".contact-channel-email")
    assert contact_email_action.is_visible()
    contact_email_href = contact_email_action.get_attribute("href")
    assert contact_email_href.startswith("mailto:Vialcampo44@gmail.com?")
    assert parse_qs(urlparse(contact_email_href).query)["body"] == ["Hola, vengo del sitio web, quiero hacer una consulta."]
    contact_whatsapp_action = desktop.locator(".contact-channel-whatsapp")
    assert contact_whatsapp_action.is_visible()
    contact_whatsapp_href = contact_whatsapp_action.get_attribute("href")
    assert contact_whatsapp_href.startswith(f"https://wa.me/{WHATSAPP_E164}?")
    assert parse_qs(urlparse(contact_whatsapp_href).query)["text"] == ["Hola, vengo del sitio web, quiero hacer una consulta."]
    contact_whatsapp_value = desktop.locator("#contacto .contact-data div").filter(has_text="WhatsApp").locator("dd a")
    assert contact_whatsapp_value.inner_text().strip() == PHONE_DISPLAY
    assert "+54" not in contact_whatsapp_value.inner_text()
    assert contact_whatsapp_value.get_attribute("href").startswith(f"https://wa.me/{WHATSAPP_E164}?")
    contact_hours = desktop.locator("#contacto .contact-data div").filter(has_text="Horarios").locator("dd")
    assert contact_hours.inner_text().strip() == OPENING_HOURS
    footer_address = desktop.locator(".footer-address")
    assert footer_address.is_visible()
    assert footer_address.inner_text().strip() == "Av. 44 3011, La Plata"
    footer_map_href = footer_address.get_attribute("href") or ""
    assert "google.com/maps" in footer_map_href or "maps.app.goo.gl" in footer_map_href
    contact_address = desktop.locator("#contacto .contact-data div").filter(has_text="Dirección").locator("dd")
    assert contact_address.inner_text().strip() == "Av. 44 3011, La Plata"
    footer_email = desktop.locator(".footer-email")
    assert footer_email.is_visible()
    assert footer_email.get_attribute("href") == "mailto:Vialcampo44@gmail.com"
    footer_whatsapp = desktop.locator(".footer-whatsapp")
    assert footer_whatsapp.is_visible()
    assert footer_whatsapp.inner_text().strip() == PHONE_DISPLAY
    assert footer_whatsapp.get_attribute("href").startswith(f"https://wa.me/{WHATSAPP_E164}?")
    assert desktop.locator(".contact-toast").count() == 0
    desktop.wait_for_timeout(3200)
    contact_toast = desktop.locator(".contact-toast")
    assert contact_toast.is_visible()
    assert contact_toast.get_by_role("link", name="Escribir por WhatsApp").get_attribute("href").startswith(f"https://wa.me/{WHATSAPP_E164}?")
    assert contact_toast.get_by_role("link", name="Enviar un email").get_attribute("href").startswith("mailto:Vialcampo44@gmail.com?")
    contact_toast.get_by_role("button", name="Cerrar opciones de contacto").click()
    assert contact_toast.count() == 0
    assert "$" not in desktop.locator("main").inner_text()
    load_lazy_images(desktop)
    assert_images_loaded(desktop, "desktop home")
    assert_no_horizontal_overflow(desktop, "desktop home")
    assert_wcag_aa(desktop, "desktop home")
    desktop.screenshot(path=str(ARTIFACTS / "home-desktop.png"), full_page=True)

    health = desktop.request.get(f"{BASE_URL}/api/health")
    assert health.ok and health.json()["status"] == "ok"
    robots = desktop.request.get(f"{BASE_URL}/robots.txt")
    assert robots.ok and "Disallow: /" in robots.text()
    sitemap = desktop.request.get(f"{BASE_URL}/sitemap.xml")
    assert sitemap.ok and "<url>" not in sitemap.text()

    desktop.goto(f"{BASE_URL}/catalogo")
    desktop.wait_for_load_state("networkidle")
    assert desktop.get_by_role("heading", name="Catálogo técnico", exact=True).is_visible()
    assert desktop.locator(".product-card").count() == 6
    desktop.locator(".product-card-button").first.click()
    product_modal = desktop.get_by_role("dialog", name="Sistema de calibración NM 344")
    assert product_modal.is_visible()
    product_whatsapp_href = product_modal.get_by_role("link", name="WhatsApp").get_attribute("href")
    product_email_href = product_modal.get_by_role("link", name="Email").get_attribute("href")
    product_message = "Hola, vengo del sitio web, quiero hacer una consulta. Me interesa consultar por Sistema de calibración NM 344 (NM 344)."
    assert parse_qs(urlparse(product_whatsapp_href).query)["text"] == [product_message]
    assert parse_qs(urlparse(product_email_href).query)["body"] == [product_message]
    desktop.keyboard.press("Escape")
    assert product_modal.count() == 0
    desktop.get_by_placeholder("Ej.: NM 344").fill("NM 344")
    assert desktop.locator(".product-card").count() == 1
    assert "q=NM+344" in desktop.url
    desktop.get_by_placeholder("Ej.: NM 344").fill("pieza inexistente")
    assert desktop.get_by_role("heading", name="No encontramos un repuesto con esos filtros.").is_visible()
    desktop.get_by_role("button", name="Ver todos los repuestos").click()
    assert desktop.locator(".product-card").count() == 6
    load_lazy_images(desktop)
    assert_images_loaded(desktop, "desktop catalog")
    assert_no_horizontal_overflow(desktop, "desktop catalog")
    assert_wcag_aa(desktop, "desktop catalog")
    desktop.screenshot(path=str(ARTIFACTS / "catalog-desktop.png"), full_page=True)

    mobile = browser.new_page(viewport={"width": 375, "height": 812})
    mobile.on(
        "console",
        lambda message: console_errors.append(message.text)
        if message.type == "error"
        else None,
    )
    mobile.goto(BASE_URL)
    mobile.wait_for_load_state("networkidle")
    assert mobile.get_by_role("heading", name="Mecánica para seguir trabajando.").is_visible()
    mobile.get_by_text("Menú", exact=True).click()
    assert mobile.get_by_role("navigation", name="Navegación móvil").is_visible()
    mobile.get_by_text("Menú", exact=True).click()
    load_lazy_images(mobile)
    assert_no_horizontal_overflow(mobile, "mobile home")
    assert_images_loaded(mobile, "mobile home")
    assert_wcag_aa(mobile, "mobile home")
    mobile.screenshot(path=str(ARTIFACTS / "home-mobile.png"), full_page=True)

    narrow = browser.new_page(viewport={"width": 320, "height": 720})
    narrow.goto(f"{BASE_URL}/catalogo?category=calibracion")
    narrow.wait_for_load_state("networkidle")
    assert narrow.locator(".product-card").count() == 2
    assert_no_horizontal_overflow(narrow, "320px catalog")

    responsive_matrix = [
        (320, 720),
        (360, 800),
        (390, 844),
        (412, 915),
        (430, 932),
        (768, 1024),
        (1024, 900),
    ]

    for width, height in responsive_matrix:
        responsive = browser.new_page(viewport={"width": width, "height": height})
        responsive.on(
            "console",
            lambda message: console_errors.append(message.text)
            if message.type == "error"
            else None,
        )

        responsive.goto(BASE_URL)
        responsive.wait_for_load_state("networkidle")
        assert_navigation_breakpoint(responsive, width, f"{width}px home")
        assert_touch_targets(responsive, f"{width}px home")
        assert_no_horizontal_overflow(responsive, f"{width}px home")
        assert_visible_images_loaded(responsive, f"{width}px home above fold")
        if width in (320, 768, 1024):
            responsive.screenshot(path=str(ARTIFACTS / f"home-{width}px.png"))

        responsive.goto(f"{BASE_URL}/catalogo")
        responsive.wait_for_load_state("networkidle")
        assert_navigation_breakpoint(responsive, width, f"{width}px catalog")
        assert_touch_targets(responsive, f"{width}px catalog")
        assert_no_horizontal_overflow(responsive, f"{width}px catalog")
        assert responsive.locator(".product-card").count() == 6
        responsive.close()

    assert not console_errors, f"Browser console errors: {console_errors}"
    browser.close()

print("QA_OK WCAG 2.2 AA, 320-1440px home/catalog, touch targets, filters, URL state, images and overflow")
