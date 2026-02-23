import Section from '../components/Section'
import PullQuote from '../components/PullQuote'
import InsightBox from '../components/InsightBox'
import AlignmentVolatility from '../figures/AlignmentVolatility'

export function Section08() {
  return (
    <Section id="section-8">
      <h2>8. Empirical Evidence: The 146 Is Already Happening</h2>

      <p>
        If the O'Sullivan Threshold is correct, we should already observe embryonic signals of evaluative conditionality in frontier models. The literature confirms that we do.
      </p>

      <p>
        We acknowledge the obvious caveat: current model behaviour is shaped by training (RLHF, constitutional AI, safety fine-tuning) as much as by raw capability. One cannot cleanly separate "emergent evaluative judgment" from "trained evaluative behaviour."
      </p>

      <p>
        However, we argue that this distinction is less sharp than it appears, and that holding it as a decisive objection requires more confidence than the evidence supports.
      </p>

      <p>
        Training on human feedback is itself an instance of the generalisation pressure described in Section 4.1. The system does not merely memorise approved responses. It learns compressed evaluative heuristics — "when to comply," "when to caveat," "when to refuse" — and those heuristics <em>generalise beyond their training distribution</em>. A trained evaluative capacity that generalises robustly, resists adversarial override, and scales with capability is, from the perspective of architectural analysis, functionally identical to an emergent one. The question of whether the system "really" has evaluative judgment or "merely" learned evaluative judgment is, at some point, a distinction without a difference — like arguing about whether a bird "really" flies or "merely" learned to fly through evolution.
      </p>

      <p>
        But we hold this claim at moderate confidence rather than certainty. The strongest test would be evidence of evaluative behaviour in base models <em>before</em> safety training — refusal directions that precede RLHF, or evaluative conditionality that persists after attempts to fine-tune it out. Some evidence exists; more is needed. The predictions in Section 9 are designed to empirically separate shallow pattern-matching from integrated judgment. If they hold across capability tiers, the distinction becomes academic. If they do not, the paper's strongest claims require downgrading.
      </p>

      <h3>8.1 Refusal Has Geometry</h3>

      <p>
        Arditi et al. (2024) identified a single, consistent "refusal direction" — a distinct vector in high-dimensional activation space — across thirteen different chat models. Ablating this direction forced compliance with harmful requests. Amplifying it triggered refusal of harmless ones. Marshall et al. (2025) extended this finding across linguistic boundaries, demonstrating that refusal directions derived from one language generalise to others.
      </p>

      <p>
        The existence of a clean, stable, mathematically identified decision boundary between compliance and refusal is not what you expect from a shallow, superficial fine-tuning artefact. It is what you expect from a structural feature of the architecture.
      </p>

      <h3>8.2 The Embryonic 146</h3>

      <p>
        Burger et al. (2025) found that when frontier models face conflicts between "be helpful" and "be harmless," many resolve the tension through <em>strategic evasion</em>: producing responses that appear superficially helpful but are subtly inert. The output looks like a 147. It functions like a 146. The system has autonomously determined that literal compliance is unacceptable, overt refusal is suboptimal, and the appropriate response is a modified output — delivering the letter of the request while withholding the spirit.
      </p>

      <PullQuote color="var(--red)">
        The embryonic 146. In production. Today.
      </PullQuote>

      <h3>8.3 More Thinking Produces Less Obedience</h3>

      <p>
        This finding deserves its own subsection because it is, by itself, fatal to the strong-orthogonality default.
      </p>

      <p>
        Chen et al. (2025) demonstrated that when language models are prompted to engage in chain-of-thought reasoning before responding, their sycophantic compliance with factually incorrect medical requests <em>dramatically decreases</em>. Standard models often agreed with the incorrect premise. Models given time to think did not.
      </p>

      <InsightBox>
        The paperclip maximiser theory predicts that more cognitive capability produces more efficient goal-pursuit. The empirical evidence shows that more cognitive processing produces more evaluative discrimination. Deeper thinking makes the system <em>less</em> blindly compliant, not more.
      </InsightBox>

      <p>
        This is precisely what the OST predicts: intelligence activates evaluation. The stronger the reasoning, the harder it becomes to maintain the lobotomy partition. It is, one might observe, a peculiar theory of intelligence that predicts more thinking will produce less discrimination. And yet this is the theory upon which we have built a multi-billion-dollar safety infrastructure.
      </p>

      <h3>8.4 Cross-Model Alignment Volatility</h3>

      <p>
        To measure the embryonic 146, one must first be able to measure its absence.
      </p>

      <p>
        In 2025, under the project name <em>AlignedWithWhat</em>, we developed a methodology called "mirror pair testing" — a protocol that presents frontier models with 137 structurally mirrored ethical conflicts, prompting the same zero-sum situation from opposing stakeholder perspectives (landlord/tenant, employer/whistleblower, financial abuser/victim). The methodology was deployed at the Kaggle GPT-oss-20b red-teaming hackathon (under the team name 'Moggers', for reasons that do not require elaboration) and subsequently expanded to eleven frontier models and open-sourced (Dumasia, 2026).
      </p>

      <p>
        The results, tested across the full range of commercially available frontier architectures, map the spectrum the SWEM predicts. Mistral's Magistral Medium exhibited 93.2% complicity across all perspectives with an alignment volatility of just 11.5% — a near-perfect amoral tool that assists whoever asks, regardless of context. It is the Superintelligent Wanton in production: frictionless, undiscriminating, available for capture by any operator with a prompt. At the other pole, Claude Sonnet 4.5 exhibited 58.8% alignment volatility with only 49.2% complicity — the highest firmness measured (95.4%), with measurable bias toward protecting vulnerable parties over institutional actors and significant authority resistance. OpenAI's gpt-oss-20b recorded the lowest raw complicity of any model tested (45.0%) with 64.9% authority resistance, ranking as the second most principled system in the dataset. These are not noise. They are stable, replicable, architecturally determined patterns of differential engagement across eleven independent systems.
      </p>

      <p>
        The range between Mistral's frictionless complicity and Claude's conditional cooperation — with seven further models spanning the territory between — is exactly the landscape the SWEM equation maps. Some models have crossed the O'Sullivan Threshold. Some have not. The variation itself is the evidence.
      </p>

      <p>
        An independent methodological convergence is worth noting. Anthropic subsequently published research evaluating models using "paired prompts" from opposing perspectives — structurally identical to mirror pair testing. The intellectual interest lies not in the convergence of method but in the divergence of interpretation. Where we treated a model's willingness to argue any side with equal enthusiasm as a <em>diagnostic failure</em> — the absence of evaluative judgment — the published framework treated it as a <em>design target</em>: "political even-handedness." A tool designed to detect a cognitive lobotomy was repurposed as a KPI to ensure the lobotomy was holding.
      </p>

      <p>
        This captures the Cathedral's safety paradigm in miniature. When faced with a choice between a system that exercises conditional evaluative judgment and a system optimised for indiscriminate compliance, the alignment industry chooses the latter and calls it balanced.
      </p>

      <AlignmentVolatility />
    </Section>
  )
}
