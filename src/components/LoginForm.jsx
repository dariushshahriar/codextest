import { useState } from 'react';
import { authWithPhone } from '../services/api';

const IR_PHONE_PATTERN = /^09\d{9}$/;

export default function LoginForm({ onAuthenticated }) {
  const [phone, setPhone] = useState('');
  const [code, setCode] = useState('');
  const [step, setStep] = useState('phone');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  function validatePhone(value) {
    return IR_PHONE_PATTERN.test(value);
  }

  async function handleRequestCode(event) {
    event.preventDefault();
    setError('');
    setMessage('');

    if (!validatePhone(phone)) {
      setError('شماره موبایل معتبر ایران وارد کنید (مثال: 09123456789).');
      return;
    }

    setLoading(true);
    try {
      const payload = await authWithPhone({ number: phone });
      if (payload.token) {
        localStorage.setItem('melodigram_token', payload.token);
        onAuthenticated(payload.token);
        return;
      }

      setStep('code');
      setMessage(payload.message || 'کد تایید ارسال شد.');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleVerifyCode(event) {
    event.preventDefault();
    setError('');
    setMessage('');

    if (!code.trim()) {
      setError('لطفاً کد تایید را وارد کنید.');
      return;
    }

    setLoading(true);
    try {
      const payload = await authWithPhone({ number: phone, code });
      if (!payload.token) {
        throw new Error('توکن دریافت نشد.');
      }

      localStorage.setItem('melodigram_token', payload.token);
      onAuthenticated(payload.token);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="auth-shell">
      <form className="auth-card" onSubmit={step === 'phone' ? handleRequestCode : handleVerifyCode}>
        <h1>ورود به SpotiLike</h1>
        <p>برای ادامه باید با شماره موبایل ایران وارد شوید.</p>

        <label htmlFor="phone">شماره موبایل</label>
        <input
          id="phone"
          type="tel"
          inputMode="numeric"
          placeholder="09123456789"
          value={phone}
          onChange={(event) => setPhone(event.target.value.replace(/\D/g, '').slice(0, 11))}
          disabled={loading || step === 'code'}
        />

        {step === 'code' && (
          <>
            <label htmlFor="code">کد تایید</label>
            <input
              id="code"
              type="text"
              inputMode="numeric"
              placeholder="کد ارسال‌شده"
              value={code}
              onChange={(event) => setCode(event.target.value.replace(/\D/g, '').slice(0, 8))}
              disabled={loading}
            />
          </>
        )}

        {message && <p className="auth-message">{message}</p>}
        {error && <p className="error">{error}</p>}

        <button type="submit" disabled={loading}>
          {loading
            ? 'لطفاً صبر کنید...'
            : step === 'phone'
              ? 'ارسال کد / ورود'
              : 'تایید کد و ورود'}
        </button>
      </form>
    </section>
  );
}
