import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');

describe('SprakDigiTask RBAC Least-Privilege Matrix & Docs', () => {
  it('enforces deny-by-default separation between employee and hr_admin operations', () => {
    const matrix = JSON.parse(fs.readFileSync(path.join(root, 'specs', 'rbac-permission-matrix.json'), 'utf8'));
    assert.equal(matrix.denyByDefault, true);
    for (const priv of matrix.restrictedOperations) {
      assert.equal(matrix.roles.employee.includes(priv), false, `Employee must not have ${priv}`);
      assert.equal(matrix.roles.team_lead.includes(priv), false, `Team lead must not have ${priv}`);
      assert.equal(matrix.roles.hr_admin.includes(priv), true, `HR admin must hold ${priv}`);
    }
  });

  it('verifies accessibility audit & security policy files exist', () => {
    assert.ok(fs.existsSync(path.join(root, 'ACCESSIBILITY_AUDIT.md')));
    assert.ok(fs.existsSync(path.join(root, 'SECURITY.md')));
  });
});
