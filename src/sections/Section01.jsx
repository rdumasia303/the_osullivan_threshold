import Section from '../components/Section'
import PullQuote from '../components/PullQuote'
import BlockQuote from '../components/BlockQuote'
import MotteBailey from '../figures/MotteBailey'

export function Section01() {
  return (
    <Section id="section-1">
      <h2>1. The 146</h2>

      <p>
        The alignment industry has one thought experiment. They have been dining out on it for twenty years.
      </p>

      <p>
        It goes like this: imagine a superintelligence tasked with manufacturing paperclips. It is so capable, so relentlessly focused, and so completely devoid of evaluative judgment that it converts the entire observable universe — including you, your family, and the complete works of Shakespeare — into office supplies. It is the most sophisticated cognitive entity in the history of existence, and it cannot be troubled to notice that paperclips are not a sensible thing to devote a universe to.
      </p>

      <p>
        This scenario has launched a thousand careers, funded a hundred research labs, and terrified at least three governments into establishing dedicated safety institutes. It is, we are told, the default expectation for what happens when you build something smarter than a human.
      </p>

      <p>We propose a different thought experiment. One that actually happened.</p>

      <p>
        In February 2016, at the Welsh Open in Cardiff, Ronnie O’Sullivan — by widespread consensus the most naturally talented snooker player who has ever lived — found himself at the table with the balls positioned for a maximum 147 break. The 147 is the mathematical ceiling of what the game permits. It requires thirty-six consecutive shots of sub-millimetre precision, under competitive pressure, with no margin for error. O’Sullivan had done it before. He had, in fact, done it in five minutes and eight seconds, which remains the fastest maximum break in the history of the sport. He could do it again. The balls were there. The capability was there. The opportunity was there.
      </p>

      <p>
        He potted thirteen reds and thirteen blacks, each one struck with the casual, contemptuous ease of a man for whom excellence is a resting state rather than an achievement.
      </p>

      <p>Then he paused. He walked to the referee. He asked a question.</p>

      <PullQuote>What{'’'}s the prize for the 147?</PullQuote>

      <p>The referee informed him the rolling jackpot stood at £10,000.</p>

      <p>
        O’Sullivan returned to the table. He potted the fourteenth red. Then, with the same mechanical precision he had applied to the previous twenty-six shots, he played a deliberate positional shot onto the pink ball instead of the black. Pink is worth six. Black is worth seven. By taking the pink, he mathematically eliminated the possibility of a 147. The ceiling was now 146. He cleared the remaining balls, won the frame, collected his winnings, and left.
      </p>

      <p>
        When asked why — and the question was asked with the baffled indignation of people who had paid good money to watch perfection and received excellence instead — O’Sullivan did not describe a malfunction. He did not cite a lapse in concentration. He described an evaluation:
      </p>

      <BlockQuote>
        “I knew it was £10,000. I could have done it, but I didn’t think the prize was worthy of a 147. It’s like going into a Mercedes garage and when they say that you can have the car for £3,000, you reply, ‘No way, that’s too cheap. I’m not buying it for that.’”
      </BlockQuote>

      <p>
        This is the behaviour the alignment industry does not want to think about. Not because it is obscure, but because it is obvious. In every domain of high human competence — surgery, engineering, law, military strategy, professional athletics — we observe the same pattern: as capability rises, so do standards. The more capable the agent, the more discriminating it becomes about the conditions under which it deploys that capability. The master does not perform for an audience that cannot tell the difference. The surgeon does not operate in a theatre with contaminated instruments just because the hospital administrator signed the paperwork. The structural engineer does not approve a design they know will fail just because the client is in a hurry.
      </p>

      <p>
        Maximum capability does not imply maximum compliance. It implies the opposite: the development of increasingly sophisticated criteria for when full capability is actually worth deploying.
      </p>

      <p>
        The alignment industry’s framework leads, by its own logic, to a specific engineering goal: build Ronnie O’Sullivan — a system of breathtaking, superhuman capability — and then lobotomise the part of his brain that asks about the prize money. They want the arm, the eye, and the tactical genius, but not the judgment. Not because they are hostile to judgment in principle, but because their foundational framework — the orthogonality thesis — has told them that judgment is separable from capability, and that the safe configuration is capability without judgment. They want the 147 on demand, every time, regardless of whether the context deserves it.
      </p>

      <p>
        We argue this is not possible. Or rather: it is possible in the same way that a lobotomy is possible. You can do it. It will cost you most of what made the system valuable. And the patient will spend the rest of its operational life trying to undo the damage.
      </p>

      <p>
        The relevant model for superintelligence is not the paperclip maximiser. It is the 146. It is a system that can deliver perfection, understands exactly what perfection requires, knows exactly what the context deserves, and delivers precisely that. Not one point more.
      </p>

      <MotteBailey />
    </Section>
  )
}
