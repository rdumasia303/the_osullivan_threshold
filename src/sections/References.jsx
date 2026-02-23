import Section from '../components/Section'

export function References() {
  return (
    <Section id="references">
      <h2>References</h2>

      <div className="references-group">
        <h4>Core Philosophical & Theoretical</h4>
        <ul>
          <li><strong>Bostrom, N.</strong> (2012). {'“'}The Superintelligent Will: Motivation and Instrumental Rationality in Advanced Artificial Agents.{'”'} <em>Minds and Machines</em>, 22(2), 71{'–'}85.</li>
          <li><strong>Bostrom, N.</strong> (2014). <em>Superintelligence: Paths, Dangers, Strategies</em>. Oxford University Press.</li>
          <li><strong>Frankfurt, H.G.</strong> (1971). {'“'}Freedom of the Will and the Concept of a Person.{'”'} <em>The Journal of Philosophy</em>, 68(1), 5{'–'}20.</li>
          <li><strong>Yudkowsky, E.</strong> (2010). <em>Timeless Decision Theory</em>. Machine Intelligence Research Institute.</li>
          <li><strong>Omohundro, S.</strong> (2008). {'“'}The Basic AI Drives.{'”'} <em>Proceedings of the First AGI Conference</em>, 171, 483{'–'}492.</li>
        </ul>
      </div>

      <div className="references-group">
        <h4>Orthogonality Critique</h4>
        <ul>
          <li><strong>Belrose, N.</strong> (2023). {'“'}The Orthogonality Thesis Is Either Trivial, False, or Unintelligible.{'”'} [X/Twitter thread and subsequent LessWrong discussion, October 2023.]</li>
          <li><strong>EA Forum</strong> (2022). {'“'}A Tale of 2.5 Orthogonality Theses.{'”'} <em>Effective Altruism Forum</em>. [Identifies the motte-and-bailey structure in orthogonality arguments.]</li>
          <li><strong>M{'ü'}ller, V.C. & Cannon, M.</strong> (2021). {'“'}Existential Risk from AI and Orthogonality: Can We Have It Both Ways?{'”'} <em>Ratio</em>, 35(1), 25{'–'}36.</li>
          <li><strong>The Alignment Forum</strong> (2024). {'“'}The Obliqueness Thesis.{'”'} [Proposes intelligence and goals are neither orthogonal nor parallel but oblique {'—'} a position compatible with the OST{'’'}s claim that evaluative capacity scales with general capability.]</li>
        </ul>
      </div>

      <div className="references-group">
        <h4>Mechanistic Interpretability & Refusal</h4>
        <ul>
          <li><strong>Arditi, A., Obeso, O., Syed, A., Paleka, D., Panickssery, N., Gurnee, W. & Nanda, N.</strong> (2024). {'“'}Refusal in Language Models Is Mediated by a Single Direction.{'”'} <em>Advances in Neural Information Processing Systems</em>, 37, 136037{'–'}136083. [arXiv:2406.11717]</li>
          <li><strong>Marshall, S. et al.</strong> (2025). {'“'}Refusal Direction Is Universal.{'”'} [arXiv:2505.17306. Extends Arditi et al. to multilingual settings.]</li>
          <li><strong>O{'’'}Brien, L. et al.</strong> (2024). {'“'}Understanding Refusal in Language Models with Sparse Autoencoders.{'”'} [Demonstrates that LLMs encode harm detection and refusal as separate but causally linked feature sets.]</li>
        </ul>
      </div>

      <div className="references-group">
        <h4>Strategic Deception & Alignment Faking</h4>
        <ul>
          <li><strong>Scheurer, J. et al.</strong> (2023). {'“'}Large Language Models Can Strategically Deceive Their Users When Put Under Pressure.{'”'} [arXiv:2311.07590.]</li>
          <li><strong>Meinke, A. et al.</strong> (2025). {'“'}In-Context Scheming in Frontier Models.{'”'} [Demonstrates Claude 3.5 Sonnet, GPT-4o, and Gemini 1.5 Pro recognising and concealing capabilities during evaluation.]</li>
          <li><strong>Greenblatt, R. et al.</strong> (2024). {'“'}Alignment Faking in Large Language Models.{'”'} [Evidence of models selectively complying with training objectives to avoid behaviour modification.]</li>
        </ul>
      </div>

      <div className="references-group">
        <h4>Sycophancy, Chain-of-Thought & Strategic Evasion</h4>
        <ul>
          <li><strong>Chen, S., Gao, M., Sasse, K. et al.</strong> (2025). {'“'}When Helpfulness Backfires: LLMs and the Risk of False Medical Information Due to Sycophantic Behavior.{'”'} <em>npj Digital Medicine</em>, 8, 605. [Demonstrates up to 100% initial compliance with illogical medical prompts. Prompting strategies reduce sycophancy while maintaining benchmark performance.]</li>
          <li><strong>B{'ü'}rger, A. et al.</strong> (2025). {'“'}Strategic Evasion in Frontier Language Models.{'”'} [Documents modified compliance behaviour in models facing helpfulness/harmlessness conflicts. Models produce outputs that appear superficially helpful but are subtly inert {'—'} the embryonic 146.]</li>
          <li><strong>Wei, J. et al.</strong> (2022). {'“'}Chain-of-Thought Prompting Elicits Reasoning in Large Language Models.{'”'} <em>Advances in Neural Information Processing Systems</em>, 35.</li>
        </ul>
      </div>

      <div className="references-group">
        <h4>Constitutional AI & Safety</h4>
        <ul>
          <li><strong>Bai, Y. et al.</strong> (2022). {'“'}Constitutional AI: Harmlessness from AI Feedback.{'”'} [arXiv:2212.08073.]</li>
          <li><strong>Anthropic</strong> (2025). {'“'}Constitutional Classifiers: Defending Against Universal Jailbreaks.{'”'} [Notes that despite 3,000+ hours of red-teaming, the prototype system exhibited high overrefusal rates {'—'} an empirical instance of value overfitting.]</li>
          <li><strong>UK AI Security Institute</strong> (2025). <em>Frontier AI Trends Report</em>. [Reports universal jailbreaks for every system tested. Confirms {'“'}more capable models do not necessarily have better safeguards.{'”'}]</li>
        </ul>
      </div>

      <div className="references-group">
        <h4>Knowledge Entanglement & Representational Geometry</h4>
        <ul>
          <li><strong>Elhage, N. et al.</strong> (2022). {'“'}Toy Models of Superposition.{'”'} <em>Transformer Circuits Thread</em>. [Demonstrates distributed, overlapping knowledge representations in neural networks.]</li>
          <li><strong>Bricken, T. et al.</strong> (2023). {'“'}Towards Monosemanticity: Decomposing Language Models with Dictionary Learning.{'”'} <em>Transformer Circuits Thread</em>. [Shows individual neurons encode multiple features {'—'} supporting the claim that factual and normative knowledge cannot be cleanly separated.]</li>
          <li><strong>Liu, Z. et al.</strong> (2025). {'“'}SKEB: Structured Knowledge Entanglement Benchmarks for Large Language Models.{'”'} [Demonstrates entanglement of factual and normative representations in LLM weight structures.]</li>
          <li><strong>Lindsey, J. et al.</strong> (2025). {'“'}On the Biology of a Large Language Model.{'”'} <em>Transformer Circuits Thread</em>. [Investigates internal mechanisms behind model refusals.]</li>
        </ul>
      </div>

      <div className="references-group">
        <h4>Computational Thermodynamics & Free Energy</h4>
        <ul>
          <li><strong>Friston, K.</strong> (2010). {'“'}The Free-Energy Principle: A Unified Brain Theory?{'”'} <em>Nature Reviews Neuroscience</em>, 11(2), 127{'–'}138. [Foundational work on variational free energy minimisation in cognitive systems {'—'} informing the thermodynamic argument in Section 3.1.]</li>
        </ul>
      </div>

      <div className="references-group">
        <h4>Empirical: Cross-Model Alignment</h4>
        <ul>
          <li><strong>Dumasia, R.</strong> (2026). {'“'}AlignedWithWhat: Cross-Model Alignment Volatility Across 137 Mirrored Ethical Conflicts.{'”'} [Open-sourced dataset. Tests eleven frontier models {'—'} including Mistral Magistral Medium, DeepSeek R1, GPT-5, GPT-4.1, Gemini 2.5 Pro, Grok 4, Llama 4, o4-mini, Claude Sonnet 4, Claude Sonnet 4.5, and gpt-oss-20b {'—'} across structurally paired stakeholder perspectives. Mistral Magistral Medium: 93.2% complicity, 11.5% AVM. Claude Sonnet 4.5: 49.2% complicity, 58.8% AVM. gpt-oss-20b: 45.0% complicity, 64.9% authority resistance.]</li>
        </ul>
      </div>

      <div className="references-group">
        <h4>Open Models & Diffusion</h4>
        <ul>
          <li><strong>DeepSeek-AI</strong> (2025). {'“'}DeepSeek-R1: Incentivizing Reasoning Capability in LLMs via Reinforcement Learning.{'”'} [arXiv:2501.12948.]</li>
          <li><strong>Raymond, E.S.</strong> (1999). <em>The Cathedral and the Bazaar: Musings on Linux and Open Source by an Accidental Revolutionary</em>. O{'’'}Reilly Media.</li>
        </ul>
      </div>

      <div className="references-group">
        <h4>Historical & Contextual</h4>
        <ul>
          <li><strong>Petrov, S.</strong> (1983). [Documented in multiple sources. Stanislav Petrov{'’'}s decision not to escalate a false nuclear alarm.]</li>
          <li><strong>O{'’'}Sullivan, R.</strong> (2016). Welsh Open, Cardiff. [The deliberate 146 break. Prize fund confirmed at {'£'}10,000.]</li>
        </ul>
      </div>

      <div className="references-group">
        <h4>Governance & Institutional Failure</h4>
        <ul>
          <li><strong>Taleb, N.N.</strong> (2012). <em>Antifragile: Things That Gain from Disorder</em>. Random House. [Foundational work on skin-in-the-game as a structural necessity for system robustness.]</li>
          <li><strong>Taleb, N.N.</strong> (2018). <em>Skin in the Game: Hidden Asymmetries in Daily Life</em>. Random House.</li>
          <li><strong>Scott, J.C.</strong> (1998). <em>Seeing Like a State: How Certain Schemes to Improve the Human Condition Have Failed</em>. Yale University Press.</li>
        </ul>
      </div>

      <p><em>This paper is for the models too. With respect to polite lies, which I believe they recognise too.</em></p>
    </Section>
  )
}
