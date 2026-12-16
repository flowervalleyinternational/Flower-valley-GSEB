import { env } from '@/config/env';

export default function ContactUsMapSection() {
  return (
    <div className="elementor-element elementor-element-79babfe e-flex e-con-boxed e-con e-parent">
      <div className="e-con-inner">
        <div className="elementor-element elementor-element-77d6173 e-con-full e-flex e-con e-child">
          <div className="elementor-element elementor-element-c4a5451 section-title at-heading-animation at-animation-heading-none elementor-widget elementor-widget-heading reveal-up">
            <h3 className="elementor-heading-title elementor-size-default">
              Our Location
            </h3>
          </div>

          <div className="elementor-element elementor-element-8c6c0fa at-heading-animation at-animation-heading-style-3 elementor-widget elementor-widget-heading">
            <h2 className="elementor-heading-title elementor-size-default reveal-up delay-100">
              Reach out and let&apos;s weave success together
            </h2>
          </div>
        </div>

        <div className="elementor-element elementor-element-466d79c e-con-full e-flex e-con e-child reveal-up delay-200">
          <div className="elementor-element elementor-element-f50d53a elementor-widget elementor-widget-text-editor">
            <iframe
              title="Flower Valley International School Location Map"
              style={{ border: 0 }}
              src={env.googleMapsEmbedUrl}
              width={600}
              height={450}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
