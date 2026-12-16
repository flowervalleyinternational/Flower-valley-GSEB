export default function SecondaryContentSection() {
  return (
    <div className="elementor-element elementor-element-5eebcb15 e-flex e-con-boxed e-con e-parent">
      <div className="e-con-inner">
        <div className="elementor-element elementor-element-78e302 e-con-full e-flex e-con e-child">
          {/* Top 2-Column Grid: Feature Image + Secondary Content */}
          <div className="elementor-element elementor-element-8fd4cfd e-con-full e-grid e-con e-child">
            <div className="elementor-element elementor-element-6497d944 at-image-animation at-animation-image-style-1 at-shiny-glass-effect page-single-image elementor-widget elementor-widget-image">
              <img
                fetchPriority="high"
                decoding="async"
                width={2560}
                height={1706}
                src="/images/TCP_0413-scaled.jpg"
                alt="Flower Valley International School Secondary Programme"
                className="attachment-full size-full wp-image-10089"
              />
            </div>

            <div className="elementor-element elementor-element-1ab3e2c0 elementor-widget elementor-widget-text-editor reveal-up delay-100">
              <p>
                At FVIS, our Secondary programme follows the CBSE curriculum and is designed to
                prepare students for academic excellence, leadership, and future career pathways.
                We provide a structured and motivating learning environment where students are
                encouraged to think independently, set goals, and perform to their highest
                potential.
              </p>
              <p>
                The curriculum offers in-depth learning in core subjects including English,
                Mathematics, Science, Social Science, and additional languages. Through
                concept-based teaching, regular assessments, practical work, and project-based
                learning, students gain clarity, confidence, and strong examination readiness.
              </p>
              <p>
                We also focus on life skills, discipline, career awareness, digital literacy, and
                personality development to help students become responsible and capable
                individuals. Sports, cultural programmes, and extracurricular activities remain an
                integral part of their growth journey.
              </p>
              <p>
                At FVIS, our Secondary programme equips students with the academic strength and
                life skills required for success in higher education and beyond.
              </p>
            </div>
          </div>

          {/* Bottom 3-Column Photo Cards */}
          <div className="elementor-element elementor-element-7c2adb9e e-con-full e-flex e-con e-child">
            <div className="elementor-element elementor-element-6b2f7218 e-con-full e-flex e-con e-child">
              <div
                aria-label="Secondary Programme Learning Showcase 1"
                className="elementor-element elementor-element-ad4000e e-con-full e-flex e-con e-child reveal-up"
              />
              <div
                aria-label="Secondary Programme Learning Showcase 2"
                className="elementor-element elementor-element-3f68f9b6 e-con-full e-flex e-con e-child reveal-up delay-100"
              />
              <div
                aria-label="Secondary Programme Learning Showcase 3"
                className="elementor-element elementor-element-2d711928 e-con-full e-flex e-con e-child reveal-up delay-200"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
