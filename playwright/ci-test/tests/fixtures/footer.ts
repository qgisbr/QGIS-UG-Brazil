import type { Page, Locator } from "@playwright/test";

export class Footer {
    public readonly banner: Locator;
    private readonly liElement: Locator;
    public readonly projectList: Locator;
    public readonly communityList: Locator;
    public readonly resourcesList: Locator;
    public readonly fundingList: Locator;
    public readonly downloadLink: Locator;
    public readonly featuresLink: Locator;
    public readonly caseStudiesLink: Locator;
    public readonly pluginsLink: Locator;
    public readonly visualChangelogsLink: Locator;
    public readonly getInvolvedLink: Locator;
    public readonly becomeCertifiedMemberLink: Locator;
    public readonly qgisFoundationLink: Locator;
    public readonly projectOrganisationLink: Locator;
    public readonly localUserGroupsLink: Locator;
    public readonly membersBlogsList: Locator;
    public readonly documentationLink: Locator;
    public readonly installationGuideLink: Locator;
    public readonly archiveLink: Locator;
    public readonly roadmapLink: Locator;
    public readonly reportsLink: Locator;
    public readonly booksLink: Locator;
    public readonly supportLink: Locator;
    public readonly qgisDashboardLink: Locator;
    public readonly blogLink: Locator;
    public readonly donateLink: Locator;
    public readonly membershipList: Locator;
    public readonly diversityStatementLink: Locator;
    public readonly codeOfConductLink: Locator;
    public readonly environmentalPolicyLink: Locator;
    public readonly licenseLink: Locator;
    public readonly visualStyleGuideLink: Locator;
    public readonly goodiesLink: Locator;
    public readonly logoImage: Locator;
    public readonly facebookLink: Locator;
    public readonly youtubeLink: Locator;
    public readonly mapstodonLink: Locator;
    public readonly ghLink: Locator;
    public readonly mailLink: Locator;

    constructor(public readonly page: Page) {
        this.banner = this.page.getByRole("contentinfo");
        this.liElement = this.banner.locator("li");
        this.projectList = this.liElement
            .filter({ hasText: "Projeto" })
            .first();
        this.communityList = this.liElement
            .filter({ hasText: "Comunidade" })
            .first();
        this.resourcesList = this.liElement.filter({ hasText: "Recursos" });
        this.fundingList = this.liElement
            .filter({ hasText: "Financiamento" })
            .first();
        this.downloadLink = this.banner.getByRole("button", {
            name: "Baixar",
        });
        this.featuresLink = this.banner.getByRole("link", {
            name: "Visão geral",
        });
        this.caseStudiesLink = this.banner.getByRole("link", {
            name: "Estudos de caso",
        });
        this.pluginsLink = this.banner.getByRole("link", {
            name: "Complementos",
            exact: true,
        });
        this.visualChangelogsLink = this.banner.getByRole("link", {
            name: "Novidades visuais",
        });
        this.getInvolvedLink = this.banner.getByRole("link", {
            name: "Participe",
        });
        this.becomeCertifiedMemberLink = this.banner.getByRole("link", {
            name: "Programa de certificação",
            exact: true,
        });
        this.qgisFoundationLink = this.banner.getByRole("link", {
            name: "Fundação QGIS",
        });
        this.projectOrganisationLink = this.banner.getByRole("link", {
            name: "Organização do projeto",
        });
        this.localUserGroupsLink = this.banner.getByRole("link", {
            name: "Grupos de usuários locais",
        });
        this.membersBlogsList = this.liElement.filter({
            hasText: "Blogs dos membros",
        });
        this.documentationLink = this.banner.getByRole("link", {
            name: "Documentação",
            exact: true,
        });
        this.installationGuideLink = this.liElement.filter({
            hasText: "Guia de instalação",
        });
        this.roadmapLink = this.banner.getByRole("link", {
            name: "Planejamento (Roadmap)",
        });
        this.reportsLink = this.banner.getByRole("link", {
            name: "Relatórios",
        });
        this.booksLink = this.banner.getByRole("link", { name: "Livros" });
        this.supportLink = this.banner.getByRole("link", {
            name: "Contato e suporte",
        });
        this.qgisDashboardLink = this.banner.getByRole("link", {
            name: "Métricas do QGIS",
            exact: true,
        });
        this.blogLink = this.banner.getByRole("link", {
            name: "Blog",
            exact: true,
        });
        this.donateLink = this.banner.getByRole("link", { name: "Doar" });
        this.membershipList = this.liElement.filter({ hasText: "Filiação" });
        this.diversityStatementLink = this.banner.getByRole("link", {
            name: "Declaração de diversidade",
        });
        this.codeOfConductLink = this.banner.getByRole("link", {
            name: "Código de conduta",
        });
        this.environmentalPolicyLink = this.banner.getByRole("link", {
            name: "Política ambiental",
        });
        this.licenseLink = this.banner.getByRole("link", { name: "Licença" });
        this.visualStyleGuideLink = this.banner.getByRole("link", {
            name: "Guia de estilo visual",
        });
        this.goodiesLink = this.banner.getByRole("link", {
            name: "Extras",
            exact: true,
        });
        this.archiveLink = this.banner.getByRole("link", {
            name: "Arquivo",
            exact: true,
        });
        this.logoImage = this.banner.getByRole("img", { name: "Logo" });
        this.facebookLink = this.banner.getByRole("link", { name: "" });
        this.youtubeLink = this.banner.getByRole("link", { name: "" });
        this.mapstodonLink = this.banner
            .locator("div:nth-child(2) > div:nth-child(2) > a:nth-child(4)")
            .first();
        this.ghLink = this.banner.getByRole("link", { name: "" });
        this.mailLink = this.banner.getByRole("link", { name: "" });
    }
}
