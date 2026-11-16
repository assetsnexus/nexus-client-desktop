import { describe, expect, it } from 'vitest';
import {
  elevationHeadline,
  elevationRequiredDetails,
  grantHeadline,
  isPermissionElevationRequiredResponse,
  normalizeCommandGrants,
  normalizePendingElevations,
} from './approvals.js';

describe('normalizePendingElevations', () => {
  it('unwraps the region `{ items }` envelope', () => {
    const rows = normalizePendingElevations({
      items: [
        {
          elevationId: 'elev-1',
          conversationId: 'conv-1',
          virtualEmployeeId: 've-1',
          orgId: 'org-1',
          packs: ['crm'],
          commandNames: ['anx.crm.lead.create'],
          status: 'pending',
          reason: 'Create a lead',
          createdAt: '2026-01-01T00:00:00.000Z',
        },
      ],
    });
    expect(rows).toHaveLength(1);
    expect(rows[0]).toMatchObject({
      elevationId: 'elev-1',
      conversationId: 'conv-1',
      virtualEmployeeId: 've-1',
      orgId: 'org-1',
      packs: ['crm'],
      commandNames: ['anx.crm.lead.create'],
      status: 'pending',
      reason: 'Create a lead',
    });
  });

  it('accepts an already-unwrapped array and drops rows without an id', () => {
    const rows = normalizePendingElevations([
      { elevationId: 'elev-1', status: 'pending' },
      { status: 'pending' },
      null,
    ]);
    expect(rows.map((row) => row.elevationId)).toEqual(['elev-1']);
  });

  it('defaults missing collections and status', () => {
    const rows = normalizePendingElevations({ items: [{ elevationId: 'elev-1' }] });
    expect(rows[0]).toMatchObject({
      packs: [],
      commandNames: [],
      status: 'pending',
      orgId: null,
      reason: null,
      createdAt: null,
      expiresAt: null,
    });
  });

  it('returns [] for a malformed body', () => {
    expect(normalizePendingElevations(null)).toEqual([]);
    expect(normalizePendingElevations('nope')).toEqual([]);
    expect(normalizePendingElevations({ items: 'nope' })).toEqual([]);
  });
});

describe('normalizeCommandGrants', () => {
  it('projects a grant row and its resource ref', () => {
    const rows = normalizeCommandGrants([
      {
        grantId: 'grant-1',
        virtualEmployeeId: 've-1',
        orgId: 'org-1',
        pack: 'crm',
        commandNames: ['anx.crm.lead.create'],
        resourceRef: { type: 'crm_campaign', id: 'camp-1' },
        allowedChatModes: ['agent'],
        createdAt: '2026-01-01T00:00:00.000Z',
        revoked: false,
      },
    ]);
    expect(rows).toHaveLength(1);
    expect(rows[0]).toMatchObject({
      grantId: 'grant-1',
      pack: 'crm',
      resourceRef: { type: 'crm_campaign', id: 'camp-1' },
      allowedChatModes: ['agent'],
      revoked: false,
    });
  });

  it('drops a half-formed resource ref and rows without an id', () => {
    const rows = normalizeCommandGrants([
      { grantId: 'grant-1', resourceRef: { type: 'crm_campaign' } },
      { resourceRef: { type: 'x', id: 'y' } },
    ]);
    expect(rows).toHaveLength(1);
    expect(rows[0].resourceRef).toBeNull();
  });

  it('unwraps `{ items }` too', () => {
    expect(normalizeCommandGrants({ items: [{ grantId: 'g1' }] })).toHaveLength(1);
  });
});

describe('headlines', () => {
  it('prefers the first command, then the pack', () => {
    expect(elevationHeadline({ commandNames: ['anx.crm.lead.create'], packs: ['crm'] })).toBe(
      'anx.crm.lead.create',
    );
    expect(elevationHeadline({ commandNames: [], packs: ['crm'] })).toBe('pack:crm');
    expect(elevationHeadline({ commandNames: [], packs: [] })).toBe('Command approval');
  });

  it('joins pack, commands and resource for a grant', () => {
    expect(
      grantHeadline({
        pack: 'crm',
        commandNames: ['anx.crm.lead.create'],
        resourceRef: { type: 'crm_campaign', id: 'camp-1' },
      }),
    ).toBe('crm · anx.crm.lead.create · crm_campaign:camp-1');
    expect(grantHeadline({ pack: null, commandNames: [], resourceRef: null })).toBe(
      'Permanent grant',
    );
  });
});

describe('isPermissionElevationRequiredResponse', () => {
  it('detects the region 403 error code', () => {
    expect(
      isPermissionElevationRequiredResponse({
        responseCode: 403,
        errorObjects: [{ code: 'PERMISSION_ELEVATION_REQUIRED', message: 'needs approval' }],
      }),
    ).toBe(true);
  });

  it('detects the client result that nests the envelope under data', () => {
    expect(
      isPermissionElevationRequiredResponse({
        ok: false,
        responseCode: 403,
        data: {
          responseCode: 403,
          errorObjects: [{ code: 'PERMISSION_ELEVATION_REQUIRED' }],
        },
      }),
    ).toBe(true);
  });

  it('detects a 202 and the chat failure kind', () => {
    expect(isPermissionElevationRequiredResponse({ responseCode: 202 })).toBe(true);
    expect(isPermissionElevationRequiredResponse({ kind: 'permission_elevation_required' })).toBe(
      true,
    );
  });

  it('is false for unrelated failures', () => {
    expect(isPermissionElevationRequiredResponse({ responseCode: 403 })).toBe(false);
    expect(isPermissionElevationRequiredResponse({ responseCode: 500 })).toBe(false);
    expect(isPermissionElevationRequiredResponse(null)).toBe(false);
  });
});

describe('elevationRequiredDetails', () => {
  it('reads the elevation details from the error object', () => {
    expect(
      elevationRequiredDetails({
        responseCode: 403,
        errorObjects: [
          {
            code: 'PERMISSION_ELEVATION_REQUIRED',
            details: {
              elevationId: 'elev-1',
              pack: 'crm',
              commandNames: ['anx.crm.lead.create'],
              reason: 'Create a lead',
            },
          },
        ],
      }),
    ).toEqual({
      elevationId: 'elev-1',
      pack: 'crm',
      commandNames: ['anx.crm.lead.create'],
      reason: 'Create a lead',
    });
  });

  it('follows the client result data hop', () => {
    expect(
      elevationRequiredDetails({
        ok: false,
        data: {
          errorObjects: [{ code: 'PERMISSION_ELEVATION_REQUIRED', details: { elevationId: 'e2' } }],
        },
      }),
    ).toMatchObject({ elevationId: 'e2' });
  });

  it('is null when the response is not an elevation denial', () => {
    expect(elevationRequiredDetails({ responseCode: 403 })).toBeNull();
  });
});
