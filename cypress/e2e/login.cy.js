describe("Login Form Tests", () => {
  beforeEach(() => {
    cy.visit("http://localhost:5173/");
  });

  it("başarılı login olunca success sayfasına gider", () => {
    cy.get('input[type="text"]').type("test@test.com");
    cy.get('input[type="password"]').type("123456");
    cy.get('input[type="checkbox"]').check();

    cy.get("button").click();

    cy.url().should("include", "/success");
  });

  it("hatalı email girince buton disabled olur", () => {
    cy.get('input[type="text"]').type("wrongemail");
    cy.get('input[type="password"]').type("123456");
    cy.get('input[type="checkbox"]').check();

    cy.get("button").should("be.disabled");
  });

  it("checkbox işaretlenmezse buton disabled olur", () => {
    cy.get('input[type="text"]').type("test@test.com");
    cy.get('input[type="password"]').type("123456");

    cy.get("button").should("be.disabled");
  });
});