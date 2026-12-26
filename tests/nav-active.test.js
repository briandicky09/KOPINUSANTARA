const { test, describe } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

function runMain(pathname, hrefs) {
  const src = fs.readFileSync(path.join(__dirname, '..', 'main.js'), 'utf8');
  const links = hrefs.map((href) => {
    const classes = new Set(href === 'index.html' ? ['active'] : []);
    const attrs = {};
    return {
      href,
      getAttribute: (k) => (k === 'href' ? href : null),
      setAttribute: (k, v) => { attrs[k] = v; },
      removeAttribute: (k) => { delete attrs[k]; },
      classList: {
        add: (c) => classes.add(c),
        remove: (c) => classes.delete(c),
        has: (c) => classes.has(c),
      },
      _classes: classes,
      _attrs: attrs,
    };
  });
  let handler = null;
  const ctx = {
    window: { location: { pathname } },
    document: {
      addEventListener: (ev, fn) => { if (ev === 'DOMContentLoaded') handler = fn; },
      querySelectorAll: (sel) => (sel === '.nav-link' ? links : []),
    },
  };
  vm.createContext(ctx);
  vm.runInContext(src, ctx);
  assert.equal(typeof handler, 'function');
  handler();
  return links;
}

describe('main.js active navigation', () => {
  const nav = ['index.html', 'produk.html', 'tentang.html', 'kontak.html'];

  test('highlights index.html and sets aria-current on root path /', () => {
    const links = runMain('/', nav);
    assert.equal(links[0].classList.has('active'), true);
    assert.equal(links[0]._attrs['aria-current'], 'page');
    for (const l of links.slice(1)) {
      assert.equal(l.classList.has('active'), false);
      assert.equal(l._attrs['aria-current'], undefined);
    }
  });

  test('moves active class and aria-current to produk.html', () => {
    const links = runMain('/kopi/produk.html', nav);
    assert.equal(links[0].classList.has('active'), false);
    assert.equal(links[0]._attrs['aria-current'], undefined);
    assert.equal(links[1].classList.has('active'), true);
    assert.equal(links[1]._attrs['aria-current'], 'page');
  });
});
