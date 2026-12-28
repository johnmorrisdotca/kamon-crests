// On narrow screens the Menu holds both the page links and the Resources links.
export async function headerLink(page, selector, { resource = false } = {}) {
  const nav = page.locator("header > nav");
  const menu = nav.locator("kazoku-menu.fam-menu");
  const opener = menu.locator("button.opener");
  const phone = !(await nav.locator(':scope > a[data-say="pageBack"]').isVisible());
  const open = (await menu.getAttribute("open")) !== null;

  if (phone) {
    if (!open) await opener.click();
    return menu.locator(`.fam-menu-pages > ${selector}`);
  }
  if (open) await opener.click();
  if (!resource) return nav.locator(`:scope > ${selector}`);

  const resources = nav.locator('kazoku-menu[which="resources"]');
  await resources.locator("button.opener").click();
  return resources.locator(`:scope > ${selector}`);
}
