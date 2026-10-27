import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const html = readFileSync(new URL('../signswipe-prototype.html', import.meta.url), 'utf8');
test('all five steps show one page and one active marker', () => {
  const nodes = new Map();
  const markers = Array.from({length: 5}, () => ({classList: {toggle(_, value) { this.active = value; }}}));
  const context = { onboardingStep: 1, editingLanguage: false,
    $: selector => { if (!nodes.has(selector)) nodes.set(selector, {}); return nodes.get(selector); },
    $$: () => markers, bilingual() {} };
  vm.createContext(context);
  const source = html.slice(html.indexOf('    function showOnboardingStep('), html.indexOf("    $('#onboard-next').addEventListener"));
  vm.runInContext(source, context);
  for (let step = 1; step <= 5; step++) {
    context.showOnboardingStep(step);
    assert.equal(nodes.get('#onboard-step').textContent, `${step} / 5`);
    assert.equal(['one','scan','visit','two','three'].filter(id => !nodes.get('#onboard-' + id).hidden).length, 1);
    assert.equal(markers.filter(marker => marker.classList.active).length, 1);
    assert.equal(markers[step - 1].classList.active, true);
  }
  context.editingLanguage = true;
  context.showOnboardingStep(5);
  assert.equal(nodes.get('#onboard-step').hidden, true);
  assert.equal(nodes.get('.step-line').hidden, true);
});
test('new feature copy is translated in every support language', () => {
  const context = {};
  vm.createContext(context);
  vm.runInContext(readFileSync(new URL('../signswipe-locales.js', import.meta.url), 'utf8') + '\nthis.rows = localeRows;', context);
  for (const key of ['Discover signs with a photo', 'Check reviews and find your way', 'Skip introduction']) {
    const row = context.rows.find(row => row[0] === key);
    assert.equal(row.length, 5);
    assert.ok(row.every(value => typeof value === 'string' && value.length));
  }
  assert.ok(!html.includes('replay-onboarding'));
  assert.match(html, /onboardingStep === 5/);
  assert.match(html, /onboardingStep === 1 \? 4/);
});
