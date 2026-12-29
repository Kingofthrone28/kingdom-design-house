import React, { useState, useEffect, useRef, useMemo } from 'react';
import { useRouter } from 'next/router';
import { inquiryContext } from '../utils/acquisition';
import { getAttribution, trackAcquisition, trackConfirmedLead, trackOnce } from '../utils/analytics';
import { startSubmission, finishSubmission, editSubmission } from '../utils/inquirySession';
import dynamic from 'next/dynamic';
const RecaptchaLoader = dynamic(() => import('./RecaptchaLoader'), { ssr: false });
import { getContactFormData } from '../data/siteData';
import { handleFormSubmission } from '../utils/formSubmissionService';
import styles from '../styles/ContactForm.module.scss';
import processStyles from '../styles/ProcessSteps.module.scss';
import Button from './Atoms/Button';
import PhoneIcon from './Atoms/PhoneIcon';
import EmailIcon from './Atoms/EmailIcon';

const ContactFormInner = ({ embedded = false, recaptchaConfigured = true, executeRecaptcha, sectionRef, onActivate }) => {
  const Heading = embedded ? 'h2' : 'h1';
  const SectionHeading = embedded ? 'h3' : 'h2';
  const DetailHeading = embedded ? 'h4' : 'h3';
  const router = useRouter();
  const context = useMemo(() => inquiryContext(router.query), [router.query]);
  const submissionRef = useRef({ id: null, pending: false, delivered: false });
  const serviceEdited = useRef(false);
  const formStarted = useRef(false);
  const formConfig = getContactFormData();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: '',
    message: '',
    selfReportedSource: ''
  });
  
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  useEffect(() => {
    if (router.isReady && context.service && !serviceEdited.current) {
      setFormData(prev => ({ ...prev, service: context.service }));
    }
    if (router.isReady && context.cta === 'assistant-demo') trackOnce('demo_request_start', 'assistant-demo', context);
  }, [router.isReady, context]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    if (!editSubmission(submissionRef.current)) return;
    if (!formStarted.current) {
      formStarted.current = true;
      trackAcquisition('contact_form_start', context);
    }
    if (name === 'service') serviceEdited.current = true;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!startSubmission(submissionRef.current)) return;
    
    // Clear any previous errors
    setErrors({});
    setSubmitStatus(null);
    
    // Trim and clean form data before validation
    const cleanedFormData = {
      name: formData.name?.trim() || '',
      email: formData.email?.trim() || '',
      phone: formData.phone?.trim() || '', // Optional field - empty string is valid
      company: formData.company?.trim() || '',
      message: formData.message?.trim() || '',
      selfReportedSource: formData.selfReportedSource?.trim() || '',
      ...context,
      service: formData.service?.trim() || '',
      ...getAttribution()
    };
    
    setIsSubmitting(true);

    try {
      // Execute reCAPTCHA
      if (!executeRecaptcha) {
        throw new Error('reCAPTCHA not available');
      }

      const recaptchaToken = await executeRecaptcha('contact_form_submit');
      if (!recaptchaToken) throw new Error('reCAPTCHA returned no token');
      
      // Add reCAPTCHA token to cleaned form data
      const formDataWithRecaptcha = {
        ...cleanedFormData,
        recaptchaToken
      };

      const result = await handleFormSubmission(formDataWithRecaptcha, formConfig);
      
      if (result.success) {
        submissionRef.current.delivered = true;
        trackConfirmedLead('contact_form', submissionRef.current.id, result.notificationDelivered === true, { ...context, service: cleanedFormData.service });
        setSubmitStatus({
          type: 'success',
          message: result.message
        });
        // Reset form
        setFormData({
          name: '',
          email: '',
          phone: '',
          company: '',
          service: '',
          message: '',
          selfReportedSource: ''
        });
      } else {
        trackAcquisition('contact_form_error', context);
        setErrors(result.errors || {});
        setSubmitStatus({
          type: 'error',
          message: result.message
        });
      }
    } catch (error) {
      trackAcquisition('contact_form_error', context);
      setSubmitStatus({
        type: 'error',
        message: 'Your inquiry could not be confirmed. Please try again, or use the email or phone link on this page.'
      });
    } finally {
      finishSubmission(submissionRef.current, submissionRef.current.delivered);
      setIsSubmitting(false);
    }
  };

  const renderField = (fieldName, fieldConfig) => {
    const hasError = errors[fieldName];
    const fieldId = `contact-${fieldName}`;
    
    const baseInputProps = {
      id: fieldId,
      name: fieldName,
      value: formData[fieldName],
      onChange: handleInputChange,
      placeholder: fieldConfig.placeholder,
      autoComplete: { name: 'name', email: 'email', phone: 'tel', company: 'organization' }[fieldName],
      'aria-invalid': hasError ? true : undefined,
      'aria-describedby': hasError ? `${fieldId}-error` : undefined,
      className: `${styles.formField__input} ${hasError ? styles['formField__input--error'] : ''}`,
      required: fieldConfig.required || false
      // Note: HTML5 validation is handled by browser, but we override with React validation
      // Optional fields (like phone) should not have required attribute
    };

    return (
      <div key={fieldName} className={`${styles.formField} ${hasError ? styles['formField--error'] : ''}`}>
        <label htmlFor={fieldId} className={styles.formField__label}>
          {fieldConfig.label}
          {fieldConfig.required && <span className={styles.formField__required}>*</span>}
        </label>
        
        {fieldConfig.type === 'textarea' ? (
          <textarea
            {...baseInputProps}
            rows="5"
            className={`${styles.formField__input} ${styles.formField__textarea} ${hasError ? styles['formField__input--error'] : ''}`}
          />
        ) : fieldConfig.type === 'select' ? (
          <select {...baseInputProps}>
            {fieldConfig.options.map(option => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        ) : (
          <input
            {...baseInputProps}
            type={fieldConfig.type}
          />
        )}
        
        {hasError && (
          <span id={`${fieldId}-error`} className={styles.formField__error}>
            {errors[fieldName]}
          </span>
        )}
      </div>
    );
  };

  return (
    <section
      ref={sectionRef}
      onFocusCapture={onActivate}
      id={embedded ? 'contact-team' : undefined}
      aria-labelledby={embedded ? 'contact-team-title' : undefined}
      className={`${styles.contactForm} ${embedded ? styles['contactForm--embedded'] : ''}`}
    >
      <div className={styles.contactForm__container}>
        {/* Header */}
        <div className={styles.contactForm__header}>
          <Heading
            id={embedded ? 'contact-team-title' : undefined}
            className={embedded ? processStyles.processSteps__title : styles.contactForm__title}
          >
            {embedded ? <>Not sure where to start? <span className={processStyles.processSteps__title__highlight}>Contact our team</span></> : formConfig.title}
          </Heading>
          <p className={styles.contactForm__subtitle}>
            {formConfig.subtitle}
          </p>
        </div>

        <div className={styles.contactForm__content}>
          {/* Contact Information */}
          <div className={styles.contactForm__info}>
            <SectionHeading className={styles.contactForm__sectionTitle}>Get In Touch</SectionHeading>
            <p className={styles.contactForm__sectionDescription}>
              We're here to help you succeed. Reach out to us through any of these channels.
            </p>

            <div className={styles.contactForm__methods}>
              {formConfig.contactMethods.map((method, index) => (
                <div key={index} className={styles.contactForm__method}>
                  <div className={styles.contactForm__methodIcon}>
                    {method.type === 'phone' && <PhoneIcon />}
                    {method.type === 'email' && <EmailIcon />}
                    {method.type === 'location' && <span>📍</span>}
                  </div>
                  <div className={styles.contactForm__methodDetails}>
                    <DetailHeading className={styles.contactForm__methodLabel}>{method.label}</DetailHeading>
                    {method.action ? (
                      <a 
                        href={method.action} 
                        className={styles.contactForm__methodValue}
                      >
                        {method.value}
                      </a>
                    ) : (
                      <span className={styles.contactForm__methodValue}>
                        {method.value}
                      </span>
                    )}
                    <span className={styles.contactForm__methodDescription}>
                      {method.description}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className={styles.contactForm__hours}>
              <DetailHeading className={styles.contactForm__hoursTitle}>{formConfig.businessHours.title}</DetailHeading>
              <div className={styles.contactForm__hoursList}>
                {formConfig.businessHours.hours.map((hour, index) => (
                  <div key={index} className={styles.contactForm__hourItem}>
                    <span className={styles.contactForm__hourDay}>{hour.day}</span>
                    <span className={styles.contactForm__hourTime}>{hour.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className={styles.contactForm__formSection}>
            <SectionHeading className={styles.contactForm__sectionTitle}>Send Us a Message</SectionHeading>
            {!recaptchaConfigured && <p role="status">The inquiry form is temporarily unavailable. Please use the email or phone link on this page to discuss your project.</p>}
            
            {recaptchaConfigured && !executeRecaptcha && <p role="status">Preparing secure submission. If this does not finish, please use the email or phone link above.</p>}
            {submitStatus && (
              <div role="status" className={`${styles.contactForm__status} ${styles[`contactForm__status--${submitStatus.type}`]}`}>
                {submitStatus.message}
              </div>
            )}

            <form onSubmit={handleSubmit} className={styles.contactForm__form}>
              <div className={styles.contactForm__formRow}>
                {renderField('name', formConfig.fields.name)}
                {renderField('email', formConfig.fields.email)}
              </div>

              <div className={styles.contactForm__formRow}>
                {renderField('phone', formConfig.fields.phone)}
                {renderField('company', formConfig.fields.company)}
              </div>

              {renderField('service', formConfig.fields.service)}
              {renderField('message', formConfig.fields.message)}
              {renderField('selfReportedSource', formConfig.fields.selfReportedSource)}
              <p>For business inquiries only. Please do not include patient information, passwords, or confidential records.</p>

              <Button 
                type="submit" 
                variant="secondary" 
                size="large"
                disabled={isSubmitting || !recaptchaConfigured || !executeRecaptcha}
              >
                {isSubmitting ? formConfig.submitButton.loadingText : formConfig.submitButton.text}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

// Keep the form mounted while the independent verification provider loads.
const ContactForm = ({ embedded = false }) => {
  const recaptchaSiteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;
  const sectionRef = useRef(null);
  const [active, setActive] = useState(false);
  const [executeRecaptcha, setExecuteRecaptcha] = useState();
  useEffect(() => {
    if (!recaptchaSiteKey || active) return;
    if (!('IntersectionObserver' in window)) { setActive(true); return; }
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) { setActive(true); observer.disconnect(); }
    }, { rootMargin: '400px' });
    observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, [active, recaptchaSiteKey]);
  return <>
    <ContactFormInner embedded={embedded} recaptchaConfigured={Boolean(recaptchaSiteKey)} executeRecaptcha={executeRecaptcha} sectionRef={sectionRef} onActivate={() => setActive(true)} />
    {active && recaptchaSiteKey && <RecaptchaLoader siteKey={recaptchaSiteKey} onReady={setExecuteRecaptcha} />}
  </>;
};

export default ContactForm;
