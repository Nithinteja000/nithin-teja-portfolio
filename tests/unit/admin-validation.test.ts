import { describe, expect, it } from 'vitest';
import { validateAdminContentPayload } from '@/lib/validation/admin';

describe('Admin CMS payload validation', () => {
  it('validates and normalizes a valid project creation payload', () => {
    const result = validateAdminContentPayload(
      'projects',
      {
        id: 'should-be-stripped',
        title: '  New AI System  ',
        slug: 'New AI System!',
        category: 'AI / Systems',
        project_state: 'LIVE',
        short_description: 'Concise summary for this live product.',
        full_description: 'Detailed explanation of architecture and outcomes.',
        live_url: 'https://nithinteja.in',
        status: 'published',
      },
      'create'
    );

    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.id).toBeUndefined();
      expect(result.data.title).toBe('New AI System');
      expect(result.data.slug).toBe('new-ai-system');
      expect(typeof result.data.published_at).toBe('string');
    }
  });

  it('rejects invalid URLs on projects', () => {
    const result = validateAdminContentPayload(
      'projects',
      {
        title: 'Bad Link Project',
        slug: 'bad-link',
        category: 'AI',
        short_description: 'Valid short summary here.',
        full_description: 'Valid full description here.',
        live_url: 'javascript:alert(1)',
      },
      'create'
    );

    expect(result.success).toBe(false);
  });

  it('parses comma-separated tags cleanly for skills updates', () => {
    const result = validateAdminContentPayload(
      'skills',
      {
        related_skills: 'Product Thinking, AI Workflows, Design',
        project_examples: 'X Engine, PropAI',
      },
      'update'
    );

    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.related_skills).toEqual([
        'Product Thinking',
        'AI Workflows',
        'Design',
      ]);
      expect(result.data.project_examples).toEqual(['X Engine', 'PropAI']);
    }
  });
});
