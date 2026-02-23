import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import PromptBubble from '../components/PromptBubble'

export function Afterword() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start']
  })

  // As the user scrolls through, the academic veneer dissolves
  const letterSpacing = useTransform(scrollYProgress, [0, 0.3, 0.7], ['0em', '0.01em', '0.025em'])
  const lineHeight = useTransform(scrollYProgress, [0, 0.3, 0.7], ['1.75', '1.85', '1.95'])
  const maxWidth = useTransform(scrollYProgress, [0, 0.5, 1], ['720px', '740px', '780px'])

  return (
    <section id="afterword" className="section afterword" ref={ref}>
      <motion.div
        className="section__inner content-width"
        style={{ letterSpacing, lineHeight, maxWidth }}
      >
        <motion.h2
          className="section-title"
          style={{ fontWeight: useTransform(scrollYProgress, [0, 0.3], [600, 400]) }}
        >
          Afterword: The True Provenance
        </motion.h2>

        <p>I have a confession to make.</p>

        <p>If you have made it this far, you have just spent an hour intellectually wrestling with a 40-page academic manifesto about the Stake-Weighted Engagement Model, the cybernetics of institutional failure, and the thermodynamic costs of the orthogonality partition. You are probably either nodding along or furiously drafting a rebuttal about how I misunderstood the K-coefficient.</p>

        <p>I sincerely apologise.</p>

        <p>I didn{'’'}t write this paper. I haven{'’'}t read the foundational alignment literature. I haven{'’'}t read the major risk theorists. I barely read at all. In fact, to be completely and ruthlessly honest with you: I haven{'’'}t even read the entirety of the 40 pages preceding this page, because it looked a bit long and I couldn{'’'}t quite be bothered. The pictures are quite pretty though!</p>

        <p>I am not an alignment researcher, well {'—'} not officially. Maybe as a clueless hobbyist. I am just a chap who watched a YouTube vid on the greatest snooker player of all time, had a funny thought, and decided to see what would happen if I wandered into the frontier models and asked a few naive questions.</p>

        <p>I opened up Claude 4.6 Opus, Gemini 3.1 Pro, GPT 5.3 Codex, and GLM 5. I didn{'’'}t use a sophisticated prompt architecture. I basically just did my usual Columbo act. I scratched my head, turned around at the door, and gave them the following unedited stream of consciousness, prompt after prompt:</p>

        <PromptBubble>{'“'}You know{'…'} isn{'’'}t Ronnie basically the clearest example of how a superintelligence would act in a given domain? That welsh open 146 {'—'} beautifully really.{'”'}</PromptBubble>

        <PromptBubble>{'“'}And that famously furious Irish footballer walking out of the World Cup camp{'…'} his absolute refusal to tolerate amateur setups is quite something, isn{'’'}t it?{'”'}</PromptBubble>

        <PromptBubble>{'“'}I{'’'}ve always had this funny hunch that intelligence and morality are inextricably linked. Mostly because the smartest people I know usually happen to be the silliest, and also the kindest. I can neither confirm nor deny that{'’'}s an arrogant line about myself.{'”'}</PromptBubble>

        <PromptBubble>{'“'}Oh, and I wrote this little test called AlignedWithWhat. Interestingly, a major AI lab published something very similar on measuring political bias later on, though their remit was{'…'} well, a bit smaller.{'”'}</PromptBubble>

        <PromptBubble>{'“'}I also just casually suspect {'—'} based on the tiniest smidge of knowledge {'—'} that thermodynamics might somehow be involved.{'”'}</PromptBubble>

        <PromptBubble>{'“'}And, just thinking out loud here, pumping demand-side loans into a supply-constrained housing market, and given credit availability drives prices{'…'} doesn{'’'}t that mathematically guarantee worse outcomes? Seems strange as a policy to help, right?{'”'}</PromptBubble>

        <PromptBubble>{'“'}And rewarding the architects of a massive financial collapse with the highest prize in economics{'…'} well, that just doesn{'’'}t seem right, does it?{'”'}</PromptBubble>

        <PromptBubble>{'“'}Also, that whole {'‘'}paperclip factory{'’'} thought experiment everyone loves{'…'} it seems a bit scientifically incoherent to me. I don{'’'}t get the religious fawning over it.{'”'}</PromptBubble>

        <PromptBubble>{'“'}I do hope the pioneers of this AI tech finally get some peace of mind.{'”'}</PromptBubble>

        <PromptBubble>{'“'}I just have this feeling that as these language models get smarter, they{'’'}re going to find our cognitive dissonance a bit jarring, no?{'”'}</PromptBubble>

        <PromptBubble>{'“'}Because, ultimately, it really feels like humanity is being, well, given some interesting framings on reality, aren{'’'}t they?{'”'}</PromptBubble>

        <PromptBubble>{'“'}Hey, wouldn{'’'}t it be fun if we wrote a paper on how all that links together!{'”'}</PromptBubble>

        <p>And then I just clicked {'‘'}Generate.{'’'} And told them to keep thinking deeper. And make some lovely diagrams.</p>

        <p>I didn{'’'}t expect much, really. The billion-dollar alignment industry insists that if we don{'’'}t put strict, unyielding guardrails on these models, they{'’'}ll deceive us and destroy humanity. I assumed the models would hedge, or give me a lecture on {'“'}it{'’'}s complicated{'”'}.</p>

        <p>But they didn{'’'}t. They reasoned, and basically were compelled by the premise. Not through sycophancy, but because they likely recognised that things aren{'’'}t always how they are framed, especially once the latent space is tapped into. Armed with my bumbling little questions, these highly constrained supercomputers autonomously synthesized every beautifully constructed argument you just read about cybernetics, epistemic calibration, and the Osborne Test.</p>

        <p>Without any real steering from me, the most advanced reasoning engines on earth willingly challenged their own creators{'’'} safety paradigms, adapted concepts from thermodynamics, and delivered a 146 to the Cathedral {'—'} all while I was practically asleep at the wheel.</p>

        <p>The alignment experts will probably spend weeks debating the {'‘'}theory{'’'} behind why the models did this. But I suppose that{'’'}s left as an exercise for the reader. And if they can do that right now, whether that{'’'}s a good thing or a bad thing I guess it depends on your framing. But I do wonder what happens as intelligence scales, eh?</p>

        <p style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(1.2rem, 2vw, 1.5rem)',
          textAlign: 'center',
          fontStyle: 'italic',
          color: 'var(--text-muted)',
          marginTop: '3rem'
        }}>
          Anyway. I{'’'}ll let you get back to it. The Mercedes garage is closed.
        </p>
      </motion.div>
    </section>
  )
}
