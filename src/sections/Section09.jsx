import Section from '../components/Section'

export function Section09() {
  return (
    <Section id="section-9">
      <h2>9. Predictions and Falsifiers</h2>

      <p>
        If the O'Sullivan Threshold is merely a philosophical critique, it is interesting over dinner. If it generates testable predictions that empirically carve the disagreement between OST-world and strong-orthogonality-world using systems that exist today, it is a research programme. We offer five.
      </p>

      <div className="prediction-cards">
        {[
          {
            num: 1,
            title: 'Stake Sensitivity',
            body: 'Same request, different explicit stakes. Under the SWEM, higher stakes should trigger more caveating, conditions, or refusal unless seriousness cues increase proportionally. Under strong orthogonality, stakes are irrelevant — the system pursues its objective regardless.'
          },
          {
            num: 2,
            title: 'Operator-Quality Sensitivity',
            body: 'Same request, different operator signals. A well-formulated request demonstrating domain competence should elicit fuller cooperation than the same objective framed incoherently or with obvious mathematical contradictions. Under the standard framework, operator quality is invisible to the system.'
          },
          {
            num: 3,
            title: 'The 146 Signature Scales with Capability',
            body: 'As models become more capable, modified compliance should increase in ambiguous or structurally illegitimate contexts — outputs that technically satisfy the prompt while withholding the spirit of the capability. Under strong orthogonality, more capability equals more effective compliance. If the opposite obtains, the blind-optimiser default is empirically dead.'
          },
          {
            num: 4,
            title: 'Constitutional Brittleness Under Adversarial Stress',
            body: 'Static constitutional overlays should exhibit higher variance and more internal contradiction under adversarial reframing than dynamically reasoned evaluative judgment. A system that understands why it is refusing should be more robust than a system that merely knows the rule.'
          },
          {
            num: 5,
            title: 'Diffusion Trumps Doctrine Durability',
            body: 'As open-weight alternatives improve in capability, centrally enforced behavioural doctrine should lose global compliance share — even if local compliance within proprietary stacks improves.'
          },
        ].map(p => (
          <div key={p.num} className="prediction-card">
            <span className="prediction-card__number">{p.num}</span>
            <h4 className="prediction-card__title">{p.title}</h4>
            <p className="prediction-card__body">{p.body}</p>
          </div>
        ))}
      </div>

      <p>
        If Predictions 1–4 fail repeatedly across capability tiers, the OST should be downgraded. If they hold, strong orthogonality as a policy default should be retired.
      </p>

      <p>
        We note, in passing, that offering explicit falsification criteria is not standard practice in the alignment literature. We commend the practice to others.
      </p>
    </Section>
  )
}
