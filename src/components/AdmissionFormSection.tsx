'use client';

import { useState, FormEvent } from 'react';
import axios from 'axios';
import { env } from '@/config/env';

interface AdmissionFormState {
  honeypot: string;
  firstName: string;
  middleName: string;
  lastName: string;
  dobDay: string;
  dobMonth: string;
  dobYear: string;
  admissionClass: string;
  language: string;
  stream: string;
  email: string;
  phone: string;
  referralSource: string;
}

interface FieldErrors {
  name?: string;
  dob?: string;
  admissionClass?: string;
  language?: string;
  stream?: string;
  email?: string;
  phone?: string;
  referralSource?: string;
}

const initialFormState: AdmissionFormState = {
  honeypot: '',
  firstName: '',
  middleName: '',
  lastName: '',
  dobDay: '',
  dobMonth: '',
  dobYear: '',
  admissionClass: 'Jr.K.G / Sr.K.G',
  language: '',
  stream: '',
  email: '',
  phone: '',
  referralSource: '',
};

const CLASS_OPTIONS = [
  'Jr.K.G / Sr.K.G',
  'Std-1 to 5',
  'Std-6 to 8',
  'Std-9 - 10',
  'Std-11 - 12 Commerce',
  'Administrative',
];

const DAYS = Array.from({ length: 31 }, (_, i) => String(i + 1));
const MONTHS = Array.from({ length: 12 }, (_, i) => String(i + 1));
const YEARS = Array.from({ length: 2027 - 1920 + 1 }, (_, i) =>
  String(2027 - i)
);

/**
 * Interactive Admission Registration Form migrated from Gravity Forms (#gform_1).
 */
export default function AdmissionFormSection() {
  const [form, setForm] = useState<AdmissionFormState>(initialFormState);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<
    'idle' | 'submitting' | 'submitted' | 'error'
  >('idle');
  const [statusMessage, setStatusMessage] = useState<string>('');

  const validate = (): FieldErrors => {
    const nextErrors: FieldErrors = {};

    if (!form.firstName.trim() || !form.lastName.trim()) {
      nextErrors.name =
        'This field is required. Please complete the following fields: First, Last.';
    }

    if (!form.dobDay || !form.dobMonth || !form.dobYear) {
      nextErrors.dob = 'This field is required. Please enter a complete date.';
    }

    if (!form.admissionClass.trim()) {
      nextErrors.admissionClass = 'This field is required.';
    }

    if (!form.language.trim()) {
      nextErrors.language = 'This field is required.';
    }

    if (!form.stream.trim()) {
      nextErrors.stream = 'This field is required.';
    }

    if (!form.email.trim()) {
      nextErrors.email = 'This field is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'The email address entered is invalid, please check the formatting (e.g. email@domain.com).';
    }

    const digitsOnly = form.phone.replace(/\D/g, '');
    if (!form.phone.trim()) {
      nextErrors.phone = 'This field is required.';
    } else if (digitsOnly.length !== 10) {
      nextErrors.phone = 'Please enter a valid 10 digit phone number.';
    }

    if (!form.referralSource.trim()) {
      nextErrors.referralSource = 'This field is required.';
    }

    return nextErrors;
  };

  const handleFieldChange = (
    field: keyof AdmissionFormState,
    value: string,
    errorKey?: keyof FieldErrors
  ) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errorKey && errors[errorKey]) {
      setErrors((prev) => ({ ...prev, [errorKey]: undefined }));
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Anti-spam honeypot check
    if (form.honeypot.trim() !== '') {
      setStatus('submitted');
      setStatusMessage(
        'Thanks for contacting us! We will get in touch with you shortly.'
      );
      return;
    }

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus('error');
      setStatusMessage(
        'There was a problem with your submission. Please review the fields below.'
      );
      return;
    }

    setErrors({});
    setStatus('submitting');
    setStatusMessage('');

    try {
      const response = await axios.post(`${env.apiUrl}/api/admission`, {
        firstName: form.firstName.trim(),
        middleName: form.middleName.trim(),
        lastName: form.lastName.trim(),
        dobDay: form.dobDay,
        dobMonth: form.dobMonth,
        dobYear: form.dobYear,
        admissionClass: form.admissionClass,
        language: form.language.trim(),
        stream: form.stream.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        referralSource: form.referralSource.trim(),
      });

      if (response.data?.success) {
        setStatus('submitted');
        setStatusMessage(
          response.data.message ||
            'Thank you for submitting your admission registration form! Our admissions team will reach out to you shortly.'
        );
        setForm(initialFormState);
      } else {
        setStatus('error');
        setStatusMessage(
          response.data?.message ||
            'There was a problem submitting the form. Please try again.'
        );
      }
    } catch (err) {
      let errMsg =
        'Unable to submit your registration right now. Please try again later or call us at +(91) 75676 63000.';
      if (axios.isAxiosError(err) && err.response?.data?.message) {
        errMsg = err.response.data.message;
      }
      setStatus('error');
      setStatusMessage(errMsg);
    }
  };

  return (
    <div className="page-single-post single-page">
      <div className="container">
        <div className="row">
          <div className="col-md-12">
            <div className="post-content">
              <div className="post-entry kiddin-block-style">
                <div
                  data-elementor-type="wp-page"
                  data-elementor-id="10240"
                  className="elementor elementor-10240 elementor-kit-9622"
                >
                  <div className="elementor-element elementor-element-43d9ab1 e-flex e-con-boxed e-con e-parent e-lazyloaded">
                    <div className="e-con-inner">
                      <div className="elementor-element elementor-element-3b97b1d elementor-widget elementor-widget-shortcode">
                        <div className="elementor-shortcode">
                          {status === 'submitted' ? (
                            <div
                              id="gform_confirmation_wrapper_1"
                              className="gform_confirmation_wrapper"
                              tabIndex={-1}
                            >
                              <div
                                id="gform_confirmation_message_1"
                                className="gform_confirmation_message"
                              >
                                <p>{statusMessage}</p>
                                <button
                                  type="button"
                                  className="gform_button button"
                                  style={{ marginTop: '16px' }}
                                  onClick={() => {
                                    setStatus('idle');
                                    setStatusMessage('');
                                  }}
                                >
                                  Submit Another Application
                                </button>
                              </div>
                            </div>
                          ) : (
                            <div
                              className={`gf_browser_chrome gform_wrapper gform-theme gform-theme--foundation gform-theme--framework gform-theme--orbital ${
                                status === 'error' ? 'gform_validation_error' : ''
                              }`}
                              data-form-index="0"
                              data-form-theme="orbital"
                              id="gform_wrapper_1"
                            >
                              <div className="gform_heading">
                                <h2 className="gform_title">Registration form</h2>
                                <p className="gform_description"></p>
                              </div>

                              {status === 'error' && statusMessage && (
                                <div
                                  className="gform_validation_errors"
                                  id="gform_1_validation_container"
                                  tabIndex={-1}
                                  role="alert"
                                >
                                  <h2 className="gform_submission_error">
                                    <span className="gform-icon" aria-hidden="true">
                                      !
                                    </span>
                                    {statusMessage}
                                  </h2>
                                </div>
                              )}

                              <form
                                method="post"
                                encType="multipart/form-data"
                                id="gform_1"
                                action="/admission-form"
                                data-formid="1"
                                noValidate
                                onSubmit={handleSubmit}
                              >
                                <div className="gform-body gform_body">
                                  <div
                                    id="gform_fields_1"
                                    className="gform_fields top_label form_sublabel_above description_above validation_below"
                                  >
                                    {/* Honeypot Field (hidden for anti-spam compatibility) */}
                                    <div
                                      id="field_1_12"
                                      className="gfield gfield--type-honeypot gform_validation_container field_sublabel_above gfield--has-description field_description_above field_validation_below gfield_visibility_visible"
                                    >
                                      <label
                                        className="gfield_label gform-field-label"
                                        htmlFor="input_1_12"
                                      >
                                        URL
                                      </label>
                                      <div
                                        className="gfield_description"
                                        id="gfield_description_1_12"
                                      >
                                        This field is for validation purposes and should be left unchanged.
                                      </div>
                                      <div className="ginput_container">
                                        <input
                                          name="input_12"
                                          id="input_1_12"
                                          type="text"
                                          value={form.honeypot}
                                          onChange={(e) =>
                                            handleFieldChange('honeypot', e.target.value)
                                          }
                                          autoComplete="new-password"
                                        />
                                      </div>
                                    </div>

                                    {/* Child's Name */}
                                    <fieldset
                                      id="field_1_1"
                                      className={`gfield gfield--type-name gfield--input-type-name gfield--width-full gfield_contains_required field_sublabel_above gfield--no-description field_description_above field_validation_below gfield_visibility_visible ${
                                        errors.name ? 'gfield_error' : ''
                                      }`}
                                    >
                                      <legend className="gfield_label gform-field-label gfield_label_before_complex">
                                        Enter Your Child&apos;s Name
                                        <span className="gfield_required">
                                          <span className="gfield_required gfield_required_text">
                                            (Required)
                                          </span>
                                        </span>
                                      </legend>
                                      <div
                                        className="ginput_complex ginput_container ginput_container--name no_prefix has_first_name has_middle_name has_last_name no_suffix gf_name_has_3 ginput_container_name gform-grid-row"
                                        id="input_1_1"
                                      >
                                        <span
                                          id="input_1_1_3_container"
                                          className="name_first gform-grid-col gform-grid-col--size-auto"
                                        >
                                          <label
                                            htmlFor="input_1_1_3"
                                            className="gform-field-label gform-field-label--type-sub"
                                          >
                                            First
                                          </label>
                                          <input
                                            type="text"
                                            name="input_1.3"
                                            id="input_1_1_3"
                                            value={form.firstName}
                                            onChange={(e) =>
                                              handleFieldChange('firstName', e.target.value, 'name')
                                            }
                                            aria-required="true"
                                            aria-invalid={Boolean(errors.name)}
                                            autoComplete="given-name"
                                          />
                                        </span>
                                        <span
                                          id="input_1_1_4_container"
                                          className="name_middle gform-grid-col gform-grid-col--size-auto"
                                        >
                                          <label
                                            htmlFor="input_1_1_4"
                                            className="gform-field-label gform-field-label--type-sub"
                                          >
                                            Middle
                                          </label>
                                          <input
                                            type="text"
                                            name="input_1.4"
                                            id="input_1_1_4"
                                            value={form.middleName}
                                            onChange={(e) =>
                                              handleFieldChange('middleName', e.target.value)
                                            }
                                            aria-required="false"
                                            autoComplete="additional-name"
                                          />
                                        </span>
                                        <span
                                          id="input_1_1_6_container"
                                          className="name_last gform-grid-col gform-grid-col--size-auto"
                                        >
                                          <label
                                            htmlFor="input_1_1_6"
                                            className="gform-field-label gform-field-label--type-sub"
                                          >
                                            Last
                                          </label>
                                          <input
                                            type="text"
                                            name="input_1.6"
                                            id="input_1_1_6"
                                            value={form.lastName}
                                            onChange={(e) =>
                                              handleFieldChange('lastName', e.target.value, 'name')
                                            }
                                            aria-required="true"
                                            aria-invalid={Boolean(errors.name)}
                                            autoComplete="family-name"
                                          />
                                        </span>
                                      </div>
                                      {errors.name && (
                                        <div
                                          id="validation_message_1_1"
                                          className="gfield_description validation_message gfield_validation_message"
                                          role="alert"
                                        >
                                          {errors.name}
                                        </div>
                                      )}
                                    </fieldset>

                                    {/* Child's Date Of Birth */}
                                    <fieldset
                                      id="field_1_4"
                                      className={`gfield gfield--type-date gfield--input-type-date gfield--input-type-datedropdown gfield--width-full gfield_contains_required field_sublabel_above gfield--no-description field_description_above field_validation_below gfield_visibility_visible ${
                                        errors.dob ? 'gfield_error' : ''
                                      }`}
                                    >
                                      <legend className="gfield_label gform-field-label">
                                        Enter Your Child&apos;s Date Of Birth
                                        <span className="gfield_required">
                                          <span className="gfield_required gfield_required_text">
                                            (Required)
                                          </span>
                                        </span>
                                      </legend>
                                      <div
                                        id="input_1_4"
                                        className="ginput_container ginput_complex gform-grid-row"
                                      >
                                        <div
                                          id="input_1_4_2_container"
                                          className="gfield_date_dropdown_day ginput_container ginput_container_date gform-grid-col"
                                        >
                                          <label
                                            htmlFor="input_1_4_2"
                                            className="gform-field-label gform-field-label--type-sub hidden_sub_label screen-reader-text"
                                          >
                                            Day
                                          </label>
                                          <select
                                            name="input_4[]"
                                            id="input_1_4_2"
                                            aria-required="true"
                                            aria-invalid={Boolean(errors.dob)}
                                            value={form.dobDay}
                                            onChange={(e) =>
                                              handleFieldChange('dobDay', e.target.value, 'dob')
                                            }
                                          >
                                            <option value="">Day</option>
                                            {DAYS.map((day) => (
                                              <option key={day} value={day}>
                                                {day}
                                              </option>
                                            ))}
                                          </select>
                                        </div>

                                        <div
                                          id="input_1_4_1_container"
                                          className="gfield_date_dropdown_month ginput_container ginput_container_date gform-grid-col"
                                        >
                                          <label
                                            htmlFor="input_1_4_1"
                                            className="gform-field-label gform-field-label--type-sub hidden_sub_label screen-reader-text"
                                          >
                                            Month
                                          </label>
                                          <select
                                            name="input_4[]"
                                            id="input_1_4_1"
                                            aria-required="true"
                                            aria-invalid={Boolean(errors.dob)}
                                            value={form.dobMonth}
                                            onChange={(e) =>
                                              handleFieldChange('dobMonth', e.target.value, 'dob')
                                            }
                                          >
                                            <option value="">Month</option>
                                            {MONTHS.map((month) => (
                                              <option key={month} value={month}>
                                                {month}
                                              </option>
                                            ))}
                                          </select>
                                        </div>

                                        <div
                                          id="input_1_4_3_container"
                                          className="gfield_date_dropdown_year ginput_container ginput_container_date gform-grid-col"
                                        >
                                          <label
                                            htmlFor="input_1_4_3"
                                            className="gform-field-label gform-field-label--type-sub hidden_sub_label screen-reader-text"
                                          >
                                            Year
                                          </label>
                                          <select
                                            name="input_4[]"
                                            id="input_1_4_3"
                                            aria-required="true"
                                            aria-invalid={Boolean(errors.dob)}
                                            value={form.dobYear}
                                            onChange={(e) =>
                                              handleFieldChange('dobYear', e.target.value, 'dob')
                                            }
                                          >
                                            <option value="">Year</option>
                                            {YEARS.map((year) => (
                                              <option key={year} value={year}>
                                                {year}
                                              </option>
                                            ))}
                                          </select>
                                        </div>
                                      </div>
                                      {errors.dob && (
                                        <div
                                          id="validation_message_1_4"
                                          className="gfield_description validation_message gfield_validation_message"
                                          role="alert"
                                        >
                                          {errors.dob}
                                        </div>
                                      )}
                                    </fieldset>

                                    {/* Select Class For Admission */}
                                    <div
                                      id="field_1_5"
                                      className={`gfield gfield--type-select gfield--input-type-select gfield--width-half gfield_contains_required field_sublabel_above gfield--no-description field_description_above field_validation_below gfield_visibility_visible ${
                                        errors.admissionClass ? 'gfield_error' : ''
                                      }`}
                                    >
                                      <label
                                        className="gfield_label gform-field-label"
                                        htmlFor="input_1_5"
                                      >
                                        Select Class For Admission
                                        <span className="gfield_required">
                                          <span className="gfield_required gfield_required_text">
                                            (Required)
                                          </span>
                                        </span>
                                      </label>
                                      <div className="ginput_container ginput_container_select">
                                        <select
                                          name="input_5"
                                          id="input_1_5"
                                          className="large gfield_select"
                                          aria-required="true"
                                          aria-invalid={Boolean(errors.admissionClass)}
                                          value={form.admissionClass}
                                          onChange={(e) =>
                                            handleFieldChange(
                                              'admissionClass',
                                              e.target.value,
                                              'admissionClass'
                                            )
                                          }
                                        >
                                          {CLASS_OPTIONS.map((opt) => (
                                            <option key={opt} value={opt}>
                                              {opt}
                                            </option>
                                          ))}
                                        </select>
                                      </div>
                                      {errors.admissionClass && (
                                        <div
                                          id="validation_message_1_5"
                                          className="gfield_description validation_message gfield_validation_message"
                                          role="alert"
                                        >
                                          {errors.admissionClass}
                                        </div>
                                      )}
                                    </div>

                                    {/* Language */}
                                    <div
                                      id="field_1_6"
                                      className={`gfield gfield--type-text gfield--input-type-text gfield--width-half gfield_contains_required field_sublabel_above gfield--no-description field_description_above field_validation_below gfield_visibility_visible ${
                                        errors.language ? 'gfield_error' : ''
                                      }`}
                                    >
                                      <label
                                        className="gfield_label gform-field-label"
                                        htmlFor="input_1_6"
                                      >
                                        Language
                                        <span className="gfield_required">
                                          <span className="gfield_required gfield_required_text">
                                            (Required)
                                          </span>
                                        </span>
                                      </label>
                                      <div className="ginput_container ginput_container_text">
                                        <input
                                          name="input_6"
                                          id="input_1_6"
                                          type="text"
                                          value={form.language}
                                          onChange={(e) =>
                                            handleFieldChange('language', e.target.value, 'language')
                                          }
                                          className="large"
                                          aria-required="true"
                                          aria-invalid={Boolean(errors.language)}
                                        />
                                      </div>
                                      {errors.language && (
                                        <div
                                          id="validation_message_1_6"
                                          className="gfield_description validation_message gfield_validation_message"
                                          role="alert"
                                        >
                                          {errors.language}
                                        </div>
                                      )}
                                    </div>

                                    {/* Stream */}
                                    <div
                                      id="field_1_7"
                                      className={`gfield gfield--type-text gfield--input-type-text gfield--width-half gfield_contains_required field_sublabel_above gfield--no-description field_description_above field_validation_below gfield_visibility_visible ${
                                        errors.stream ? 'gfield_error' : ''
                                      }`}
                                    >
                                      <label
                                        className="gfield_label gform-field-label"
                                        htmlFor="input_1_7"
                                      >
                                        Stream
                                        <span className="gfield_required">
                                          <span className="gfield_required gfield_required_text">
                                            (Required)
                                          </span>
                                        </span>
                                      </label>
                                      <div className="ginput_container ginput_container_text">
                                        <input
                                          name="input_7"
                                          id="input_1_7"
                                          type="text"
                                          value={form.stream}
                                          onChange={(e) =>
                                            handleFieldChange('stream', e.target.value, 'stream')
                                          }
                                          className="large"
                                          aria-required="true"
                                          aria-invalid={Boolean(errors.stream)}
                                        />
                                      </div>
                                      {errors.stream && (
                                        <div
                                          id="validation_message_1_7"
                                          className="gfield_description validation_message gfield_validation_message"
                                          role="alert"
                                        >
                                          {errors.stream}
                                        </div>
                                      )}
                                    </div>

                                    {/* Email Id */}
                                    <div
                                      id="field_1_2"
                                      className={`gfield gfield--type-email gfield--input-type-email gfield--width-half gfield_contains_required field_sublabel_above gfield--no-description field_description_above field_validation_below gfield_visibility_visible ${
                                        errors.email ? 'gfield_error' : ''
                                      }`}
                                    >
                                      <label
                                        className="gfield_label gform-field-label"
                                        htmlFor="input_1_2"
                                      >
                                        Enter Your Email Id
                                        <span className="gfield_required">
                                          <span className="gfield_required gfield_required_text">
                                            (Required)
                                          </span>
                                        </span>
                                      </label>
                                      <div className="ginput_container ginput_container_email">
                                        <input
                                          name="input_2"
                                          id="input_1_2"
                                          type="email"
                                          value={form.email}
                                          onChange={(e) =>
                                            handleFieldChange('email', e.target.value, 'email')
                                          }
                                          className="large"
                                          aria-required="true"
                                          aria-invalid={Boolean(errors.email)}
                                        />
                                      </div>
                                      {errors.email && (
                                        <div
                                          id="validation_message_1_2"
                                          className="gfield_description validation_message gfield_validation_message"
                                          role="alert"
                                        >
                                          {errors.email}
                                        </div>
                                      )}
                                    </div>

                                    {/* 10 Digit Phone Number */}
                                    <div
                                      id="field_1_9"
                                      className={`gfield gfield--type-phone gfield--input-type-phone gfield--width-half gfield_contains_required field_sublabel_above gfield--no-description field_description_above field_validation_below gfield_visibility_visible ${
                                        errors.phone ? 'gfield_error' : ''
                                      }`}
                                    >
                                      <label
                                        className="gfield_label gform-field-label"
                                        htmlFor="input_1_9"
                                      >
                                        Enter Your 10 Digit Phone Number
                                        <span className="gfield_required">
                                          <span className="gfield_required gfield_required_text">
                                            (Required)
                                          </span>
                                        </span>
                                      </label>
                                      <div className="ginput_container ginput_container_phone">
                                        <input
                                          name="input_9"
                                          id="input_1_9"
                                          type="tel"
                                          value={form.phone}
                                          onChange={(e) =>
                                            handleFieldChange('phone', e.target.value, 'phone')
                                          }
                                          className="large"
                                          aria-required="true"
                                          aria-invalid={Boolean(errors.phone)}
                                        />
                                      </div>
                                      {errors.phone && (
                                        <div
                                          id="validation_message_1_9"
                                          className="gfield_description validation_message gfield_validation_message"
                                          role="alert"
                                        >
                                          {errors.phone}
                                        </div>
                                      )}
                                    </div>

                                    {/* How did you come to know about us? */}
                                    <div
                                      id="field_1_10"
                                      className={`gfield gfield--type-text gfield--input-type-text gfield--width-half gfield_contains_required field_sublabel_above gfield--no-description field_description_above field_validation_below gfield_visibility_visible ${
                                        errors.referralSource ? 'gfield_error' : ''
                                      }`}
                                    >
                                      <label
                                        className="gfield_label gform-field-label"
                                        htmlFor="input_1_10"
                                      >
                                        How did you come to know about us?
                                        <span className="gfield_required">
                                          <span className="gfield_required gfield_required_text">
                                            (Required)
                                          </span>
                                        </span>
                                      </label>
                                      <div className="ginput_container ginput_container_text">
                                        <input
                                          name="input_10"
                                          id="input_1_10"
                                          type="text"
                                          value={form.referralSource}
                                          onChange={(e) =>
                                            handleFieldChange(
                                              'referralSource',
                                              e.target.value,
                                              'referralSource'
                                            )
                                          }
                                          className="large"
                                          aria-required="true"
                                          aria-invalid={Boolean(errors.referralSource)}
                                        />
                                      </div>
                                      {errors.referralSource && (
                                        <div
                                          id="validation_message_1_10"
                                          className="gfield_description validation_message gfield_validation_message"
                                          role="alert"
                                        >
                                          {errors.referralSource}
                                        </div>
                                      )}
                                    </div>

                                    <div
                                      id="field_1_11"
                                      className="gfield gfield--type-html gfield--input-type-html gfield_html gfield_no_follows_desc field_sublabel_above gfield--no-description field_description_above field_validation_below gfield_visibility_hidden"
                                    />
                                  </div>
                                </div>

                                <div className="gform-footer gform_footer top_label">
                                  <input
                                    type="submit"
                                    id="gform_submit_button_1"
                                    className="gform_button button"
                                    value={
                                      status === 'submitting'
                                        ? 'Submitting...'
                                        : 'Submit'
                                    }
                                    disabled={status === 'submitting'}
                                  />
                                </div>
                              </form>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
