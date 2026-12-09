import { FormControl } from '@angular/forms';
import { localIsoDate, notPastDate, tunisianPhone } from './appointment.validators';

describe('appointment validators', () => {
  describe('tunisianPhone', () => {
    const check = (value: string) => tunisianPhone(new FormControl(value));

    it('accepts local and international Tunisian formats', () => {
      for (const value of ['29595314', '29 595 314', '+216 29 595 314', '0021675220777', '(+216) 75-220-777', '029595314']) {
        expect(check(value)).withContext(value).toBeNull();
      }
    });

    it('rejects numbers with a wrong length or first digit', () => {
      for (const value of ['1234567', '123456789', '19595314', '+33 6 12 34 56 78', 'abcdefgh']) {
        expect(check(value)).withContext(value).toEqual({ phone: true });
      }
    });

    it('leaves empty values to Validators.required', () => {
      expect(check('')).toBeNull();
    });
  });

  describe('localIsoDate', () => {
    it('formats with local date parts and zero padding', () => {
      expect(localIsoDate(new Date(2026, 0, 5, 23, 59))).toBe('2026-01-05');
    });
  });

  describe('notPastDate', () => {
    const check = (value: string) => notPastDate(new FormControl(value));

    it('accepts today and future dates', () => {
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      expect(check(localIsoDate())).toBeNull();
      expect(check(localIsoDate(tomorrow))).toBeNull();
    });

    it('rejects past dates', () => {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      expect(check(localIsoDate(yesterday))).toEqual({ pastDate: true });
    });

    it('rejects malformed values and ignores empty ones', () => {
      expect(check('12/05/2030')).toEqual({ date: true });
      expect(check('')).toBeNull();
    });
  });
});
