import { useEffect } from 'react';
import { GoogleReCaptchaProvider, useGoogleReCaptcha } from 'react-google-recaptcha-v3';

function Ready({ onReady }) {
  const { executeRecaptcha } = useGoogleReCaptcha();
  useEffect(() => {
    onReady(() => executeRecaptcha);
    return () => onReady(undefined);
  }, [executeRecaptcha, onReady]);
  return null;
}

export default function RecaptchaLoader({ siteKey, onReady }) {
  return <GoogleReCaptchaProvider reCaptchaKey={siteKey} scriptProps={{ async: true, defer: true, appendTo: 'head' }}>
    <Ready onReady={onReady} />
  </GoogleReCaptchaProvider>;
}
