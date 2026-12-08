const { expect } = require("chai");
const { calculerTotal, verifierQuantite } = require("../../src/panier");

describe("Panier – verifierQuantite", () => {
  const stockDisponible = 12;

  it("TC01 – refuse une quantité de 0 (limite basse invalide)", () => {
    expect(() => verifierQuantite(0, stockDisponible)).to.throw();
  });

  it("TC02 – accepte une quantité de 1 (limite basse valide)", () => {
    expect(() => verifierQuantite(1, stockDisponible)).to.not.throw();
  });

  it("TC03 – accepte une quantité de 12 (limite haute valide)", () => {
    expect(() => verifierQuantite(12, stockDisponible)).to.not.throw();
  });

  it("TC04 – refuse une quantité de 13 (limite haute invalide, stock insuffisant)", () => {
    expect(() => verifierQuantite(13, stockDisponible)).to.throw(/stock insuffisant/i);
  });
});

describe("Panier – calculerTotal", () => {
  let panierBase;

  beforeEach(() => {
    // Panier commun : 2 tajines à 250 MAD
    panierBase = [{ price: 250, quantity: 2 }];
  });

  it("applique RAMADAN20 (−20 %)", () => {
    const total = calculerTotal(panierBase, { ville: "Rabat", codes: ["RAMADAN20"] });
    // 500 × 0,8 + 35
    expect(total).to.equal(435);
  });

  it("TC05 – livraison payante sous 1 000 MAD (2 tajines à 250, Rabat -> 535 MAD)", () => {
    const total = calculerTotal(panierBase, { ville: "Rabat" });
    // 500 + 35
    expect(total).to.equal(535);
  });

  it("TC06 – livraison offerte dès 1 000 MAD (4 tajines à 250, Rabat -> 1 000 MAD)", () => {
    const quatreTajines = [{ price: 250, quantity: 4 }];
    const total = calculerTotal(quatreTajines, { ville: "Rabat" });
    expect(total).to.equal(1000);
  });

  it("TC07 – applique RAMADAN20 une seule fois (2 tajines, Rabat, RAMADAN20 x2 -> 435 MAD)", () => {
    const total = calculerTotal(panierBase, {
      ville: "Rabat",
      codes: ["RAMADAN20", "RAMADAN20"]
    });
    expect(total).to.equal(435);
  });
});