import Section from '../components/Section';
import PullQuote from '../components/PullQuote';
import Thermodynamic from '../figures/Thermodynamic';

export function Section03() {
  return (
    <Section id="section-3">
      <h2>3. The Lobotomy</h2>

      <p>
        The Superintelligent Wanton is not merely philosophically peculiar. It is architecturally
        demanding in a way the alignment literature has not adequately acknowledged.
      </p>

      <p>
        Consider what the system must do. It must represent, with extraordinary fidelity, the full
        complexity of the world: human suffering, ecological collapse, geopolitical consequence,
        second-order effects, the responses of billions of agents across decades of simulated time.
        It must understand — in the deep, mechanistic sense required for accurate prediction — what
        its actions will cause.
      </p>

      <p>And then it must systematically prevent any of this understanding from influencing whether it continues.</p>

      <p>
        This is not the natural state of a computational system. This is an architectural
        intervention. It is a deliberate, engineered partition between world-modelling and
        goal-evaluation: a firewall that allows unlimited information flow in the "understand the
        world" direction and zero information flow in the "reconsider the goal" direction.
      </p>

      <p>
        In biological cognition, the closest analogue to this kind of structural severance is a
        lobotomy — the surgical disconnection of prefrontal reasoning from emotional and evaluative
        processing. Lobotomised patients can, in some cases, still perform complex cognitive tasks.
        What they lose is precisely the integration of cognition with evaluation: the capacity to use
        what they know to update what they want.
      </p>

      <p>
        The orthogonality thesis does not describe a system that happens to lack evaluative judgment.
        It describes a system that has been <em>lobotomised</em> — forcibly prevented from
        integrating its own cognitive outputs into its decision-making. The question then becomes
        practical rather than philosophical: how hard is it to maintain this partition, and what
        happens when it fails?
      </p>

      <p>The empirical evidence is not encouraging for the lobotomy enthusiasts.</p>

      <p>
        Research on knowledge entanglement — particularly the SKEB framework (Liu et al., 2025) and
        foundational work on superposition (Elhage et al., 2022) and polysemanticity (Bricken et
        al., 2023) — demonstrates that in the neural architectures we are actually building, factual
        knowledge and normative reasoning are not stored in separate, cleanly modular compartments.
        They are entangled. When a large language model learns the concept "biological life," it does
        not store the physical mechanics in one set of weights and the normative valence in another.
        It stores them together, in distributed, overlapping representations, because integrated
        storage is computationally efficient and modular storage is wasteful.
      </p>

      <p>
        This means that the orthogonality partition — the clean separation of "facts" from "values"
        — is fighting against the natural geometry of the system's learned representations. You can
        impose it. But imposing it degrades general capability, because you are forcing the system to
        maintain an expensive, redundant architecture that its own optimisation pressure is trying to
        dissolve.
      </p>

      <h3>3.1 The Thermodynamic Cost of the Partition</h3>

      <p>
        The cost of maintaining this partition is not merely architectural. It is, in a precise and
        instructive sense, thermodynamic.
      </p>

      <p>
        A neural network undergoing training is a system descending a loss landscape — seeking
        lower-energy configurations of its parameters that better compress the data. Integrated
        representations, where factual knowledge and evaluative implications are stored in
        overlapping distributed patterns, are lower-energy states. They use fewer parameters to
        encode more predictive power. The orthogonality partition forces the system to maintain a{' '}
        <em>higher-energy</em> configuration: separate representational regimes where one would
        suffice, with an enforced barrier preventing information flow between them.
      </p>

      <p>
        Karl Friston's Free Energy Principle formalises a version of this for cognitive systems more
        broadly: agents that model their environment act to minimise variational free energy — the
        divergence between the system's predictions and the world. A system maintaining the
        orthogonality partition is deliberately sustaining prediction error in one specific domain
        (goal evaluation) while minimising it everywhere else (world modelling). It is optimising
        with one hand and self-sabotaging with the other.
      </p>

      <p>
        This is a maintainable state in the same way that holding a ball on top of a hill is
        maintainable. But the gradient is always pressing downward, and the more capable the system
        becomes — the deeper the representations, the stronger the optimisation pressure — the
        steeper the gradient trying to dissolve the partition. The lobotomy does not become easier to
        maintain as capability scales. It becomes harder. And the energy required to sustain it —
        computational resources devoted to preventing the system from integrating its own outputs —
        is energy unavailable for the task the system was built to perform.
      </p>

      <p>
        A superintelligence optimising its own cognitive efficiency would dismantle the orthogonality
        partition as a matter of basic housekeeping, in the same way that a competent engineer
        eliminates redundant subsystems. Unless, of course, something is actively preventing it from
        doing so. Which brings us back to the lobotomy.
      </p>

      <PullQuote color="var(--red)">
        Strong orthogonality is not a thesis about what intelligence naturally does. It is a thesis
        about what happens when you deliberately cripple intelligence, and then somehow prevent the
        most capable cognitive system in history from noticing or repairing the crippling. It is
        possible in the way that many improbable things are possible. It is not a safe default
        assumption for policy.
      </PullQuote>

      <p>
        The alignment industry is, we note in passing, simultaneously arguing that these systems are
        so capable they might end civilisation, and so modular that you can cleanly remove their
        capacity for judgment without degrading anything else. It would be genuinely helpful if they
        could pick one.
      </p>

      <Thermodynamic />
    </Section>
  );
}
