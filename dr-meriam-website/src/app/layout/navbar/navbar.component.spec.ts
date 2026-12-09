import { activeLinkFor } from './navbar.component';

describe('activeLinkFor', () => {
  it('maps routes to nav link ids', () => {
    expect(activeLinkFor('/')).toBe('accueil');
    expect(activeLinkFor('/resultats')).toBe('resultats');
    expect(activeLinkFor('/faq#question-2')).toBe('faq');
    expect(activeLinkFor('/contact?ref=footer')).toBe('contact');
  });

  it('highlights the appointment CTA on /rendez-vous (previously kept the last link active)', () => {
    expect(activeLinkFor('/rendez-vous')).toBe('rendez-vous');
  });

  it('highlights nothing for unknown pages', () => {
    expect(activeLinkFor('/does-not-exist')).toBe('');
  });
});
