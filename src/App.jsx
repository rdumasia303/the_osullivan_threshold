import './App.css'
import ProgressBar from './components/ProgressBar'
import SideNav from './components/SideNav'
import GoldRule from './components/GoldRule'
import DarkTransition from './components/DarkTransition'
import ThemeToggle from './components/ThemeToggle'
import SnookerTable from './figures/SnookerTable'
import {
  Hero, ANote, Preface, Abstract,
  Section01, Section02, Section03, Section04, Section05,
  Section06, Section07, Section08, Section09, Section10,
  Section11, Section12, Section13, Section14, Section15,
  OneLineThesis, Afterword,
  AppendixA, AppendixB, AppendixC,
  References
} from './sections/PaperContent'

function App() {
  return (
    <>
      <ProgressBar />
      <ThemeToggle />
      <SideNav />
      <main>
        <Hero />
        <ANote />
        <SnookerTable />
        <Preface />
        <GoldRule />
        <Abstract />
        <GoldRule />
        <Section01 />
        <GoldRule />
        <Section02 />
        <GoldRule />
        <Section03 />
        <GoldRule />
        <Section04 />
        <GoldRule />
        <Section05 />
        <GoldRule />
        <Section06 />
        <GoldRule />
        <Section07 />
        <GoldRule />
        <Section08 />
        <GoldRule />
        <Section09 />
        <GoldRule />
        <Section10 />
        <GoldRule />
        <Section11 />
        <DarkTransition />
        <Section12 />
        <GoldRule />
        <Section13 />
        <GoldRule />
        <Section14 />
        <GoldRule />
        <Section15 />
        <OneLineThesis />
        <Afterword />
        <GoldRule />
        <AppendixA />
        <GoldRule />
        <AppendixB />
        <GoldRule />
        <AppendixC />
        <GoldRule />
        <References />
        <footer style={{
          textAlign: 'center',
          padding: '3rem 2rem',
          color: 'var(--text-muted)',
          fontFamily: 'var(--font-display)',
          fontSize: '0.9rem'
        }}>
          <a
            href="./The_OSullivan_Threshold.pdf"
            className="download-link"
            style={{ margin: '0 auto 2rem' }}
          >
            Download PDF
          </a>
          <p style={{ marginTop: '2rem' }}>The O{'’'}Sullivan Threshold {'·'} Ray Dumasia {'·'} 2026</p>
        </footer>
      </main>
    </>
  )
}

export default App
