export default function PrimaryContentSection() {
  return (
    <div className="elementor-element elementor-element-e18c942 e-flex e-con-boxed e-con e-parent">
      <div className="e-con-inner">
        <div className="elementor-element elementor-element-f5ee459 e-con-full e-flex e-con e-child">
          <div className="elementor-element elementor-element-4482b1d e-con-full e-flex e-con e-child">
            {/* Top 2-Column Grid: Feature Image + Primary Content */}
            <div className="elementor-element elementor-element-832cc09 e-con-full e-grid e-con e-child">
              <div className="elementor-element elementor-element-4d4bc5d at-image-animation at-animation-image-style-1 at-shiny-glass-effect page-single-image elementor-widget elementor-widget-image">
                <img
                  fetchPriority="high"
                  decoding="async"
                  width={2560}
                  height={1706}
                  src="/images/TCP_0266-scaled.jpg"
                  alt="Flower Valley International School Primary Programme"
                  className="attachment-full size-full wp-image-10045"
                />
              </div>

              <div className="elementor-element elementor-element-7c2b4d6 elementor-widget elementor-widget-text-editor reveal-up delay-100">
                <p>
                  At FVIS, our Primary programme is thoughtfully designed to build a strong academic
                  foundation while nurturing confidence, creativity, and independent thinking in
                  every child. We create a stimulating and supportive learning environment where
                  students are encouraged to ask questions, explore ideas, and develop a lifelong
                  love for learning.
                </p>
                <p>
                  Our curriculum focuses on strengthening core subjects such as English,
                  Mathematics, Science, and Social Studies through engaging, activity-based, and
                  experiential learning methods. Students are guided to think critically, solve
                  problems, and apply their knowledge in real-life situations.
                </p>
                <p>
                  Beyond academics, we emphasize holistic development through art, music, sports,
                  technology, and co-curricular activities that help children discover their talents
                  and build teamwork, leadership, and communication skills.
                </p>
                <p>
                  At FVIS, we ensure that every child in the Primary years receives meaningful,
                  balanced, and enriching learning experiences that prepare them for higher
                  education and success in life.
                </p>
              </div>
            </div>

            {/* Bottom 3-Column Photo Cards */}
            <div className="elementor-element elementor-element-4e0c41c e-con-full e-flex e-con e-child">
              <div className="elementor-element elementor-element-b5822f3 e-con-full e-flex e-con e-child">
                <div
                  aria-label="Primary Programme Learning Showcase 1"
                  className="elementor-element elementor-element-25dcc47 e-con-full e-flex e-con e-child reveal-up"
                />
                <div
                  aria-label="Primary Programme Learning Showcase 2"
                  className="elementor-element elementor-element-41cfe07 e-con-full e-flex e-con e-child reveal-up delay-100"
                />
                <div
                  aria-label="Primary Programme Learning Showcase 3"
                  className="elementor-element elementor-element-7c09be4 e-con-full e-flex e-con e-child reveal-up delay-200"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
