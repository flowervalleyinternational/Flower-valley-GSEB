export default function PrePrimaryContentSection() {
  return (
    <div className="elementor-element elementor-element-e18c942 e-flex e-con-boxed e-con e-parent">
      <div className="e-con-inner">
        <div className="elementor-element elementor-element-4a446f6 e-con-full e-flex e-con e-child">
          {/* Top 2-Column Grid: Feature Image + Pre-Primary Content */}
          <div className="elementor-element elementor-element-77199c6 e-con-full e-grid e-con e-child">
            <div className="elementor-element elementor-element-8debcd5 at-image-animation at-animation-image-style-1 at-shiny-glass-effect page-single-image elementor-widget elementor-widget-image">
              <img
                fetchPriority="high"
                decoding="async"
                width={2560}
                height={1706}
                src="/images/TCP_0105-scaled.jpg"
                alt="Flower Valley International School Pre-Primary"
                className="attachment-full size-full wp-image-10038"
              />
            </div>

            <div className="elementor-element elementor-element-282ff07 elementor-widget elementor-widget-text-editor reveal-up delay-100">
              <p>
                At FVIS, our Pre-Primary programme is designed to provide young learners with a
                joyful, engaging, and interactive classroom experience. We nurture every child’s
                natural curiosity and inspire them to explore the world around them through
                imagination, creativity, and hands-on learning.
              </p>
              <p>
                Children are encouraged to innovate, discover, and express themselves through a
                variety of activities such as dance, music, art, and craft. These experiences help
                build confidence, communication skills, and social development in a fun and caring
                environment.
              </p>
              <p>
                Through the use of pictures, models, symbols, and activity-based learning tools,
                children develop early mathematical and logical thinking skills. They learn to
                identify relationships between objects, sort and count items, recognize patterns,
                and understand sharing and representation in meaningful ways.
              </p>
              <p>
                At FVIS, we ensure that every toddler receives age-appropriate, enjoyable, and
                purposeful learning experiences that create a strong foundation for future academic
                success and lifelong learning.
              </p>
            </div>
          </div>

          {/* Bottom 3-Column Photo Cards */}
          <div className="elementor-element elementor-element-d6e4069 e-con-full e-flex e-con e-child">
            <div className="elementor-element elementor-element-ce33949 e-con-full e-flex e-con e-child">
              <div
                aria-label="Pre-Primary Learning Showcase 1"
                className="elementor-element elementor-element-ad4dd2b e-con-full e-flex e-con e-child reveal-up"
              />
              <div
                aria-label="Pre-Primary Learning Showcase 2"
                className="elementor-element elementor-element-99e1a05 e-con-full e-flex e-con e-child reveal-up delay-100"
              />
              <div
                aria-label="Pre-Primary Learning Showcase 3"
                className="elementor-element elementor-element-c71e0a6 e-con-full e-flex e-con e-child reveal-up delay-200"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
