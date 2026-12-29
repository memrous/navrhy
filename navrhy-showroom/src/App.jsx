import { ProposalCard } from './components/ProposalCard';
import { proposals } from './data/proposals';

function App() {
  return (
    <main className="showroom">
      <header className="showroom__header">
        <h1>Návrhy webu</h1>
      </header>

      <section className="proposals-grid" aria-label="Přehled návrhů">
        {proposals.map((proposal) => (
          <ProposalCard
            key={proposal.id}
            title={proposal.title}
            style={proposal.style}
            description={proposal.description}
            url={proposal.url}
            preview={proposal.preview}
          />
        ))}
      </section>

      <p className="showroom__note">
        Jde o návrhy úvodní stránky. Texty a fotografie jsou zatím ukázkové a ve finální verzi
        je nahradíme vašimi.
      </p>
    </main>
  );
}

export default App;
