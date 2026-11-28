import { describe, expect, it } from 'vitest';
import { environmentFromNodeText } from './region-info.js';

describe('environmentFromNodeText', () => {
  it('detects sandbox from an instance id that ends in .sandbox', () => {
    // The live node returns instanceId '1.1.west.eu.region.sandbox' with a
    // production-looking publicUrl, so the instance id is the reliable signal.
    expect(
      environmentFromNodeText('1.1.west.eu.region.sandbox', 'https://eu-west.anx.network'),
    ).toBe('sandbox');
  });

  it('detects sandbox from a sandbox public URL', () => {
    expect(
      environmentFromNodeText(
        '1.2.west.eu.region.sandbox',
        'https://1.west.eu.region.sandbox.assetsnexus.org',
      ),
    ).toBe('sandbox');
  });

  it('detects sandbox from a bare sandbox label', () => {
    expect(environmentFromNodeText('sandbox')).toBe('sandbox');
    expect(environmentFromNodeText(null, 'eu-sandbox.example.org')).toBe('sandbox');
  });

  it('does not flag a production URL', () => {
    expect(environmentFromNodeText('1.west.eu.region', 'https://region.assetsnexus.org')).toBeNull();
    expect(environmentFromNodeText(null, 'https://america-north.anx.network')).toBeNull();
  });

  it('does not match sandbox as a substring of another word', () => {
    expect(environmentFromNodeText('sandboxing.example.org')).toBeNull();
    expect(environmentFromNodeText('notasandbox.example.org')).toBeNull();
  });

  it('is case-insensitive', () => {
    expect(environmentFromNodeText('HTTPS://X.SANDBOX.EXAMPLE.ORG')).toBe('sandbox');
  });
});
