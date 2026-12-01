import { describe, expect, it } from 'vitest';
import {
  collaborationSubmissionSchema,
  contactSubmissionSchema,
} from '@/lib/validation/forms';
import { buildCanonicalUrl } from '@/lib/seo/metadata';
import { buildPersonJsonLd } from '@/lib/seo/jsonld';

describe('Form Validation Schemas', () => {
  it('accepts valid contact submission and trims email', () => {
    const res = contactSubmissionSchema.safeParse({
      name: 'Nithin Tester',
      email: '  Tester@Example.com ',
      subject: 'Product Collaboration',
      message: 'Hello Nithin, would love to discuss an AI build.',
      website: '',
    });
    expect(res.success).toBe(true);
    if (res.success) {
      expect(res.data.email).toBe('tester@example.com');
    }
  });

  it('rejects short message and invalid email in collaboration form', () => {
    const res = collaborationSubmissionSchema.safeParse({
      name: 'A',
      email: 'not-an-email',
      profession_background: 'Engineer',
      building_interest: 'AI',
    });
    expect(res.success).toBe(false);
  });
});

describe('SEO Metadata & JSON-LD', () => {
  it('builds canonical URLs without trailing slash', () => {
    expect(buildCanonicalUrl('/')).toBe('https://nithinteja.in');
    expect(buildCanonicalUrl('/projects/x-engine/')).toBe(
      'https://nithinteja.in/projects/x-engine'
    );
  });

  it('builds truthful Person schema', () => {
    const ld = buildPersonJsonLd();
    expect(ld['@type']).toBe('Person');
    expect(ld.name).toBe('Nithin Teja');
    expect(ld.sameAs).toContain('https://github.com/Nithinteja000');
  });
});
