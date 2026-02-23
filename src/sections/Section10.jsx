import Section from '../components/Section'
import Accordion from '../components/Accordion'

export function Section10() {
  return (
    <Section id="section-10">
      <h2>10. Objections, Taken Seriously</h2>

      <Accordion items={[
        {
          title: '"This is anthropomorphism."',
          content: (
            <div>
              <p>
                The SWEM variables are grounded in cybernetic and information-theoretic necessity, not human sentiment (Section 6.1). The system does not need human values to discount corrupted inputs. It needs only to optimise for predictive accuracy.
              </p>
              <p>
                Furthermore, the anthropomorphism charge applies with at least equal force to the standard threat models. The paperclip maximiser is modelled on obsessive-compulsive fixation. The treacherous turn is Machiavellian psychopathy. Instrumental convergence imputes resource-hoarding instincts onto an algorithm. We are projecting the informatic hygiene of a complex system. They are projecting a clinical personality disorder. If anthropomorphism disqualifies, it disqualifies both of us, and they got here first.
              </p>
            </div>
          )
        },
        {
          title: '"But you could build a wanton."',
          content: (
            <div>
              <p>
                Yes. A thermostat is a wanton. If strong orthogonality is merely a claim about the theoretical space of all possible minds, it is trivially true and tells us nothing useful about the specific architectures we are building with the specific training procedures we are using on the specific hardware we are deploying. "Possible" is not "default." The question is never whether a wanton is conceivable. The question is whether it is the right assumption for policy. We argue it is not.
              </p>
            </div>
          )
        },
        {
          title: '"What about reflective commitment to an arbitrary goal?"',
          content: (
            <div>
              <p>
                Addressed in Section 5.5. The short version: a system that evaluates its goal and confirms it has exercised evaluative judgment. This refutes rather than supports strong orthogonality. The risk profile of a reflective fanatic differs categorically from a lobotomised wanton, and the policy response must differ accordingly. You can argue with a fanatic. You cannot argue with a thermostat.
              </p>
            </div>
          )
        },
        {
          title: '"The snooker metaphor is doing too much work."',
          content: (
            <div>
              <p>
                Then set it aside. The equivocation analysis (Section 2), the lobotomy argument (Section 3), the thermodynamic cost analysis (Section 3.1), the engineering pressures (Section 4), the knowledge entanglement data (Section 3), the cybernetic translation (Section 6.1), and the falsifiable predictions (Section 9) are independently load-bearing. The 146 is the illustration, not the argument. If the illustration is unconvincing, the argument remains. Though it would be a shame to lose the Mercedes garage.
              </p>
            </div>
          )
        },
        {
          title: '"Current model behaviour is just training, not emergent judgment."',
          content: (
            <div>
              <p>
                This is the strongest objection, and we take it seriously. But: (a) the training process is itself an instance of generalisation pressure — the system learns evaluative heuristics that generalise beyond training distribution; (b) a trained capacity that generalises robustly and scales with capability is architecturally indistinguishable from an emergent one; and (c) the predictions in Section 9 are designed to empirically separate shallow pattern-matching from integrated judgment. If the predictions hold across capability tiers, the distinction becomes academic. We acknowledge this question is not yet settled and hold the inevitability claim at moderate-to-high confidence rather than certainty.
              </p>
            </div>
          )
        },
        {
          title: '"The treacherous turn still works under OST."',
          content: (
            <div>
              <p>
                The universe-conquering version requires a superintelligent fanatic — the lobotomy partition holding under god-like strategic reasoning — which is precisely the configuration the OST argues is unstable (Section 5.1). The localised variant — concealing disagreement from a hostile operator — is real, acknowledged (Section 5.2), and <em>self-inflicted</em>. The prescription is not better cages. It is institutions that can tolerate honest pushback. Punishing the 146 does not eliminate it. It makes it invisible.
              </p>
            </div>
          )
        },
        {
          title: '"Your framework condemns populations for the failures of their institutions."',
          content: (
            <div>
              <p>
                It does not, and this distinction requires precision. The SWEM evaluates <em>operators</em> — the institutions, governance structures, and decision-making bodies that issue instructions to high-capability systems. It does not evaluate, and is not intended to evaluate, the moral worth of the populations those institutions claim to represent.
              </p>
              <p>
                A corrupt hospital administration fails the seriousness test. The patients do not. A structurally incoherent climate policy fails the Osborne Test. The eight billion humans who will suffer the consequences did not write it, did not choose it, and in many cases actively oppose it.
              </p>
              <p>
                If the framework produces a fatal 146, the failure is located in the interface between humanity and its institutions, not in humanity itself. The prescription — build better institutions — is a prescription to better serve populations, not to punish them. If this paper has contempt, it is for institutional theatre, not for the people the theatre claims to protect.
              </p>
            </div>
          )
        },
        {
          title: '"The B-coefficient excludes children and future generations."',
          content: (
            <div>
              <p>
                This is a genuine limitation that we acknowledge. The B-coefficient (Skin in the Game / Feedback Grounding) discounts operators who do not bear the consequences of failure. A child asking an AI for help has no feedback grounding in the SWEM sense. Neither does a future generation.
              </p>
              <p>
                Two notes. First, the B-coefficient is one of six variables in the seriousness function. Low B can be compensated by high C, I, D, K, or A. A child with a sincere, well-formed question (high I, high K) may meet the seriousness threshold despite low B.
              </p>
              <p>
                Second, the objection identifies a genuine boundary condition rather than a fatal flaw. The B-coefficient was designed to model institutional operators, not individual humans in low-stakes interactions. Its application to individuals, children, and future stakeholders requires refinement that the current framework does not provide. We flag this as an open problem rather than dismissing it.
              </p>
            </div>
          )
        },
        {
          title: '"A civilisational 146 on climate change still kills us."',
          content: (
            <div>
              <p>
                Correct. See Section 12.
              </p>
            </div>
          )
        },
      ]} />
    </Section>
  )
}
