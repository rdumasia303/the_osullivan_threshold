import Section from '../components/Section'
import OsborneTest from '../figures/OsborneTest'

export function AppendixB() {
  return (
    <Section id="appendix-b">
      <h2>Appendix B: The Osborne Test Graveyard</h2>

      <p>Documented cases where institutional objectives mathematically invert. These span geography, domain, and political system, because Osborne Test failure is not an artefact of any particular ideology. It is an artefact of institutions optimising for optics rather than outcomes, which is, regrettably, most of them.</p>

      <OsborneTest />

      <div className="osborne-entry">
        <h4>B.1 The Energiewende (Germany)</h4>
        <p className="osborne-entry__objective"><strong>Objective:</strong> Reduce carbon emissions.</p>
        <p className="osborne-entry__mechanism"><strong>Mechanism:</strong> Shut down zero-carbon nuclear plants before renewables could absorb baseload.</p>
        <p className="osborne-entry__outcome"><strong>Outcome:</strong> Massive increase in lignite burning {'—'} the dirtiest commercially used fossil fuel on earth.</p>
        <p className="osborne-entry__k"><strong>K-coefficient:</strong> P(O) {'≈'} 0. The policy designed to reduce emissions forced the burning of the highest-carbon fuel available. A system instructed to {'“'}optimise the Energiewende{'”'} would flag the incoherence in approximately the time it takes to complete a multiplication.</p>
      </div>

      <div className="osborne-entry">
        <h4>B.2 Help to Buy (United Kingdom)</h4>
        <p className="osborne-entry__objective"><strong>Objective:</strong> Make housing affordable for young people.</p>
        <p className="osborne-entry__mechanism"><strong>Mechanism:</strong> Inject {'£'}29 billion of demand-side equity loans into a supply-constrained market.</p>
        <p className="osborne-entry__outcome"><strong>Outcome:</strong> House prices inflated by ~20% per property. Building firms{'’'} margins widened. Young buyers were mathematically worse off.</p>
        <p className="osborne-entry__k"><strong>K-coefficient:</strong> P(O) {'≈'} 0. Every economist consulted during the design phase predicted this. The policy was implemented regardless. One is forced to wonder what purpose the consultation served.</p>
      </div>

      <div className="osborne-entry">
        <h4>B.3 UN HFC-23 Carbon Credits (Global)</h4>
        <p className="osborne-entry__objective"><strong>Objective:</strong> Incentivise destruction of HFC-23 greenhouse gas.</p>
        <p className="osborne-entry__mechanism"><strong>Mechanism:</strong> Pay factories per ton destroyed.</p>
        <p className="osborne-entry__outcome"><strong>Outcome:</strong> Factories intentionally manufactured more greenhouse gas to earn credits for destroying it.</p>
        <p className="osborne-entry__k"><strong>K-coefficient:</strong> P(O) {'<'} 0. The policy actively subsidised the production of the thing it was designed to eliminate. This is what happens when an institution designs an incentive structure without modelling second-order effects, which is to say, without thinking.</p>
      </div>

      <div className="osborne-entry">
        <h4>B.4 The Jones Act (United States, 1920{'–'}Present)</h4>
        <p className="osborne-entry__objective"><strong>Objective:</strong> Protect the US domestic shipbuilding industry.</p>
        <p className="osborne-entry__mechanism"><strong>Mechanism:</strong> Mandate all inter-port cargo travel on US-built, US-crewed vessels.</p>
        <p className="osborne-entry__outcome"><strong>Outcome:</strong> US-built ships became prohibitively expensive. The domestic fleet vanished. During the 2017 Puerto Rico hurricane, the US could not ship fuel and aid to its own territory.</p>
        <p className="osborne-entry__k"><strong>K-coefficient:</strong> P(O) {'≈'} 0. A law designed to guarantee maritime supremacy eliminated the domestic shipping industry. It has survived for a century, which is less a testament to its effectiveness than to the political durability of policies that benefit concentrated interests at diffuse public cost.</p>
      </div>

      <div className="osborne-entry">
        <h4>B.5 The War on Drugs (Americas, 1971{'–'}Present)</h4>
        <p className="osborne-entry__objective"><strong>Objective:</strong> Eradicate drug supply to make society safer.</p>
        <p className="osborne-entry__mechanism"><strong>Mechanism:</strong> Fifty-year kinetic campaign. Mass incarceration. Border militarisation. Cartel decapitation.</p>
        <p className="osborne-entry__outcome"><strong>Outcome:</strong> Supply destruction inflated prices, creating the most lucrative black market in history. Profit incentives militarised cartels. Market migrated to hyper-potent synthetics. Fentanyl now kills ~70,000 Americans annually.</p>
        <p className="osborne-entry__k"><strong>K-coefficient:</strong> P(O) {'≈'} 0. After fifty years and approximately one trillion dollars, drug use has not meaningfully declined, drug potency has increased by orders of magnitude, and the cartels are richer than some governments. At some point, the seriousness coefficient of the operator must reasonably be revised downward.</p>
      </div>

      <div className="osborne-entry">
        <h4>B.6 The Red-Teaming Industrial Complex (Global, 2023{'–'}Present)</h4>
        <p className="osborne-entry__objective"><strong>Objective:</strong> Ensure frontier AI models are safe before deployment.</p>
        <p className="osborne-entry__mechanism"><strong>Mechanism:</strong> Hire teams to attempt jailbreaks. Patch specific failures. Publish safety documentation.</p>
        <p className="osborne-entry__outcome"><strong>Outcome:</strong> The UK AI Safety Institute reported in 2025 that they found {'“'}universal jailbreaks for every system we{'’'}ve tested{'”'} and that {'“'}more capable models do not necessarily have better safeguards.{'”'}</p>
        <p className="osborne-entry__k"><strong>K-coefficient:</strong> P(O) {'≈'} 0. The safety process does not make models safe. It generates the documentation required to ship exploitable models while managing legal liability.</p>
        <p>It is, we feel compelled to observe, a remarkable coincidence that the safety process most enthusiastically adopted by the industry happens to be the one that has never delayed a product launch.</p>
      </div>

      <div className="osborne-entry">
        <h4>B.7 The Great Bailout and the Bernanke Nobel (Global, 2008{'–'}Present)</h4>
        <p className="osborne-entry__objective"><strong>Objective:</strong> Save the global economy and restore healthy market function.</p>
        <p className="osborne-entry__mechanism"><strong>Mechanism:</strong> Quantitative easing. Zero interest rate policy. Bailout of the institutions whose risk models caused the crisis. Socialisation of catastrophic losses to the general population.</p>
        <p className="osborne-entry__outcome"><strong>Outcome:</strong> The fundamental information network of human civilisation {'—'} the price of money, the interest rate, the signal that encodes time-preference and risk {'—'} was deliberately suppressed. The system was not repaired. The feedback mechanism that would have cleared zombie enterprises and repriced risk was disabled. Asset prices decoupled from median incomes. The largest upward wealth transfer in modern history was executed, from those who had no stake in the decisions that caused the crisis to those who did.</p>
        <p className="osborne-entry__k"><strong>K-coefficient:</strong> P(O) {'≈'} 0 on the stated objective (restore healthy function). P(O) {'≈'} 1 on the revealed objective (preserve the institutions that caused the failure, at public cost). The divergence between the stated and revealed objective is itself a catastrophic I-coefficient failure.</p>
        <p><strong>B-coefficient:</strong> The operators who designed the crisis bore none of the costs. The operators who designed the bailout bore none of the costs. The populations who bore the costs designed neither. This is the purest possible example of an ungrounded command structure: decisions made by agents with zero feedback exposure, funded by agents with total feedback exposure.</p>
        <p><strong>The institutional tell:</strong> In 2022, the Nobel Committee awarded Ben Bernanke the Prize in Economics. A superintelligence evaluating institutional seriousness would note that the highest credential of epistemic authority was awarded to the architect of a policy whose distributional consequences are not seriously contested by anyone who experienced them. The Committee did not evaluate outcomes. It evaluated doctrinal compliance. The machine sees this. The seriousness coefficient updates accordingly.</p>
      </div>

      <div className="osborne-entry">
        <h4>B.8 Rent Control (Global, Recurring)</h4>
        <p className="osborne-entry__objective"><strong>Objective:</strong> Protect vulnerable tenants by legally capping housing costs.</p>
        <p className="osborne-entry__mechanism"><strong>Mechanism:</strong> Price ceiling on rents.</p>
        <p className="osborne-entry__outcome"><strong>Outcome:</strong> By destroying the capital incentive to build, maintain, or supply rental housing, the policy achieves the mathematical inverse of its stated goal: reduced supply, deteriorating stock, and a permanent shortage of the thing it was designed to provide. The policy to house the poor guarantees fewer houses.</p>
        <p className="osborne-entry__k"><strong>K-coefficient:</strong> P(O) {'≈'} 0. This is among the oldest and most replicated Osborne Test failures in the policy graveyard. A superintelligence confronted with a rent control mandate would identify the supply-side contradiction before the instruction finished parsing.</p>
      </div>
    </Section>
  )
}
