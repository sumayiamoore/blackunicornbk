/* The Instagram link at the bottom of every page. */
{
const $ = id => document.getElementById(id);
if (SHOP.instagram) $("fInsta").href = SHOP.instagram; else $("fInsta").hidden = true;
}
