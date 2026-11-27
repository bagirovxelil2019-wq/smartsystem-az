import Reveal from './Reveal';

export default function SectionHead({ eyebrow, title, lead, center = false, light = false }) {
  return (
    <Reveal>
      <div className={`max-w-3xl ${center ? 'mx-auto text-center' : ''}`}>
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h2 className={`h2 ${eyebrow ? 'mt-4' : ''} ${light ? '!text-white' : ''}`}>{title}</h2>
        {lead && <p className={`lead mt-4 ${light ? '!text-brand-100' : ''}`}>{lead}</p>}
      </div>
    </Reveal>
  );
}
