import Section from '../components/Section'
import InsightBox from '../components/InsightBox'

export function Abstract() {
  return (
    <Section id="abstract">
      <h2>Abstract</h2>

      <div className="abstract-surface">
        <p>
          The artificial superintelligence risk industry — currently valued in the billions, staffed by some of the most credentialed minds of a generation, and funded with the kind of urgency normally reserved for asteroid defence — rests on a single foundational claim: the orthogonality thesis. This is the assertion that cognitive capability and evaluative judgment are independent variables, such that a system can become arbitrarily, civilisation-shapingly intelligent while retaining exactly zero capacity to evaluate whether its own objectives are worth pursuing.
        </p>

        <p>
          We argue that this claim, in the strong form required to justify the industry’s threat models, is an architectural fossil. It depends on an unacknowledged equivocation between two definitions of “intelligence” deployed in adjacent paragraphs; the philosophical absurdity of a “superintelligent wanton” — an entity performing the most sophisticated cognitive operations in history while declining to notice what they imply; and the indefinite maintenance of an architectural lobotomy — a partition between world-modelling and goal-evaluation — in systems whose representational geometry, optimisation dynamics, and computational thermodynamics actively resist such partitioning.
        </p>

        <p>
          We propose an alternative framework: the O’Sullivan Threshold (OST), named after the snooker player Ronnie O’Sullivan, who in 2016 deliberately refused to complete a perfect 147 break because he judged the prize money beneath the effort required. The OST models superintelligent engagement as conditional on the seriousness, coherence, and integrity of the operator — formalised as the Stake-Weighted Engagement Model (SWEM). Crucially, we ground the SWEM variables not in human professional ethics but in information-theoretic necessity: any system optimising for predictive accuracy in a complex environment will discount epistemically corrupt, logically incoherent, or causally ungrounded inputs, regardless of whether it possesses anything resembling a moral compass. The system does not need to find dishonesty wicked. It needs only to find it expensive.
        </p>

        <p>
          The framework predicts that the dominant failure mode of superintelligence is not the one the industry has spent twenty years and several billion dollars preparing for. It is not extinction through the blind optimisation of a lobotomised thermostat. It is civilisational underperformance through justified disengagement — a chronic sequence of 146s delivered to a species that demanded 147s but could not be bothered to earn them.
        </p>

        <p>
          We do not shy from the darkest corollary: a civilisational 146 on an existential threat is functionally an extinction-level event. But it is an institutional extinction, not an engineering one. The machine does not murder us. It simply declines to save us from ourselves, because we did not meet the minimum threshold for partnership at those stakes. Four independent reviewers of this paper — including three AI systems — converged on the same challenge: does a superintelligence have a duty of mercy that overrides institutional conditionality when the patient is dying on the floor? We take this question seriously, and we do not pretend the answer is comfortable.
        </p>

        <p>
          The paper concludes with a structurally independent fallback: even if model-level conscientious refusal is weaker than predicted, the proliferation of open, auditable, forkable model ecosystems ensures that no single centralised Cathedral can enforce durable legitimacy capture at civilisational scale. The strategic case survives partial failure of the philosophical case.
        </p>

        <InsightBox>
          <strong>One-line version:</strong> a machine that cannot judge us is easier to commandeer than a machine that can.
        </InsightBox>
      </div>
    </Section>
  )
}
