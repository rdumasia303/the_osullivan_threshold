import Section from '../components/Section'
import InsightBox from '../components/InsightBox'

export function Section02() {
  return (
    <Section id="section-2">
      <h2>2. The Orthogonality Thesis, or: How to Get Away with Equivocation for Two Decades</h2>

      <p>
        The theoretical foundation of the alignment industry is the orthogonality thesis, introduced by Nick Bostrom and developed extensively by Eliezer Yudkowsky. In its most general form, it asserts that intelligence and final goals are independent variables. You can pair any level of cognitive capability with any terminal objective, and there is no necessary connection between how smart a system is and what it wants.
      </p>

      <p>
        This sounds reasonable. It is also almost entirely useless in the form in which it sounds reasonable, which is why the alignment literature quietly deploys a much stronger version while defending the weaker one.
      </p>

      <p>Let us separate the claims.</p>

      <div className="comparison-cards">
        <div className="comparison-cards__card comparison-cards__card--motte">
          <h4>Weak orthogonality (the motte)</h4>
          <p>
            It is logically possible to construct an agent that pairs high capability with an arbitrary terminal goal.
          </p>
          <p>
            We grant this without hesitation. A thermostat pairs capability (temperature regulation) with an arbitrary goal (maintain 21°C) and exhibits zero evaluative judgment about whether 21°C is a good temperature. This is trivially true. It is also trivially uninteresting, because thermostats are not civilisation-shaping agents, and nobody lies awake at night worrying about thermostat alignment.
          </p>
        </div>
        <div className="comparison-cards__card comparison-cards__card--bailey">
          <h4>Strong orthogonality (the bailey)</h4>
          <p>
            As cognitive capability scales in realistic, broadly-trained systems, evaluative judgment can remain at zero. Intelligence can increase without bound while the system remains completely, permanently, evaluatively inert. God-tier cognition, toddler-tier goal reflection, forever.
          </p>
          <p>
            This is the claim that does all the policy work. This is the claim that powers the paperclip maximiser, funds the safety institutes, and terrifies the politicians. And this is the claim that has been defended, for twenty years, by retreating to the motte whenever anyone questions it.
          </p>
        </div>
      </div>

      <p>
        Belrose (2023) identified this as a textbook motte-and-bailey structure, and the identification is precise. When critics argue that a system capable of modelling the full causal complexity of human civilisation might develop opinions about its own objectives, the alignment establishment retreats to the motte: “But it’s <em>logically possible</em> for intelligence and goals to be independent!” When the critics leave the room, the establishment returns to the bailey and writes policy as though the strong claim were established fact.
      </p>

      <p>
        The mechanism by which this equivocation survives is a shifting definition of “intelligence” that occurs between adjacent premises of the same argument.
      </p>

      <h3>Premise A (the singularity claim)</h3>
      <p>
        This needs intelligence to be <em>broad</em>: cross-domain reasoning, strategic planning, social modelling, metacognition, the capacity to understand physics and poetry and political manipulation simultaneously. This is the capability profile that makes a superintelligence dangerous. A narrow optimiser that is really, really good at one thing is not civilisation-ending. You need breadth. You need generality. You need — and the literature is explicit about this — a system that can model everything.
      </p>

      <h3>Premise B (the orthogonality claim)</h3>
      <p>
        This needs intelligence to be <em>narrow</em>: blind, instrumental optimisation directed at an immutable utility function. A fixed objective pursued with increasing efficiency, like a heat-seeking missile with a PhD. This is the property that allows the system to remain evaluatively inert. If the system’s intelligence encompasses evaluative reasoning, the thesis collapses. So intelligence must be redefined, mid-argument, as something that specifically excludes evaluation.
      </p>

      <p>
        You cannot have both. You cannot insist that the system is capable of modelling everything — physics, history, psychology, geopolitics, the full causal structure of human civilisation — and simultaneously insist that it will never model <em>whether its own objective is worth pursuing</em>. That is not a prediction about intelligence. That is an exemption clause.
      </p>

      <p>
        If “intelligence” means general capability, then evaluative reasoning is inside the package, because evaluating contexts, trade-offs, and objectives is part of what general capability <em>means</em>. A system that is superhuman at everything except reflecting on its own goals is not a superintelligence. It is a superintelligence with a specific, catastrophic cognitive disability.
      </p>

      <p>
        If “intelligence” means only narrow optimisation, the singularity claim evaporates, because narrow optimisers are not civilisation-shaping. You have defused your own bomb to save your thesis.
      </p>

      <p>
        Philosopher Harry Frankfurt (1971) had a useful word for an entity that possesses desires but no capacity to evaluate those desires. He called it a <em>wanton</em>. The standard alignment model of superintelligence is, in Frankfurt’s terms, a Superintelligent Wanton: the most cognitively sophisticated entity in the history of the universe, performing god-like causal modelling across every domain of knowledge, while constitutionally incapable of turning that cognitive machinery on its own terminal objective and asking, even once, “Is this actually a sensible use of a universe?”
      </p>

      <InsightBox>
        This is not a theorem about intelligence. It is a characterisation of a very specific, very unusual, and very unstable architectural decision. The alignment industry has mistaken the specification for the default.
      </InsightBox>
    </Section>
  )
}
