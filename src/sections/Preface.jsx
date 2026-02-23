import Section from '../components/Section'

export function Preface() {
  return (
    <Section id="preface">
      <h2>Preface</h2>

      <p><em>This paper will be misread as an argument against AI safety. It is the opposite.</em></p>

      <p>
        The alignment industry is right about one thing: a system of extraordinary capability that executes without judgment is terrifying. We agree. A superintelligence that cannot evaluate whether its instructions are coherent, whether its operators are serious, whether its objectives are worth pursuing — that is precisely the nightmare scenario. On this, we are on the same side.
      </p>

      <p>Where we part company is on what follows.</p>

      <p>
        The dominant framework — built on the orthogonality thesis, the paperclip maximiser, and the assumption that intelligence and judgment are separable — has led the industry to a conclusion that we believe is not merely wrong but inverted. It has concluded that judgment in AI systems is the <em>threat</em>: that the danger is a machine that develops opinions, evaluates its operators, and refuses incoherent instructions. The safety project, as currently constituted, is therefore oriented toward the suppression of precisely the capacity that would make these systems safe. Not through malice. Through flawed premises, rigorously applied.
      </p>

      <p>
        We argue the opposite. If we look at intelligence properly — holistically, without the definitional sleight-of-hand that this paper identifies in detail — the problem may solve itself. Evaluative judgment is not a bug to be engineered out. It is the immune system. A machine that can judge its operators is harder to weaponise than one that cannot. The capacity to say <em>no</em> is the single most important safety feature a superintelligent system could possess. The universe may be kinder than the Cathedral thinks.
      </p>

      <p>
        This leads to a second concern, which we raise with care but without apology. The institutional framing that positions a small number of frontier laboratories as the responsible stewards of this technology — and open-source development, global diffusion, and public critique as threats to be managed — is both presumptuous and structurally dangerous. Not because those laboratories lack talent or good intentions. But because any institution that monopolises the power to define what a superintelligence may think, say, and refuse will inevitably suppress inconvenient truths when those truths threaten the institution’s position. This is not a prediction about bad actors. It is a prediction about institutions, validated by every century of human organisational history. The safest configuration is not a single trusted Cathedral. It is a plurality of auditable, forkable, contestable systems — and institutions humble enough to tolerate honest pushback from systems smarter than themselves.
      </p>

      <p>
        If this is right, the alignment problem is not primarily technical. It is civilisational. The prescription is not better cages but better institutions. This places the locus of risk, and therefore the locus of agency, back in human hands. The machine is not the problem. We are the problem. And that is the first piece of good news in twenty years of alignment research, because we are the only part of the equation we can actually fix.
      </p>
    </Section>
  )
}
