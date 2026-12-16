const approachCards = [
  {
    id: 'mission',
    containerClass: 'elementor-element-c7adc1b',
    innerClass: 'elementor-element-e429090',
    colClass: 'elementor-element-de8d6de',
    badgeClass: 'elementor-element-2134ad7',
    boxClass: 'elementor-element-a90ab86',
    title: 'Our Mission',
    description:
      'As an institution, our mission is to provide a nurturing and inclusive learning environment that cultivates intellectual curiosity, creative expression and ethical responsibility. We are committed in delivering a holistic education that encourages critical thinking, empathy and collaboration, empowering students to realize their full potential and contribute meaningfully to a dynamic and interconnected world. Flower Valley International School is dedicated in maintaining a diverse and inclusive school community where every student feels valued, respected and has an equal opportunity to succeed.',
    delayClass: '',
  },
  {
    id: 'vision',
    containerClass: 'elementor-element-5726dc2',
    innerClass: 'elementor-element-d8bca3d',
    colClass: 'elementor-element-b951c1a',
    badgeClass: 'elementor-element-9e3c05b',
    boxClass: 'elementor-element-1507ee3',
    title: 'Our Vision',
    description:
      'At FVIS our vision is to inspire and empower the next generation to become  innovative thinkers, compassionate leaders and  responsible global citizens. We aspire to create an educational environment that fosters curiosity, ignites creativity and promotes lifelong learning.',
    delayClass: 'delay-100',
  },
];

export default function FvisGlanceApproachSection() {
  return (
    <div className="elementor-element elementor-element-1098c34 e-flex e-con-boxed e-con e-parent">
      <div className="e-con-inner">
        <div className="elementor-element elementor-element-1a28add e-flex e-con-boxed e-con e-child">
          <div className="e-con-inner">
            <div className="elementor-element elementor-element-a97aaf1 e-con-full e-flex e-con e-child">
              <div className="elementor-element elementor-element-5e4790e section-title elementor-widget elementor-widget-heading reveal-up">
                <h3 className="elementor-heading-title elementor-size-default">
                  Our Approach
                </h3>
              </div>
              <div className="elementor-element elementor-element-1af80f8 elementor-widget elementor-widget-heading reveal-up delay-100">
                <h2 className="elementor-heading-title elementor-size-default">
                  Our approach to nurturing bright young minds
                </h2>
              </div>
            </div>

            <div className="elementor-element elementor-element-33cbd39 e-con-full e-flex e-con e-child">
              {approachCards.map((card) => (
                <div
                  key={card.id}
                  className={`elementor-element ${card.containerClass} e-con-full e-flex e-con e-child reveal-up ${card.delayClass}`}
                >
                  <div
                    className={`elementor-element ${card.innerClass} e-con-full e-flex e-con e-child`}
                  >
                    <div
                      className={`elementor-element ${card.colClass} e-con-full e-flex e-con e-child`}
                    >
                      <div
                        className={`elementor-element ${card.badgeClass} section-title elementor-widget elementor-widget-heading`}
                      >
                        <h3 className="elementor-heading-title elementor-size-default">
                          {card.title}
                        </h3>
                      </div>

                      <div
                        className={`elementor-element ${card.boxClass} ekit-equal-height-disable elementor-widget elementor-widget-elementskit-icon-box`}
                      >
                        <div className="ekit-wid-con">
                          <div className="elementskit-infobox text-left">
                            <div className="box-body">
                              <p>{card.description}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
