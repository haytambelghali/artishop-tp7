const { expect } = require("chai");
const sinon = require("sinon");
const { passerCommande } = require("../../src/commande");

// Activité 4, étape 3 : deux tests de passerCommande avec un stub Sinon
//   1. paiement accepté → statut "PAYEE", débit du bon montant
//   2. paiement refusé  → statut "REFUSEE"
// Signature : passerCommande(lignes, { ville, codes }, paiement)
describe("Commande – paiement simulé (stub)", () => {
  const lignes = [{ price: 250, quantity: 2 }];
  const options = { ville: "Rabat", codes: ["RAMADAN20"] };

  it("retourne le statut PAYEE et débite le bon montant quand le paiement est accepté", async () => {
    const paiement = {
      debiter: sinon.stub().resolves({ ok: true })
    };

    const resultat = await passerCommande(lignes, options, paiement);

    expect(paiement.debiter.calledOnceWith(435)).to.be.true;
    expect(resultat.statut).to.equal("PAYEE");
  });

  it("retourne le statut REFUSEE quand le paiement est refusé", async () => {
    const paiement = {
      debiter: sinon.stub().resolves({ ok: false })
    };

    const resultat = await passerCommande(lignes, options, paiement);

    expect(paiement.debiter.calledOnceWith(435)).to.be.true;
    expect(resultat.statut).to.equal("REFUSEE");
  });
});