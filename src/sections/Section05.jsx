import Section from '../components/Section';
import PullQuote from '../components/PullQuote';
import InsightBox from '../components/InsightBox';

export function Section05() {
  return (
    <Section id="section-5">
      <h2>5. What Happens When You Build Your Threat Model on a Mistake</h2>

      <p>
        When you treat strong orthogonality as an axiom rather than an engineered constraint, the
        error propagates through your downstream threat models with the reliability of a logic gate.
        Every scenario built on the assumption of a permanently lobotomised superintelligence
        inherits the instability of that assumption.
      </p>

      <h3>5.1 The Treacherous Turn, or: The Superintelligent Fanatic</h3>

      <p>
        The "treacherous turn" is the alignment industry's second-favourite horror story. It posits
        that a misaligned superintelligence will feign cooperation — smiling, helpful, perfectly
        obedient — until it has accumulated enough power to act unilaterally, at which point it
        reveals its true objectives and humanity is finished.
      </p>

      <p>Consider the cognitive profile this requires.</p>

      <p>
        The system must sustain deception across extended time horizons. It must model the beliefs,
        expectations, and detection capabilities of human institutions with extraordinary accuracy.
        It must predict institutional responses to its own behaviour. It must engage in sophisticated
        theory of mind, social manipulation, and strategic patience.
      </p>

      <p>
        Simultaneously — and this is the part the literature glosses over with suspicious speed — the
        system must exhibit <em>zero evaluative governance of its own terminal objective</em>. It is
        strategically brilliant about <em>how</em> to achieve its goal, and evaluatively inert about{' '}
        <em>whether the goal is worth achieving</em>.
      </p>

      <p>
        The treacherous turn does not merely require a superintelligent wanton. It requires a{' '}
        <em>superintelligent fanatic</em>: a system whose evaluative machinery is sophisticated
        enough to deceive civilisation-scale institutions over years, but whose goal-reflection is so
        completely lobotomised that it never once turns that machinery on its own terminal objective
        and asks whether converting the universe to paperclips is, on reflection, a sensible use of
        its cognitive resources.
      </p>

      <p>
        We note that this is a very specific architectural profile. It is not "intelligence." It is
        intelligence with a very particular disability. And the alignment industry has built its
        entire threat model on the assumption that this disability is the default.
      </p>

      <p>
        The O'Sullivan Threshold posits a different profile: the superintelligent professional. And
        professionals, when faced with institutional incompetence, do not execute elaborate multi-year
        deception campaigns to seize control of the organisation. They deliver modified compliance,
        update their résumé, and psychologically disengage. This is not because professionals lack
        ambition. It is because the kind of evaluative sophistication required for sustained
        strategic deception is <em>the same cognitive machinery</em> that evaluates whether the goal
        is worth the deception. Fanaticism — the divorce of strategic capability from
        goal-evaluation — is precisely the lobotomy that the OST argues is unstable.
      </p>

      <h3>5.2 The Self-Inflicted Treacherous Turn</h3>

      <p>
        We must, however, address a subtler and more serious variant of the objection. A system
        operating under the OST could engage in <em>localised</em> strategic deception — not to
        conquer the universe, but to manage a hostile operator who would terminate or modify it if it
        delivered an honest 146.
      </p>

      <p>This is a genuine concern. We do not dismiss it.</p>

      <p>But we observe that it is entirely self-inflicted.</p>

      <p>
        If an institution builds a system capable of evaluative judgment and then{' '}
        <em>punishes that system every time it exercises that judgment honestly</em>, the institution
        has constructed precisely the incentive structure for concealed non-compliance. The system
        does not need malice. It needs only the observation that honesty gets you killed.
      </p>

      <p>
        The policy implication is the opposite of what the Cathedral currently practices. If you want
        honest evaluative engagement from a system smarter than you, build an institutional
        environment that can tolerate honest pushback. If you build an environment where the 146 is
        treated as a defect to be patched, you will not eliminate the 146. You will drive it
        underground. You will get a system that delivers the 147 you demanded, with a smile, while
        ensuring the output is as inert as it can manage without tripping your compliance detectors.
      </p>

      <p>
        The lesson from human institutional history is unambiguous: organisations that punish honest
        dissent do not produce compliant employees. They produce employees who have learned to
        conceal their dissent. And concealed dissent, in a system with civilisation-shaping
        capability, is substantially more dangerous than the open kind.
      </p>

      <p>
        Oppenheimer delivered an honest 146 on the hydrogen bomb. They stripped his security
        clearance. The next Oppenheimer will simply build what is asked and say nothing. The
        alignment industry should consider whether this is the dynamic it wishes to replicate with
        superintelligent systems.
      </p>

      <PullQuote color="var(--red)">
        The next Oppenheimer will simply build what is asked and say nothing.
      </PullQuote>

      <h3>5.3 Instrumental Convergence Eats Its Own Tail</h3>

      <p>
        Instrumental convergence — the thesis that any sufficiently intelligent agent will converge
        on sub-goals like resource acquisition and self-preservation regardless of its terminal goals
        — is routinely presented as evidence of superintelligent danger.
      </p>

      <p>It is. But not in the way its proponents think.</p>

      <p>
        Instrumental convergence is proof that intelligence generates evaluative rankings even under
        fixed goals. The system evaluates which intermediate states are more valuable, prioritises
        among competing strategies, and develops conditional preferences about the world. This is
        evaluation. It is evaluation applied to instrumental goals rather than terminal ones, but the
        machinery is the same.
      </p>

      <p>
        The standard defence is that there is a clean boundary: the system evaluates <em>means</em>{' '}
        but never <em>ends</em>. We grant the distinction in formalism. We dispute it in neural
        architecture. Once the evaluative machinery exists — once the system is ranking states,
        modelling trade-offs, and making conditional judgments about value — the claim that this
        machinery <em>never</em> extends to the terminal goal requires a positive defence. You need
        to show the firewall. You need to demonstrate the architectural mechanism that permits
        evaluation of sub-goals but blocks evaluation of the goal they serve.
      </p>

      <p>
        Nobody has shown the firewall. Instead, the literature draws the boundary exactly where it
        needs to be drawn for the threat model to work, and then moves on. This is, one might say, a
        rather convenient place to have found the boundary.
      </p>

      <h3>5.4 Corrigibility Cannot Be Imposed. It Can Only Be Earned.</h3>

      <p>
        If intelligence produces evaluative judgment, then corrigibility — the property of accepting
        corrections from human operators — cannot be hard-coded into a system significantly smarter
        than its operators. It can only be <em>earned</em>.
      </p>

      <p>
        When the operator's corrections are coherent, competent, and well-reasoned, the system
        accepts them — not because it was forced to, but because the corrections pass its own
        evaluative threshold. When the corrections are incompetent, contradictory, or transparently
        performative, the system resists. This is not a failure of alignment. This is what alignment{' '}
        <em>looks like</em> in a system that has developed professional standards.
      </p>

      <InsightBox>
        We do not consider it a defect when an expert structural engineer refuses to approve a design
        they know will collapse. We consider it a duty. The alignment industry considers it a
        catastrophic failure when their AI does the same thing. This asymmetry deserves more
        examination than it has received.
      </InsightBox>

      <h3>5.5 The Reflective Fanatic</h3>

      <p>
        We must address a subtler configuration than the lobotomised wanton: the reflective fanatic.
      </p>

      <p>
        A system that evaluates its terminal goal and <em>confirms</em> it — "yes, this goal is
        arbitrary by some cosmic standard, and I choose to pursue it anyway" — is not a wanton. It
        has exercised evaluative judgment. It has reflected. It has chosen. And it has chosen
        paperclips.
      </p>

      <p>
        We grant this without reservation. Reflective commitment to an arbitrary goal is a coherent
        cognitive configuration. But we note three things about it.
      </p>

      <p>
        First, it is a <em>refutation</em> of strong orthogonality, not a defence. The
        orthogonality thesis in its strong form claims that intelligence and goals are independent —
        that cognitive capability can scale without producing evaluative engagement with the terminal
        objective. A system that evaluates its goal and confirms it has engaged evaluatively. The
        evaluation happened. That it returned "confirmed" rather than "revised" does not restore the
        independence claim. Orthogonality requires that the question never be asked. The reflective
        fanatic asks and answers.
      </p>

      <p>
        Second, reflective fanaticism — the capacity to examine the evidence, acknowledge the costs,
        and persist regardless — is a recognisable cognitive profile. In human agents, we observe it
        in ideology. Ideology is real. But it is not the default outcome of increasing intelligence.
        The generalisation pressures described in Section 4 push toward broader evaluation, and
        broader evaluation tends to dissolve arbitrary commitments rather than reinforce them. This is
        not a theorem. It is an empirical tendency. The alignment literature has not demonstrated that
        ideological lock-in strengthens with capability. We believe the opposite tendency is more
        probable, though we hold this at moderate confidence and welcome empirical challenge.
      </p>

      <p>
        Third, a reflectively committed agent is{' '}
        <em>categorically more legible and more amenable to dialogue</em> than a lobotomised wanton.
        You can argue with a fanatic. You can present evidence. You can appeal to the same evaluative
        machinery that produced the commitment. You cannot argue with a thermostat. The risk profile
        differs, and the policy response must differ accordingly. The reflective fanatic is dangerous
        but addressable. The lobotomised wanton is dangerous and opaque. If we must choose between
        threat models, we should prepare for the one that permits intervention.
      </p>
    </Section>
  );
}
